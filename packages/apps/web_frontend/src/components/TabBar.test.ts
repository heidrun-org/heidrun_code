import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import Fs from "node:fs";
import Path from "node:path";
import type { SessionSnapshot } from "../lib/types";
import { answerConfirm, confirmDialog } from "../stores/confirm";
import { NewPane } from "../stores/new_pane";
import { settings } from "../stores/settings";

const { readChatTitles, writeChatSummary } = vi.hoisted(() => ({
	readChatTitles: vi.fn(),
	writeChatSummary: vi.fn(),
}));

vi.mock('@tauri-apps/api/core', async (importOriginal) => {
	const original = await importOriginal<typeof import('@tauri-apps/api/core')>();
	return {
		...original,
		invoke: (command: string, args?: Parameters<typeof original.invoke>[1]) => {
			if (command === 'chatTitles') {
				return readChatTitles(args);
			}
			if (command === 'coding_agent_ask') {
				return writeChatSummary(args);
			}
			return original.invoke(command, args);
		},
	};
});

vi.mock("@tauri-apps/api/event", () => ({ listen: vi.fn(async () => () => {}) }));
vi.mock("@tauri-apps/api/path", () => ({ homeDir: vi.fn(async () => "/home") }));
vi.mock("../stores/new_pane", () => ({ NewPane: { onNewPaneClick: vi.fn(), startNewTab: vi.fn(async () => {}) } }));
vi.mock("../lib/api", async (importOriginal) => {
  const original = await importOriginal<typeof import("../lib/api")>();
  return {
    ...original,
    renameTab: vi.fn(async () => ({})),
    closeTab: vi.fn(async () => ({})),
    moveTab: vi.fn(async () => ({})),
  };
});

const SNAPSHOT = {
  workspaces: [
    { workspace_id: "w1", number: 1, label: "heidrun", agent_status: "idle" },
    { workspace_id: "w2", number: 2, label: "teamwright", agent_status: "idle" },
  ],
  tabs: [
    { tab_id: "t1", workspace_id: "w1", number: 1, label: "build", focused: true, pane_count: 1, agent_status: "working" },
    { tab_id: "t2", workspace_id: "w1", number: 2, label: "review", focused: false, pane_count: 2, agent_status: "blocked" },
    { tab_id: "t3", workspace_id: "w1", number: 3, label: "", focused: false, pane_count: 1, agent_status: "idle" },
    { tab_id: "t4", workspace_id: "w2", number: 1, label: "other workspace", focused: false, pane_count: 1, agent_status: "idle" },
  ],
  panes: [
    { pane_id: "p1", workspace_id: "w1", tab_id: "t1", agent_status: "working" },
    { pane_id: "p2", workspace_id: "w1", tab_id: "t2", agent_status: "blocked" },
    { pane_id: "p3", workspace_id: "w1", tab_id: "t2", agent_status: "idle" },
    { pane_id: "p4", workspace_id: "w1", tab_id: "t3", agent_status: "idle" },
    { pane_id: "p5", workspace_id: "w2", tab_id: "t4", agent_status: "idle" },
  ],
  agents: [],
  layouts: [],
} as unknown as SessionSnapshot;

async function mountTabBar() {
  const session = await import("../stores/session");
  const api = await import("../lib/api");
  const claude = await import("../stores/claude");
  const { default: TabBar } = await import("./TabBar.vue");
  for (const paneId of Object.keys(claude.remote.byPane)) {
    delete claude.remote.byPane[paneId];
  }
  session.state.snapshot = SNAPSHOT;
  session.state.selectedWorkspaceId = "w1";
  session.state.selectedTabId = "t1";
  session.state.renaming = null;
  const wrapper = mount(TabBar, { attachTo: document.body });
  return { session, api, wrapper };
}

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  confirmDialog.open = false;
  document.body.innerHTML = "";
});

