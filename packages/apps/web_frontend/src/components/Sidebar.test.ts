import { invoke } from "@tauri-apps/api/core";
import { writeText } from "@tauri-apps/plugin-clipboard-manager";
import { openUrl } from "@tauri-apps/plugin-opener";
import { chatAboutReference } from "../stores/chat_open";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";
import type { RefContext } from "../lib/refs";
import type { SessionSnapshot } from "../lib/types";
import type { GitStatus } from "../stores/git";
import { settings } from "../stores/settings";

vi.mock("@tauri-apps/api/core", () => ({ invoke: vi.fn(async () => null) }));
vi.mock("@tauri-apps/api/event", () => ({ listen: vi.fn(async () => () => {}) }));
vi.mock('@tauri-apps/plugin-clipboard-manager', async (importOriginal) => ({
	...await importOriginal<typeof import('@tauri-apps/plugin-clipboard-manager')>(),
	writeText: vi.fn(async () => {}),
}));
vi.mock('@tauri-apps/plugin-opener', async (importOriginal) => ({
	...await importOriginal<typeof import('@tauri-apps/plugin-opener')>(),
	openUrl: vi.fn(async () => {}),
}));
vi.mock('../stores/chat_open', async (importOriginal) => ({
	...await importOriginal<typeof import('../stores/chat_open')>(),
	chatAboutReference: vi.fn(async () => {}),
}));
vi.mock("../lib/refs", async (importOriginal) => {
  const original = await importOriginal<typeof import("../lib/refs")>();
  return { ...original, refContext: vi.fn() };
});

enableAutoUnmount(afterEach);

const SNAPSHOT = {
  workspaces: [
    { workspace_id: "w1", number: 1, label: "heidrun", agent_status: "idle" },
    { workspace_id: "w2", number: 2, label: "teamwright", agent_status: "idle" },
  ],
  panes: [
    { pane_id: "p1", workspace_id: "w1", agent: "claude", agent_status: "idle" },
    { pane_id: "p2", workspace_id: "w1", agent: "codex", agent_status: "idle" },
    { pane_id: "p3", workspace_id: "w1" },
  ],
  agents: [],
  tabs: [],
  layouts: [],
} as unknown as SessionSnapshot;

/** The agents of the snapshot run, and none of them calls. */
async function mountSidebar(snapshot: SessionSnapshot = SNAPSHOT) {
  const session = await import("../stores/session");
  const { default: Sidebar } = await import("./Sidebar.vue");
  session.state.snapshot = snapshot;
  session.state.selectedWorkspaceId = "w1";
  for (const paneId of Object.keys(session.state.dismissed)) {
    delete session.state.dismissed[paneId];
  }
  const wrapper = mount(Sidebar, { global: { stubs: { LaunchersPanel: true, SourceControlPanel: true, CodeHostingPanel: true, FilesPanel: true, FileSearchPanel: true } } });
  return { session, wrapper };
}

/** The snapshot, with one agent that is blocked and one agent that has finished. */
function snapshotWithCalls(): SessionSnapshot {
  return {
    ...SNAPSHOT,
    panes: [
      ...SNAPSHOT.panes,
      { pane_id: "p8", workspace_id: "w2", tab_id: "t2", agent: "claude", agent_status: "blocked" },
      { pane_id: "p9", workspace_id: "w2", tab_id: "t2", agent: "codex", agent_status: "done" },
    ],
  } as unknown as SessionSnapshot;
}

/** The context of a repository with a remote address on `forge`, or without a remote address for a null forge. */
function contextOf(forge: "github" | "gitlab" | null, base: string | null = "https://example.com/team/app"): RefContext {
  return { base, origin: "https://example.com", forge, ticketUrl: null, ticketPrefixes: [], enabled: true };
}

/** The class of the icon of the button Code hosting of the sidebar icon bar. */
function codeHostingIconClass(wrapper: Awaited<ReturnType<typeof mountSidebar>>["wrapper"]): string {
  return wrapper.get(".sidebar-icon-bar [role=tab][aria-label='Code hosting'] i.bi").classes()[1];
}