describe("TabBar entries", () => {
	it('shows the generated summary of a renamed chat and keeps the full title on hover', async () => {
		const { session, api, wrapper } = await mountTabBar();
		const { chatTabTargets, refreshChatTabNames } = await import('../stores/chat_tab_names');
		const snapshot = {
			...SNAPSHOT,
			tabs: SNAPSHOT.tabs.map((tab) => tab.tab_id === 't1' ? { ...tab, label: 'codex' } : tab),
			panes: SNAPSHOT.panes.map((pane) => pane.pane_id === 'p1' ? {
				...pane,
				agent: 'codex',
				agent_session: {
					source: 'native',
					kind: 'session',
					agent: 'codex',
					value: 'codex-chat',
				},
			} : pane),
		};
		session.state.snapshot = snapshot;
		const button = wrapper.get('[data-tab-id="t1"] [role="tab"]');
		readChatTitles.mockResolvedValue({
			codex: {
				'codex-chat': 'Existing chat title when Heidrun Code starts',
			},
			claude: {},
		});
		await refreshChatTabNames(chatTabTargets(snapshot.tabs, session.allPanes.value));
		expect(button.text()).toBe('codex');
		expect(writeChatSummary).not.toHaveBeenCalled();

		const title = 'Investigate why mobile pairing fails after restarting the desktop app';
		writeChatSummary.mockResolvedValueOnce({
			text: 'Reconnect after relaunch',
		});
		readChatTitles.mockResolvedValue({
			codex: {
				'codex-chat': title,
			},
			claude: {},
		});
		await refreshChatTabNames(chatTabTargets(snapshot.tabs, session.allPanes.value));
		await flushPromises();
		expect(button.text()).toBe('Reconnect after relaunch');
		expect(writeChatSummary).toHaveBeenCalledWith({
			prompt: expect.stringContaining(JSON.stringify(title)),
		});
		await refreshChatTabNames(chatTabTargets(snapshot.tabs, session.allPanes.value));
		expect(writeChatSummary).toHaveBeenCalledTimes(1);
		expect(button.attributes('title')).toContain(title);
		expect(api.renameTab).not.toHaveBeenCalled();

		const newTitle = 'Investigate the unexpected loss of local settings';
		let resolveSummary!: (answer: { text: string }) => void;
		const nextSummary = new Promise<{ text: string }>((resolve) => {
			resolveSummary = resolve;
		});
		writeChatSummary.mockReturnValueOnce(nextSummary);
		readChatTitles.mockResolvedValue({
			codex: {
				'codex-chat': newTitle,
			},
			claude: {},
		});
		await refreshChatTabNames(chatTabTargets(snapshot.tabs, session.allPanes.value));
		await flushPromises();
		expect(button.text()).toBe('Reconnect after relaunch');
		expect(button.attributes('aria-busy')).toBe('true');
		expect(button.attributes('title')).toBe('Generating Tab name…');
		expect(wrapper.get('[data-tab-id="t2"] [role="tab"]').attributes('aria-busy')).toBe('false');
		resolveSummary({
			text: 'Lost local settings',
		});
		await flushPromises();
		expect(button.text()).toBe('Lost local settings');
		expect(button.attributes('aria-busy')).toBe('false');
		expect(button.attributes('title')).toContain(newTitle);
		expect(JSON.parse(localStorage.getItem('heidrun.generatedTabLabels') ?? '{}')).toEqual({
			'codex:codex-chat': {
				title: newTitle,
				label: 'Lost local settings',
			},
		});

		settings.automaticTabNames = false;
		try {
			await refreshChatTabNames(chatTabTargets(snapshot.tabs, session.allPanes.value));
			await flushPromises();
			expect(button.text()).toBe('codex');
			expect(writeChatSummary).toHaveBeenCalledTimes(2);
		} finally {
			settings.automaticTabNames = true;
		}

		const claudePane = {
			...snapshot.panes[0],
			agent: 'claude',
			agent_session: null,
			tokens: {
				hd_sid: 'claude-chat',
			},
		};
		const claudeSnapshot = {
			...snapshot,
			panes: [claudePane, ...snapshot.panes.slice(1)],
			tabs: snapshot.tabs.map((tab) => tab.tab_id === 't1' ? { ...tab, label: '1' } : tab),
		};
		session.state.snapshot = claudeSnapshot;
		await flushPromises();
		expect(button.text()).toBe('1');

		readChatTitles.mockResolvedValue({
			codex: {},
			claude: {},
		});
		await refreshChatTabNames(chatTabTargets(claudeSnapshot.tabs, session.allPanes.value));
		writeChatSummary.mockRejectedValueOnce(new Error('Model unavailable'));
		readChatTitles.mockResolvedValue({
			codex: {},
			claude: {
				'claude-chat': 'Restore settings',
			},
		});
		await refreshChatTabNames(chatTabTargets(claudeSnapshot.tabs, session.allPanes.value));
		await flushPromises();
		expect(button.text()).toBe('1');
		expect(button.attributes('aria-busy')).toBe('false');

		session.state.snapshot = {
			...snapshot,
			tabs: snapshot.tabs.map((tab) => tab.tab_id === 't1' ? { ...tab, label: 'My pairing notes' } : tab),
		};
		await flushPromises();
		expect(button.text()).toBe('My pairing notes');
		wrapper.unmount();
	});

  it("marks each tab with its identifier, so that a pane dragged over a tab selects it", async () => {
    const { wrapper } = await mountTabBar();
    expect(wrapper.findAll("[data-tab-id]").map((entry) => entry.attributes("data-tab-id"))).toEqual(["t1", "t2", "t3"]);
  });

  it("shows one entry for each tab of the selected workspace, and no tab of another workspace", async () => {
    const { wrapper } = await mountTabBar();
    const tabs = wrapper.findAll("[role=tab]");
    expect(tabs.map((tab) => tab.text())).toEqual(["build", "review", "tab 3"]);
    expect(wrapper.text()).not.toContain("other workspace");
  });

  it("shows the tabs of the other workspace after the selected workspace changes", async () => {
    const { wrapper, session } = await mountTabBar();
    session.state.selectedWorkspaceId = "w2";
    await flushPromises();
    expect(wrapper.findAll("[role=tab]").map((tab) => tab.text())).toEqual(["other workspace"]);
  });

  it("shows the status dot of each tab", async () => {
    const { wrapper } = await mountTabBar();
    const dotClasses = wrapper.findAll("[role=tab] .dot").map((dot) => dot.classes());
    expect(dotClasses[0]).toContain("working");
    expect(dotClasses[1]).toContain("blocked");
    expect(dotClasses[2]).toEqual(["dot"]);
  });

  it("shows an icon between the status dot and the name of each tab: the icon of the agent that decides the dot, or a terminal", async () => {
    const { wrapper, session } = await mountTabBar();
    session.state.snapshot = {
      ...SNAPSHOT,
      panes: [
        { pane_id: "p1", workspace_id: "w1", tab_id: "t1", agent: "claude", agent_status: "working" },
        { pane_id: "p2", workspace_id: "w1", tab_id: "t2", agent: "claude", agent_status: "idle" },
        { pane_id: "p3", workspace_id: "w1", tab_id: "t2", agent: "codex", agent_status: "blocked" },
        { pane_id: "p4", workspace_id: "w1", tab_id: "t3", agent_status: "idle" },
      ],
    } as unknown as SessionSnapshot;
    await flushPromises();
    expect(wrapper.findAll("[role=tab] .tab-icon").map((icon) => icon.element.className)).toEqual([
      "bi bi-claude tab-icon",
      "bi bi-openai tab-icon",
      "bi bi-terminal tab-icon",
    ]);
    const children = Array.from(wrapper.get("[role=tab]").element.children);
    expect(children.map((child) => child.classList[0])).toEqual(["dot", "tab-agent-icon", "tab-label"]);
  });

  it("marks the selected tab", async () => {
    const { wrapper } = await mountTabBar();
    expect(wrapper.findAll("[role=tab]").map((tab) => tab.attributes("aria-selected"))).toEqual(["true", "false", "false"]);
    expect(wrapper.findAll(".nav-link").map((tab) => tab.classes("active"))).toEqual([true, false, false]);
  });

  it("is a list of tabs with an accessible name", async () => {
    const { wrapper } = await mountTabBar();
    expect(wrapper.get("[role=tablist]").attributes("aria-label")).toBe("Tabs of the workspace");
  });

  it("is a Bootstrap nav with tabs: one nav-item for each tab, and the class active on the link of the selected tab", async () => {
    const { wrapper } = await mountTabBar();
    expect(wrapper.get("[role=tablist]").classes()).toEqual(expect.arrayContaining(["nav", "nav-tabs"]));
    expect(wrapper.findAll(".nav-item")).toHaveLength(3);
    expect(wrapper.findAll(".nav-item .nav-link").map((link) => link.classes("active"))).toEqual([true, false, false]);
  });

  it("has a close button on every tab, and no menu button with three dots", async () => {
    const { wrapper } = await mountTabBar();
    expect(wrapper.findAll(".nav-link .confirm")).toHaveLength(3);
    expect(wrapper.find(".bi-three-dots-vertical").exists()).toBe(false);
    expect(wrapper.find(".nav-tabs [aria-haspopup=menu]").exists()).toBe(false);
  });

  it("shows the close button of the selected tab always, and the close button of another tab only when the mouse is over it", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toContain(".nav-link:not(.active) .confirm { opacity: 0; }");
    expect(sourceText).toContain(".nav-link:not(.active):hover .confirm");
  });

  it("makes the whole tab clickable: the button that selects the tab covers the tab, and the close button sits over it", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toContain('.tab-main::after { content: ""; position: absolute; top: 0; right: 0; bottom: 0; left: 0; }');
    expect(sourceText).toMatch(/\.nav-link \.confirm \{\s*position: relative; z-index: 1;/);
  });

  it("puts the close button 6px from the right border of the tab, and keeps the padding of the tab that is being renamed", async () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toContain(".nav-tabs .nav-link.tab-closable { padding-right: 5px; }");
    const { wrapper, session } = await mountTabBar();
    expect(wrapper.findAll(".nav-link").map((tab) => tab.classes("tab-closable"))).toEqual([true, true, true]);
    session.state.renaming = "tab:t2";
    await flushPromises();
    expect(wrapper.findAll(".nav-link").map((tab) => tab.classes("tab-closable"))).toEqual([true, false, true]);
  });

  it("shows the badge RC on the tab that holds a pane with Remote Control connected", async () => {
    const { wrapper } = await mountTabBar();
    const claude = await import("../stores/claude");
    claude.remote.byPane["p3"] = "active";
    await flushPromises();
    expect(wrapper.findAll(".nav-link").map((tab) => tab.find(".rc").exists())).toEqual([false, true, false]);
  });
});

describe("TabBar selection", () => {
  it("selects the tab after a click on its entry", async () => {
    const { wrapper, session } = await mountTabBar();
    await wrapper.findAll("[role=tab]")[1].trigger("click");
    expect(session.state.selectedTabId).toBe("t2");
    expect(wrapper.findAll(".nav-link").map((tab) => tab.classes("active"))).toEqual([false, true, false]);
  });

  it("follows the shortcut Option+Command+Right arrow, which selects the next tab, and wraps around", async () => {
    const { wrapper, session } = await mountTabBar();
    session.cycleTab(1);
    await flushPromises();
    expect(session.state.selectedTabId).toBe("t2");
    session.cycleTab(1);
    session.cycleTab(1);
    await flushPromises();
    expect(session.state.selectedTabId).toBe("t1");
    expect(wrapper.findAll(".nav-link").map((tab) => tab.classes("active"))).toEqual([true, false, false]);
  });

  it("follows the shortcut Option+Command+Left arrow, which selects the previous tab, and wraps around", async () => {
    const { wrapper, session } = await mountTabBar();
    session.cycleTab(-1);
    await flushPromises();
    expect(session.state.selectedTabId).toBe("t3");
    expect(wrapper.findAll(".nav-link").map((tab) => tab.classes("active"))).toEqual([false, false, true]);
  });
});