beforeEach(async () => {
  localStorage.clear();
  vi.clearAllMocks();
  const { refContext } = await import("../lib/refs");
  vi.mocked(refContext).mockResolvedValue(contextOf(null, null));
  (await import("../stores/git")).git.status = {};
  settings.leftSidebarSection = "launchers";
  settings.gitLogFilesView = 'list';
  settings.leftCollapsed = false;
});

describe("Sidebar without the list of workspaces", () => {
  it("shows no workspace, no heading Workspaces, and no plus button for a new workspace: the workspace status bar section has them", async () => {
    const { wrapper } = await mountSidebar();
    expect(wrapper.text()).not.toContain("heidrun");
    expect(wrapper.text()).not.toContain("teamwright");
    expect(wrapper.find(".ws-row").exists()).toBe(false);
    expect(wrapper.find(".heading").exists()).toBe(false);
    expect(wrapper.find("button.add").exists()).toBe(false);
    expect(wrapper.text()).not.toContain("Workspaces");
  });

  it("shows no tab and no pane either", async () => {
    const { wrapper } = await mountSidebar();
    expect(wrapper.findAll(".item")).toHaveLength(0);
  });

  it("does not show the cards of the agents at the bottom of the sidebar: the right sidebar holds them", async () => {
    const { wrapper } = await mountSidebar(snapshotWithCalls());
    expect(wrapper.find(".attention").exists()).toBe(false);
    expect(wrapper.find(".card").exists()).toBe(false);
    expect(wrapper.text()).not.toContain("BLOCKED");
  });
});