describe("TabBar plus button", () => {
  it("is after the last tab, and has an accessible name", async () => {
    const { wrapper } = await mountTabBar();
    const plus = wrapper.get("button.add");
    expect(plus.attributes("aria-label")).toBe(
      "Create a tab with the default command of a new tab (shift click: start a terminal; long press: choose the command)",
    );
    expect(plus.attributes("title")).toBe(plus.attributes("aria-label"));
    const tabRow = wrapper.get("[role=tablist]").element;
    expect(tabRow.compareDocumentPosition(plus.element) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("starts the creation of a tab when the user clicks it", async () => {
    const { wrapper } = await mountTabBar();
    await wrapper.get("button.add").trigger("click");
    expect(NewPane.onNewPaneClick).toHaveBeenCalledTimes(1);
  });

  it("is marked as the place where a dragged pane goes into a new tab, so that a pane dragged over it can be dropped", async () => {
    const { wrapper } = await mountTabBar();
    expect(wrapper.get("button.add").attributes("data-pane-move-new-tab")).toBeDefined();
  });

  it("shows the look of the layer of a drop of images only while a dragged pane is over it", async () => {
    const { wrapper } = await mountTabBar();
    const { PaneMoveDrag } = await import("../stores/pane_move");
    const plus = wrapper.get("button.add");
    expect(plus.classes()).toContain("border-0");
    expect(plus.classes()).not.toContain("pane-drop-target");
    PaneMoveDrag.state.isNewTabTargeted = true;
    await flushPromises();
    expect(plus.classes()).toContain("pane-drop-target");
    expect(plus.classes()).not.toContain("border-0");
    PaneMoveDrag.state.isNewTabTargeted = false;
    await flushPromises();
    expect(plus.classes()).toContain("border-0");
    expect(plus.classes()).not.toContain("pane-drop-target");
  });

  it("draws the drop look with a border of 3 pixels in the color --accent and a background of the same color at 12 percent", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toContain("--btn-border-width: 3px; --btn-border-color: var(--accent);");
    expect(sourceText).toContain("--btn-bg: color-mix(in srgb, var(--accent) 12%, transparent);");
  });
});

describe("TabBar rename in place", () => {
  it("shows the rename field in place of the name after a double click, and selects the tab", async () => {
    const { wrapper, session } = await mountTabBar();
    await wrapper.findAll("[role=tab]")[1].trigger("dblclick");
    expect(session.state.renaming).toBe("tab:t2");
    expect(session.state.selectedTabId).toBe("t2");
    expect(wrapper.findAll("input.rename")).toHaveLength(1);
    expect((wrapper.get("input.rename").element as HTMLInputElement).value).toBe("review");
  });

  it("saves the new name when the user presses Enter", async () => {
    const { wrapper, api, session } = await mountTabBar();
    await wrapper.findAll("[role=tab]")[1].trigger("dblclick");
    const input = wrapper.get("input.rename");
    await input.setValue("code review");
    await input.trigger("keydown.enter");
    await flushPromises();
    expect(api.renameTab).toHaveBeenCalledWith("t2", "code review");
    expect(session.state.renaming).toBeNull();
    expect(wrapper.find("input.rename").exists()).toBe(false);
  });

  it("does not save when the user presses Escape", async () => {
    const { wrapper, api, session } = await mountTabBar();
    await wrapper.findAll("[role=tab]")[0].trigger("dblclick");
    const input = wrapper.get("input.rename");
    await input.setValue("other");
    await input.trigger("keydown.esc");
    await flushPromises();
    expect(api.renameTab).not.toHaveBeenCalled();
    expect(session.state.renaming).toBeNull();
  });

  it("shows the rename field when the command search asks to rename the tab", async () => {
    const { wrapper, session } = await mountTabBar();
    session.startRename("tab", "t3");
    await flushPromises();
    expect(wrapper.findAll("input.rename")).toHaveLength(1);
    expect(session.state.selectedTabId).toBe("t3");
  });
});

describe("TabBar close", () => {
  beforeEach(() => {
    settings.confirmTabClose = true;
  });

  it("closes the tab at once, without the confirmation dialog, when the setting confirmTabClose is off", async () => {
    settings.confirmTabClose = false;
    const { wrapper, api } = await mountTabBar();
    await wrapper.findAll(".nav-link .confirm")[1].trigger("click");
    await flushPromises();
    expect(confirmDialog.open).toBe(false);
    expect(api.closeTab).toHaveBeenCalledWith("t2");
  });

  it("asks for confirmation before it closes the tab, and does not close before the answer", async () => {
    const { wrapper, api } = await mountTabBar();
    await wrapper.findAll(".nav-link .confirm")[1].trigger("click");
    expect(confirmDialog.open).toBe(true);
    expect(confirmDialog.title).toBe("Close the tab review");
    expect(api.closeTab).not.toHaveBeenCalled();
  });

  it("closes the tab after the user confirms", async () => {
    const { wrapper, api } = await mountTabBar();
    await wrapper.findAll(".nav-link .confirm")[1].trigger("click");
    answerConfirm(true);
    await flushPromises();
    expect(api.closeTab).toHaveBeenCalledWith("t2");
  });

  it("does not close the tab when the user cancels", async () => {
    const { wrapper, api } = await mountTabBar();
    await wrapper.findAll(".nav-link .confirm")[1].trigger("click");
    answerConfirm(false);
    await flushPromises();
    expect(api.closeTab).not.toHaveBeenCalled();
  });

  it("refuses to close the last tab of a workspace, shows an error notification, and asks no confirmation", async () => {
    const { wrapper, api, session } = await mountTabBar();
    session.state.selectedWorkspaceId = "w2";
    session.state.toast = "";
    await flushPromises();
    await wrapper.findAll(".nav-link .confirm")[0].trigger("click");
    await flushPromises();
    expect(confirmDialog.open).toBe(false);
    expect(api.closeTab).not.toHaveBeenCalled();
    expect(session.state.toast).toBe("You cannot close the last tab of a workspace.");
    expect(session.state.toastKind).toBe("error");
  });

  it("refuses to close the last tab of a workspace when the setting confirmTabClose is off", async () => {
    settings.confirmTabClose = false;
    const { wrapper, api, session } = await mountTabBar();
    session.state.selectedWorkspaceId = "w2";
    session.state.toast = "";
    await flushPromises();
    await wrapper.findAll(".nav-link .confirm")[0].trigger("click");
    await flushPromises();
    expect(api.closeTab).not.toHaveBeenCalled();
    expect(session.state.toast).toBe("You cannot close the last tab of a workspace.");
    expect(session.state.toastKind).toBe("error");
  });

  it("refuses to close the last tab of a workspace when the store function closeTab is called, as the command palette does", async () => {
    const { api, session } = await mountTabBar();
    session.state.toast = "";
    await session.closeTab("t4");
    expect(api.closeTab).not.toHaveBeenCalled();
    expect(session.state.toast).toBe("You cannot close the last tab of a workspace.");
    expect(session.state.toastKind).toBe("error");
  });

  it("closes a tab when the workspace has several tabs, and shows no error notification", async () => {
    const { api, session } = await mountTabBar();
    session.state.toast = "";
    await session.closeTab("t3");
    expect(api.closeTab).toHaveBeenCalledWith("t3");
    expect(session.state.toast).toBe("");
  });
});

/** Gives each tab a box of 100 by 40 pixels, side by side, because jsdom has no layout. */
function layOutTabs(wrapper: ReturnType<typeof mount>) {
  wrapper.findAll(".nav-item").forEach((item, index) => {
    item.element.getBoundingClientRect = () =>
      ({ left: index * 100, right: index * 100 + 100, top: 0, bottom: 40, width: 100, height: 40 }) as DOMRect;
  });
}

/** Moves the pointer of the mouse in the window, as the mouse does while a button is down. */
function movePointer(x: number, y: number) {
  window.dispatchEvent(new MouseEvent("pointermove", { clientX: x, clientY: y }));
}

/** Releases the button of the mouse in the window, then waits for the end of the task that removes the guard against the click. */
async function releasePointer() {
  window.dispatchEvent(new MouseEvent("pointerup"));
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe("TabBar move", () => {
  it("moves a tab after the user drags it to the end of the bar", async () => {
    const { wrapper, api } = await mountTabBar();
    layOutTabs(wrapper);
    await wrapper.findAll(".nav-link")[0].trigger("pointerdown", { button: 0, clientX: 50, clientY: 20 });
    movePointer(280, 20);
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll(".nav-link")[0].classes()).toContain("dragging");
    expect(wrapper.findAll(".nav-link")[2].classes()).toContain("drop-after");
    await releasePointer();
    expect(api.moveTab).toHaveBeenCalledWith("t1", 3);
  });

  it("moves a tab between two other tabs", async () => {
    const { wrapper, api } = await mountTabBar();
    layOutTabs(wrapper);
    await wrapper.findAll(".nav-link")[2].trigger("pointerdown", { button: 0, clientX: 250, clientY: 20 });
    movePointer(120, 20);
    await releasePointer();
    expect(api.moveTab).toHaveBeenCalledWith("t3", 1);
  });

  it("does not move a tab dropped on its own place", async () => {
    const { wrapper, api } = await mountTabBar();
    layOutTabs(wrapper);
    await wrapper.findAll(".nav-link")[1].trigger("pointerdown", { button: 0, clientX: 150, clientY: 20 });
    movePointer(160, 20);
    await releasePointer();
    expect(api.moveTab).not.toHaveBeenCalled();
  });

  it("does not move a tab after a click that moves the pointer by less than 5 pixels", async () => {
    const { wrapper, api } = await mountTabBar();
    layOutTabs(wrapper);
    await wrapper.findAll(".nav-link")[0].trigger("pointerdown", { button: 0, clientX: 50, clientY: 20 });
    movePointer(53, 20);
    await releasePointer();
    expect(api.moveTab).not.toHaveBeenCalled();
  });

  it("does not move a tab dropped far below the tab bar", async () => {
    const { wrapper, api } = await mountTabBar();
    layOutTabs(wrapper);
    await wrapper.findAll(".nav-link")[0].trigger("pointerdown", { button: 0, clientX: 50, clientY: 20 });
    movePointer(280, 300);
    await releasePointer();
    expect(api.moveTab).not.toHaveBeenCalled();
  });

  it("cancels the move of a tab when the user presses the key Escape", async () => {
    const { wrapper, api } = await mountTabBar();
    layOutTabs(wrapper);
    await wrapper.findAll(".nav-link")[0].trigger("pointerdown", { button: 0, clientX: 50, clientY: 20 });
    movePointer(280, 20);
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await releasePointer();
    expect(api.moveTab).not.toHaveBeenCalled();
  });

  it("ignores a press of the right button of the mouse", async () => {
    const { wrapper, api } = await mountTabBar();
    layOutTabs(wrapper);
    await wrapper.findAll(".nav-link")[0].trigger("pointerdown", { button: 2, clientX: 50, clientY: 20 });
    movePointer(280, 20);
    await releasePointer();
    expect(api.moveTab).not.toHaveBeenCalled();
  });

  it("keeps the blue line before the first tab and after the last tab inside the tab bar, which clips what goes out of it", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toContain(".nav-item:first-child .nav-link.drop-before::before { left: 0; }");
    expect(sourceText).toContain(".nav-item:last-child .nav-link.drop-after::after { right: 0; }");
  });

  it("does not start a drag of the browser, because the native window would take the drop as a drop of a file", async () => {
    const { wrapper } = await mountTabBar();
    for (const tab of wrapper.findAll(".nav-link")) {
      expect(tab.attributes("draggable")).toBeUndefined();
    }
  });

  it("moves the selected tab with the shortcut Shift+Option+Command+Right arrow", async () => {
    const { session, api } = await mountTabBar();
    await session.shiftTab(1);
    expect(api.moveTab).toHaveBeenCalledWith("t1", 2);
  });

  it("moves the selected tab with the shortcut Shift+Option+Command+Left arrow", async () => {
    const { session, api } = await mountTabBar();
    session.selectTab("t3");
    await session.shiftTab(-1);
    expect(api.moveTab).toHaveBeenCalledWith("t3", 1);
  });

  it("does not move the first tab to the left", async () => {
    const { session, api } = await mountTabBar();
    await session.shiftTab(-1);
    expect(api.moveTab).not.toHaveBeenCalled();
  });
});

describe("TabBar height", () => {
	it('applies the maximum width from Settings to the open Tab bar', async () => {
		const { wrapper } = await mountTabBar();
		const bar = wrapper.get<HTMLElement>('[role="tablist"]');
		const previousWidth = settings.maximumTabWidth;
		try {
			settings.maximumTabWidth = 380;
			await flushPromises();
			expect(bar.element.style.getPropertyValue('--maximum-tab-width')).toBe('380px');
		} finally {
			settings.maximumTabWidth = previousWidth;
			wrapper.unmount();
		}
	});

  it("gives a tab a fixed height, and a rename field that fits in it, so that the rename does not make the tab bar higher", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    const heightOfTab = /\.nav-tabs \.nav-link \{[^}]*height: (\d+)px/.exec(sourceText);
    const heightOfField = /\.nav-link \.tab-rename \{[^}]*height: (\d+)px/.exec(sourceText);
    expect(heightOfTab).not.toBeNull();
    expect(heightOfField).not.toBeNull();
    expect(Number(heightOfField![1])).toBeLessThanOrEqual(Number(heightOfTab![1]) - 2);
  });

  it("gives a tab 18px of horizontal padding and a width of 170px at least, so that the tabs are not tightly packed", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toContain("--nav-link-padding-x: 18px;");
    expect(sourceText).toContain(".nav-item { flex: 0 1 auto; min-width: 170px; max-width: var(--maximum-tab-width); }");
  });

  it("gives the rename field the class tab-rename", async () => {
    const { wrapper } = await mountTabBar();
    await wrapper.findAll("[role=tab]")[0].trigger("dblclick");
    expect(wrapper.get("input.rename").classes()).toContain("tab-rename");
  });
});

describe("TabBar join with the panes", () => {
  it("has no gap above the panes: the bar goes 1 pixel over them, and the selected tab is 1 pixel higher than the other tabs", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toMatch(/\.tab-bar \{[^}]*margin-bottom: -1px/);
    expect(sourceText).not.toMatch(/\.tab-bar \{[^}]*margin-bottom: var\(--pane-gap\)/);
    const heightOfTab = /\.nav-tabs \.nav-link \{[^}]*height: (\d+)px/.exec(sourceText);
    const heightOfSelectedTab = /\.nav-tabs \.nav-link\.active \{[^}]*height: (\d+)px/.exec(sourceText);
    expect(Number(heightOfSelectedTab![1]) - Number(heightOfTab![1])).toBe(1);
  });

  it("draws the outline of the selected tab with the color of the ring of the selected pane, and has no border at its bottom", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).toContain(
      "--nav-tabs-link-active-border-color: var(--pane-ring-selected) var(--pane-ring-selected) var(--bg);",
    );
    expect(sourceText).toMatch(/\.nav-tabs \.nav-link\.active \{[^}]*border-bottom-width: 0/);
  });

  it("draws the ring of the selected pane and of a blocked pane with the top border of the pane, so that it joins the selected tab", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "PaneCard.vue"), "utf8");
    expect(sourceText).toMatch(/\.pane\.selected \{ border-top-color: var\(--pane-ring-selected\);[^}]*\}/);
    expect(sourceText).toMatch(/\.pane\.blocked \{ border-top-color: var\(--pane-ring-blocked\);[^}]*\}/);
    expect(sourceText).toMatch(/\.pane\.blocked\.selected \{ border-top-color: var\(--pane-ring-blocked-selected\);[^}]*\}/);
    expect(sourceText).not.toMatch(/\.pane[^{]*\{[^}]*box-shadow: inset/);
  });

  it("draws the ring of the selected pane and of a blocked pane on the left, on the right, and at the bottom just inside the border, because the viewport hides the border there", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "PaneCard.vue"), "utf8");
    expect(sourceText).toMatch(/\.pane::after \{[^}]*inset: 0;[^}]*pointer-events: none;[^}]*border-width: 0 1px 1px;/);
    expect(sourceText).toMatch(/\.pane\.selected::after \{ border-color: var\(--pane-ring-selected\); \}/);
    expect(sourceText).toMatch(/\.pane\.blocked::after \{ border-color: var\(--pane-ring-blocked\); \}/);
    expect(sourceText).toMatch(/\.pane\.blocked\.selected::after \{ border-color: var\(--pane-ring-blocked-selected\); \}/);
  });
});