describe("Sidebar icon bar of the left sidebar", () => {
  it("shows the six left sidebar sections in order", async () => {
    const { wrapper } = await mountSidebar();
    const buttons = wrapper.findAll(".sidebar-icon-bar [role=tab]");
    expect(buttons.map((button) => button.attributes("aria-label"))).toEqual(["Workspace Explorer", "Search in files", "Launchers", "Source Control", "Code hosting", "Git Log"]);
    expect(buttons[0].attributes("title")).toBe("Workspace Explorer");
    expect(buttons.map((button) => button.attributes("role"))).toEqual(["tab", "tab", "tab", "tab", "tab", "tab"]);
    expect(wrapper.get(".sidebar-icon-bar .icons").attributes("aria-label")).toBe("Left sidebar");
  });

	it('shows one icon for each left sidebar section', async () => {
		const { wrapper } = await mountSidebar();
		const icons = wrapper.findAll('.sidebar-icon-bar [role=tab] i.bi');
		expect(icons.map((icon) => icon.classes()[1])).toEqual([
			'bi-folder2', 'bi-search', 'bi-play-circle', 'bi-git', 'bi-cloud', 'bi-diagram-2',
		]);
	});

	it.each([
		['github', 'GitHub', 'https://github.com/team/app', '/commit/', 'https://github.com/test-author.png?size=48'],
		['gitlab', 'GitLab', 'https://gitlab.com/team/app', '/-/commit/', 'https://gitlab.com/uploads/avatar.png'],
	] as const)('opens Git Log and provides commit actions on %s', async (forge, service, repository, addressPath, avatar) => {
		const { git } = await import('../stores/git');
		const { refContext } = await import('../lib/refs');
		const { DiffPanes } = await import('../stores/diff_panes');
		const openDiff = vi.spyOn(DiffPanes, 'openInNewTab').mockResolvedValue(true);
		vi.mocked(refContext).mockResolvedValue(contextOf(forge, repository));
		const commit = '0101010101010101010101010101010101010101';
		const address = `${repository}${addressPath}${commit}`;
		git.status.w1 = {
			root: '/test/history',
			branch: 'main',
			upstream: null,
			ahead: 0,
			behind: 0,
			changed: 0,
			untracked: 0,
			files: [],
			last_sha: commit,
			last_subject: 'Update the guide',
			last_time: null,
			remote: null,
		};
		const date = new Date(Date.now() - 3 * 86_400_000 - 1000).toISOString();
		vi.mocked(invoke).mockImplementation(async (command) => {
			if (command === 'gitLog') {
				return [{
					id: commit,
					subject: 'Update the guide',
					date,
				}, {
					id: '0202020202020202020202020202020202020202',
					subject: 'Add a longer example',
					date,
				}];
			}
			if (command === 'gitLogDetails') {
				return {
					author: 'Test Author',
					message: 'Update the guide\n\nExplain the new setting.',
					files: ['docs/guide.txt', 'docs/reference/options.txt'],
				};
			}
			if (command === 'forge_cli_cached') {
				const account = forge === 'github'
					? { user: { login: 'test-author', avatarUrl: avatar } }
					: { username: 'test-author', avatarUrl: '/uploads/avatar.png' };
				const commits = {
					c0: { author: account },
					c1: { author: account },
				};
				return JSON.stringify({
					data: forge === 'github'
						? { repository: commits }
						: { project: { repository: commits } },
				});
			}
			return null;
		});
		const { wrapper } = await mountSidebar();
		await wrapper.get('[aria-label="Git Log"][role="tab"]').trigger('click');
		await flushPromises();

		const firstRow = wrapper.get('.git-log-row');
		expect(firstRow.get('[data-scroll]').text()).toBe('Update the guide');
		expect(firstRow.get('time').text()).toBe('3 days ago');
		expect(firstRow.get('img').attributes('src')).toBe(avatar);
		expect(wrapper.findAll('.git-log-row img')).toHaveLength(2);
		expect(vi.mocked(invoke).mock.calls.filter(([command]) => command === 'forge_cli_cached')).toHaveLength(1);
		const subject = firstRow.get('[data-scroll]');
		Object.defineProperty(subject.element, 'clientWidth', { value: 100 });
		Object.defineProperty(subject.element.firstElementChild, 'scrollWidth', { value: 200 });
		await firstRow.trigger('pointerenter');
		expect(subject.classes()).toContain('is-scrolling');
		await firstRow.trigger('pointerleave');
		expect(subject.classes()).not.toContain('is-scrolling');
		await wrapper.get('.git-log-row').trigger('click');
		await flushPromises();
		const card = wrapper.get('.git-log-card .bs-popover-end');
		expect(card.get('time').attributes('datetime')).toBe(date);
		expect(card.get('header .git-log-author').text()).toBe('test-author');
		expect(card.get('img').attributes('src')).toBe(avatar);
		expect(card.get('.git-log-message').text()).toContain('Explain the new setting.');

		await card.get(`button[aria-label="Open in ${service}"]`).trigger('click');
		expect(openUrl).toHaveBeenCalledWith(address);
		await card.get('button[aria-label="Copy commit ID"]').trigger('click');
		expect(writeText).toHaveBeenCalledWith(commit);
		expect(card.get('button[title="docs/guide.txt"]').text()).toContain('guide.txt');
		expect(card.get('button[title="docs/guide.txt"]').text()).toContain('docs');

		const toggleView = card.get('button[aria-label="View changes"]');
		const sourceControlView = settings.sourceControlView;
		await toggleView.trigger('click');
		const menu = card.get('[role="menu"]');
		const items = menu.findAll('button');
		expect(items.map((item) => item.text())).toEqual(['List', 'Tree', 'Expand All', 'Collapse All']);
		expect(items[2].attributes('disabled')).toBeDefined();
		expect(items[3].attributes('disabled')).toBeDefined();
		await items[1].trigger('pointerdown');
		await items[1].trigger('click');
		expect(settings.gitLogFilesView).toBe('tree');
		expect(settings.sourceControlView).toBe(sourceControlView);
		expect(card.get('button[title="docs"]').attributes('aria-expanded')).toBe('true');
		expect(card.get('button[title="docs/reference"]').attributes('aria-expanded')).toBe('true');
		expect(card.get('button[title="docs/guide.txt"]').text()).toBe('guide.txt');

		await card.get('button[title="docs/reference"]').trigger('click');
		expect(card.find('button[title="docs/reference/options.txt"]').exists()).toBe(false);
		await toggleView.trigger('click');
		await card.get('[role="menu"]').findAll('button')[3].trigger('click');
		expect(card.get('button[title="docs"]').attributes('aria-expanded')).toBe('false');
		expect(card.find('button[title="docs/guide.txt"]').exists()).toBe(false);
		await toggleView.trigger('click');
		await card.get('[role="menu"]').findAll('button')[2].trigger('click');
		expect(card.get('button[title="docs"]').attributes('aria-expanded')).toBe('true');
		expect(card.get('button[title="docs/reference/options.txt"]').text()).toBe('options.txt');

		await toggleView.trigger('click');
		await card.get('[role="menu"]').findAll('button')[0].trigger('click');
		expect(card.find('button[title="docs"]').exists()).toBe(false);
		expect(card.get('button[title="docs/guide.txt"]').text()).toContain('docs');

		await card.get('button[title="docs/guide.txt"]').trigger('click');
		await flushPromises();
		expect(openDiff).toHaveBeenCalledWith('w1', '/test/history/docs/guide.txt', commit);
		expect(wrapper.find('.git-log-card .bs-popover-end').exists()).toBe(true);
		await toggleView.trigger('click');
		await card.get('[role="menu"]').findAll('button')[1].trigger('click');
		await card.get('button[title="docs/reference"]').trigger('click');
		await card.get('button[title="docs/guide.txt"]').trigger('click');
		await flushPromises();
		expect(card.get('button[title="docs/reference"]').attributes('aria-expanded')).toBe('false');
		expect(openDiff).toHaveBeenCalledTimes(2);
		await card.get('button[data-commit-chat]').trigger('click');
		expect(chatAboutReference).toHaveBeenCalledWith(address, '0101010', '/test/history');
		openDiff.mockRestore();
		vi.mocked(invoke).mockResolvedValue(null);
	});

  it("shows a cloud for Code hosting while the hosting service is not known: no workspace, no Git repository, or no remote address", async () => {
    const { wrapper, session } = await mountSidebar();
    expect(codeHostingIconClass(wrapper)).toBe("bi-cloud");
    const gitStore = await import("../stores/git");
    gitStore.git.status = { w1: { root: "/work/heidrun" } as GitStatus };
    await flushPromises();
    expect(codeHostingIconClass(wrapper)).toBe("bi-cloud");
    session.state.selectedWorkspaceId = null;
    await flushPromises();
    expect(codeHostingIconClass(wrapper)).toBe("bi-cloud");
  });

  it("shows the GitHub logo for Code hosting when the repository of the selected workspace is on GitHub", async () => {
    const { refContext } = await import("../lib/refs");
    vi.mocked(refContext).mockResolvedValue(contextOf("github"));
    (await import("../stores/git")).git.status = { w1: { root: "/work/heidrun" } as GitStatus };
    const { wrapper } = await mountSidebar();
    await flushPromises();
    expect(codeHostingIconClass(wrapper)).toBe("bi-github");
    expect(wrapper.get(".sidebar-icon-bar [aria-label='Code hosting']").attributes("title")).toBe("Code hosting");
  });

  it("shows the GitLab logo for Code hosting when the repository is on GitLab, and for every host that is not GitHub", async () => {
    const { refContext } = await import("../lib/refs");
    vi.mocked(refContext).mockResolvedValue(contextOf(null));
    (await import("../stores/git")).git.status = { w1: { root: "/work/heidrun" } as GitStatus };
    const { wrapper } = await mountSidebar();
    await flushPromises();
    expect(codeHostingIconClass(wrapper)).toBe("bi-gitlab");
    vi.mocked(refContext).mockResolvedValue(contextOf("gitlab"));
    (await import("../stores/git")).git.status = { w1: { root: "/work/other" } as GitStatus };
    await flushPromises();
    expect(codeHostingIconClass(wrapper)).toBe("bi-gitlab");
  });

  it("changes the logo of Code hosting when another workspace is selected, and reads no list to do it", async () => {
    const { refContext } = await import("../lib/refs");
    vi.mocked(refContext).mockImplementation(async (folder) => contextOf(folder === "/work/heidrun" ? "github" : "gitlab"));
    (await import("../stores/git")).git.status = {
      w1: { root: "/work/heidrun" } as GitStatus,
      w2: { root: "/work/teamwright" } as GitStatus,
    };
    const { wrapper, session } = await mountSidebar();
    await flushPromises();
    expect(codeHostingIconClass(wrapper)).toBe("bi-github");
    session.state.selectedWorkspaceId = "w2";
    await flushPromises();
    expect(codeHostingIconClass(wrapper)).toBe("bi-gitlab");
  });

  it("puts the sidebar icon bar at the left edge, before the content of the sidebar section, in the same frame", async () => {
    const { wrapper } = await mountSidebar();
    const children = Array.from(wrapper.get("aside").element.children).map((child) => child.className);
    expect(children).toEqual(["sidebar-icon-bar", "sidebar-section-body"]);
  });

  it("shows the sidebar section Launchers first, and marks its button as active", async () => {
    const { wrapper } = await mountSidebar();
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.classes("on"))).toEqual([false, false, true, false, false, false]);
    expect(wrapper.find("launchers-panel-stub").exists()).toBe(true);
    expect(wrapper.find("source-control-panel-stub").exists()).toBe(false);
  });

  it("shows the sidebar section Source control after a click on its button, and remembers it", async () => {
    const { wrapper } = await mountSidebar();
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[3].trigger("click");
    expect(settings.leftSidebarSection).toBe("sourceControl");
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.classes("on"))).toEqual([false, false, false, true, false, false]);
    expect(wrapper.find("launchers-panel-stub").exists()).toBe(false);
    expect(wrapper.find("source-control-panel-stub").exists()).toBe(true);
    const restarted = (await mountSidebar()).wrapper;
    expect(restarted.find("source-control-panel-stub").exists()).toBe(true);
  });

  it("shows the sidebar section Workspace Explorer after a click on its button, and remembers it", async () => {
    const { wrapper } = await mountSidebar();
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[0].trigger("click");
    expect(settings.leftSidebarSection).toBe("files");
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.classes("on"))).toEqual([true, false, false, false, false, false]);
    expect(wrapper.find("launchers-panel-stub").exists()).toBe(false);
    expect(wrapper.find("source-control-panel-stub").exists()).toBe(false);
    expect(wrapper.find("files-panel-stub").exists()).toBe(true);
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab] i")[0].classes()).toContain("bi-folder2");
  });

  it("shows the sidebar section Search in files after a click on its button, and remembers it (issue #900)", async () => {
    const { wrapper } = await mountSidebar();
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[1].trigger("click");
    expect(settings.leftSidebarSection).toBe("fileSearch");
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.classes("on"))).toEqual([false, true, false, false, false, false]);
    expect(wrapper.find("file-search-panel-stub").exists()).toBe(true);
    expect(wrapper.find("files-panel-stub").exists()).toBe(false);
    const restarted = (await mountSidebar()).wrapper;
    expect(restarted.find("file-search-panel-stub").exists()).toBe(true);
  });

  it("shows the sidebar section Code hosting after a click on its button, and remembers it", async () => {
    const { wrapper } = await mountSidebar();
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[4].trigger("click");
    expect(settings.leftSidebarSection).toBe("codeHosting");
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.classes("on"))).toEqual([false, false, false, false, true, false]);
    expect(wrapper.find("launchers-panel-stub").exists()).toBe(false);
    expect(wrapper.find("source-control-panel-stub").exists()).toBe(false);
    expect(wrapper.find("files-panel-stub").exists()).toBe(false);
    expect(wrapper.find("code-hosting-panel-stub").exists()).toBe(true);
    const restarted = (await mountSidebar()).wrapper;
    expect(restarted.find("code-hosting-panel-stub").exists()).toBe(true);
  });

  it("collapses after a click on the icon of the sidebar section that it shows, and then selects no icon", async () => {
    const { wrapper } = await mountSidebar();
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[2].trigger("click");
    expect(settings.leftCollapsed).toBe(true);
    expect(wrapper.find(".sidebar-section-body").exists()).toBe(false);
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.classes("on"))).toEqual([false, false, false, false, false, false]);
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.attributes("aria-selected"))).toEqual(["false", "false", "false", "false", "false", "false"]);
    expect(wrapper.get("aside").attributes("style")).toContain("width: 48px");
  });

  it("expands to the sidebar section of an icon after a click on the icon", async () => {
    settings.leftCollapsed = true;
    const { wrapper } = await mountSidebar();
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[3].trigger("click");
    expect(settings.leftCollapsed).toBe(false);
    expect(settings.leftSidebarSection).toBe("sourceControl");
    expect(wrapper.find("source-control-panel-stub").exists()).toBe(true);
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]").map((button) => button.classes("on"))).toEqual([false, false, false, true, false, false]);
  });

  it("expands to the same sidebar section after a click on the icon that collapsed it", async () => {
    const { wrapper } = await mountSidebar();
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[2].trigger("click");
    await wrapper.findAll(".sidebar-icon-bar [role=tab]")[2].trigger("click");
    expect(settings.leftCollapsed).toBe(false);
    expect(wrapper.find("launchers-panel-stub").exists()).toBe(true);
  });

  it("collapses after a click on the collapse button, the first button of the sidebar icon bar, with an arrow toward the left edge", async () => {
    const { wrapper } = await mountSidebar();
    const collapseButton = wrapper.get(".sidebar-icon-bar > .collapse-button");
    expect(collapseButton.get("i").classes()).toContain("bi-chevron-bar-left");
    expect(collapseButton.attributes("aria-label")).toBe("Collapse the sidebar to a bar of icons");
    expect(wrapper.get(".sidebar-icon-bar").element.firstElementChild).toBe(collapseButton.element);
    await collapseButton.trigger("click");
    expect(settings.leftCollapsed).toBe(true);
    expect(wrapper.find(".collapse-button").exists()).toBe(false);
  });

  it("shows the expand button in place of the collapse button when collapsed, and expands to the selected sidebar section after a click on it", async () => {
    settings.leftSidebarSection = "sourceControl";
    const { wrapper } = await mountSidebar();
    expect(wrapper.find(".expand-button").exists()).toBe(false);
    settings.leftCollapsed = true;
    await wrapper.vm.$nextTick();
    const expandButton = wrapper.get(".sidebar-icon-bar > .expand-button");
    expect(wrapper.get(".sidebar-icon-bar").element.firstElementChild).toBe(expandButton.element);
    expect(expandButton.get("i").classes()).toContain("bi-chevron-bar-right");
    await expandButton.trigger("click");
    expect(settings.leftCollapsed).toBe(false);
    expect(wrapper.find("source-control-panel-stub").exists()).toBe(true);
  });

  it("shows the number of changed files on the button of the Source control sidebar section", async () => {
    const { git } = await import("../stores/git");
    git.status = {
      w1: {
        root: "/work/heidrun",
        branch: "main",
        upstream: null,
        ahead: 0,
        behind: 0,
        changed: 1,
        untracked: 1,
        files: [
          { path: "CHANGELOG.md", status: ".M" },
          { path: "new.txt", status: "??" },
        ],
        last_sha: null,
        last_subject: null,
        last_time: null,
        remote: null,
      },
    };
    const { wrapper } = await mountSidebar();
    expect(wrapper.findAll(".sidebar-icon-bar [role=tab]")[3].get(".badge").text()).toBe("2");
    git.status = {};
  });
});