describe("TabBar without the workspace selector", () => {
  it("starts with the tabs, at the left edge of the panes, and has no workspace button: the status bar has the workspace selector", async () => {
    const { wrapper } = await mountTabBar();
    const children = Array.from(wrapper.get(".tab-bar").element.children);
    expect(children[0].classList.contains("nav-tabs")).toBe(true);
    expect(children[1].classList.contains("add")).toBe(true);
    expect(wrapper.find(".workspace-button").exists()).toBe(false);
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "TabBar.vue"), "utf8");
    expect(sourceText).not.toContain("WorkspaceButton");
    expect(sourceText).toMatch(/\.tab-bar \{[^}]*padding: 4px var\(--pane-radius\) 0 0;/);
  });
});

describe("TabBar place in the window", () => {
  it("sits on top of the viewport: the file App.vue shows the tab bar before the viewport", () => {
    const sourceText = Fs.readFileSync(Path.resolve(import.meta.dirname, "../App.vue"), "utf8");
    const tabBarIndex = sourceText.indexOf("<TabBar ");
    expect(tabBarIndex).toBeGreaterThan(-1);
    expect(tabBarIndex).toBeLessThan(sourceText.indexOf('<div class="stage"'));
  });
});

describe('Tab bar and Tab Explorer indicators', () => {
	it('keeps activity and voice input indicators in sync for an inactive tab', async () => {
		const { voiceInput } = await import('../stores/voice_input');
		const { default: FilesPanel } = await import('./FilesPanel.vue');
		const { session, wrapper } = await mountTabBar();
		const explorer = mount(FilesPanel);
		const wasVoiceInputEnabled = settings.voiceInput;
		session.state.snapshot = {
			...SNAPSHOT,
			tabs: SNAPSHOT.tabs.map((tab) => ({
				...tab,
			})),
			panes: SNAPSHOT.panes.map((pane) => pane.pane_id === 'p2' ? {
				...pane,
				agent: 'codex',
			} : pane),
		};
		settings.voiceInput = true;
		voiceInput.ownerPaneId = 'p3';
		voiceInput.state = 'recording';
		try {
			await flushPromises();
			const rows = explorer.findAll('.tab-explorer-row');
			const row = rows[1];
			const rowButton = row.get('.tab-explorer-tab');
			const tab = wrapper.get('[data-tab-id="t2"] [role="tab"]');
			expect(rowButton.attributes('aria-current')).toBeUndefined();
			expect(rowButton.get('.dot').classes()).toEqual(tab.get('.dot').classes());
			expect(rowButton.get('.dot').classes()).toContain('blocked');
			expect(rowButton.get('.kind').classes()).toContain('bi-openai');
			expect(rowButton.get('.name').text()).toBe(tab.get('.tab-label').text());
			expect(Array.from(rowButton.element.children)).toEqual([
				rowButton.get('.dot').element,
				rowButton.get('.kind').element,
				rowButton.get('.name').element,
				rowButton.get('.voice-recording-icon').element,
			]);
			expect(rowButton.element.nextElementSibling).toBe(row.get('[aria-label="Close review"]').element);
			expect(rows.map((entry) => entry.find('.voice-recording-icon').exists())).toEqual([false, true, false]);
			expect(wrapper.findAll('[role=tab]').map((entry) => entry.find('.voice-recording-icon').exists()))
				.toEqual([false, true, false]);

			const rowMicrophone = rowButton.get('.voice-recording-icon');
			const tabMicrophone = tab.get('.voice-recording-icon');
			expect(rowMicrophone.classes()).toEqual(tabMicrophone.classes());
			expect(rowMicrophone.attributes('aria-label')).toBe('Voice input is recording');
			expect(tabMicrophone.attributes('aria-label')).toBe('Voice input is recording');

			session.state.snapshot.tabs[1]!.agent_status = 'working';
			voiceInput.state = 'idle';
			voiceInput.ownerPaneId = null;
			voiceInput.transcriptions = [{
				id: 1,
				paneId: 'p3',
				recordingId: 1,
				state: 'waiting',
				recordingSeconds: 1,
			}];
			await flushPromises();
			expect(rowButton.get('.dot').classes()).toEqual(tab.get('.dot').classes());
			expect(rowButton.get('.dot').classes()).toContain('working');
			expect(rowButton.get('.voice-recording-icon').element).toBe(rowMicrophone.element);
			expect(tab.get('.voice-recording-icon').element).toBe(tabMicrophone.element);
			expect(rowMicrophone.classes()).toEqual(tabMicrophone.classes());
			expect(rowMicrophone.classes()).toContain('is-waiting');

			voiceInput.transcriptions[0]!.state = 'transcribing';
			await flushPromises();
			expect(rowButton.get('.voice-recording-icon').element).toBe(rowMicrophone.element);
			expect(tab.get('.voice-recording-icon').element).toBe(tabMicrophone.element);
			expect(rowMicrophone.classes()).toEqual(tabMicrophone.classes());
			expect(rowMicrophone.classes()).toContain('is-transcribing');
			expect(rowMicrophone.attributes('aria-label')).toBe('Changing the speech into text…');
			expect(tabMicrophone.attributes('aria-label')).toBe('Changing the speech into text…');

			voiceInput.transcriptions = [];
			await flushPromises();
			expect(explorer.find('.voice-recording-icon').exists()).toBe(false);
			expect(wrapper.find('.voice-recording-icon').exists()).toBe(false);
		} finally {
			explorer.unmount();
			wrapper.unmount();
			voiceInput.ownerPaneId = null;
			voiceInput.state = 'idle';
			voiceInput.transcriptions = [];
			settings.voiceInput = wasVoiceInputEnabled;
		}
	});
});

describe("TabBar long press on the plus button (issue #980)", () => {
  /** Presses the plus button for the given time, then releases it with a click. */
  async function press(wrapper: Awaited<ReturnType<typeof mountTabBar>>["wrapper"], pressedMs: number) {
    const plus = wrapper.get("button.add");
    await plus.trigger("pointerdown", { button: 0 });
    vi.advanceTimersByTime(pressedMs);
    await flushPromises();
    await plus.trigger("pointerup");
    await plus.trigger("click");
  }

  /** The list of the commands, which is teleported to the body. */
  function commandMenu(): HTMLElement | null {
    return document.body.querySelector<HTMLElement>("[role=menu]");
  }

  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(NewPane.onNewPaneClick).mockClear();
    vi.mocked(NewPane.startNewTab).mockClear();
    settings.ownedAgents = ["claude", "codex"];
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("opens the list of the available commands after a press of 500 milliseconds, and creates no tab", async () => {
    const { wrapper } = await mountTabBar();
    await press(wrapper, 500);
    const menu = commandMenu();
    expect(menu).not.toBeNull();
    expect(menu?.getAttribute("aria-label")).toBe("Commands of a new tab");
    const itemList = [...(menu?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])];
    expect(itemList.map((item) => item.textContent?.trim())).toEqual(["Terminal", "Claude Code", "Codex"]);
    expect(NewPane.onNewPaneClick).not.toHaveBeenCalled();
    expect(NewPane.startNewTab).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it("shows Antigravity only while Antigravity is switched on in the Settings window", async () => {
    settings.ownedAgents = ["claude", "codex", "antigravity"];
    const { wrapper } = await mountTabBar();
    await press(wrapper, 500);
    const itemList = [...(commandMenu()?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])];
    expect(itemList.map((item) => item.dataset.command)).toEqual(["terminal", "claude", "codex", "agy"]);
    wrapper.unmount();
  });

  it("keeps the plain click when the press is shorter than 500 milliseconds", async () => {
    const { wrapper } = await mountTabBar();
    await press(wrapper, 499);
    expect(commandMenu()).toBeNull();
    expect(NewPane.onNewPaneClick).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it("creates a tab with the chosen command, and closes the list", async () => {
    const { wrapper } = await mountTabBar();
    await press(wrapper, 500);
    commandMenu()?.querySelector<HTMLElement>("[data-command=codex]")?.click();
    await flushPromises();
    expect(NewPane.startNewTab).toHaveBeenCalledWith("codex");
    expect(commandMenu()).toBeNull();
    wrapper.unmount();
  });

  it("closes the list with the key Escape, and creates no tab", async () => {
    const { wrapper } = await mountTabBar();
    await press(wrapper, 500);
    await flushPromises();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await flushPromises();
    expect(commandMenu()).toBeNull();
    expect(NewPane.startNewTab).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it("closes the list on a click outside the list, and creates no tab", async () => {
    const { wrapper } = await mountTabBar();
    await press(wrapper, 500);
    await flushPromises();
    document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    await flushPromises();
    expect(commandMenu()).toBeNull();
    expect(NewPane.startNewTab).not.toHaveBeenCalled();
    wrapper.unmount();
  });
});

it.each(['at startup', 'after reopening from Past chats'])('restores a saved summary %s without asking the model', async (entryPoint) => {
	const savedTitle = 'Investigate missing toy robot maps after a battery replacement and repeated restarts';
	const isReopened = entryPoint === 'after reopening from Past chats';
	localStorage.setItem('heidrun.generatedTabLabels', JSON.stringify({
		'codex:restored-chat': {
			title: savedTitle,
			label: 'Robot Map Loss',
		},
	}));
	vi.resetModules();
	const { session, wrapper } = await mountTabBar();
	const { chatTabTargets, refreshChatTabNames, resumedTabLabelToken } = await import('../stores/chat_tab_names');
	const snapshot = {
		...SNAPSHOT,
		tabs: SNAPSHOT.tabs.map((tab) => tab.tab_id === 't1' ? { ...tab, label: isReopened ? savedTitle : 'codex' } : tab),
		panes: SNAPSHOT.panes.map((pane) => pane.pane_id === 'p1' ? {
			...pane,
			agent: 'codex',
			tokens: isReopened ? {
				heidrun_resumed_tab_label: resumedTabLabelToken('t1', savedTitle),
			} : undefined,
			agent_session: {
				source: 'native',
				kind: 'session',
				agent: 'codex',
				value: 'restored-chat',
			},
		} : pane),
	};
	session.state.snapshot = snapshot;
	readChatTitles.mockResolvedValue({
		codex: {
			'restored-chat': savedTitle,
		},
		claude: {},
	});
	await refreshChatTabNames(chatTabTargets(snapshot.tabs, session.allPanes.value));
	await flushPromises();
	expect(wrapper.get('[data-tab-id="t1"] [role="tab"]').text()).toBe('Robot Map Loss');
	expect(writeChatSummary).not.toHaveBeenCalled();

	session.state.snapshot = {
		...snapshot,
		tabs: snapshot.tabs.map((tab) => tab.tab_id === 't1' ? { ...tab, label: 'My robot notes' } : tab),
	};
	await flushPromises();
	expect(wrapper.get('[data-tab-id="t1"] [role="tab"]').text()).toBe('My robot notes');
	wrapper.unmount();
});
