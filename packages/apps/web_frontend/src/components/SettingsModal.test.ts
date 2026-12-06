import { beforeEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";

vi.mock("@tauri-apps/api/core", () => ({ invoke: vi.fn(async () => []) }));
vi.mock("@tauri-apps/api/event", () => ({ listen: vi.fn(async () => () => {}) }));
vi.mock("@tauri-apps/api/path", () => ({ homeDir: vi.fn(async () => "/home") }));
vi.mock("@tauri-apps/api/webview", () => ({ getCurrentWebview: () => ({ setZoom: vi.fn(async () => {}) }) }));

/** Mounts the Settings window. */
async function mountSettings() {
  const { settingsModal } = await import("../stores/settings");
  const { default: SettingsModal } = await import("./SettingsModal.vue");
  settingsModal.open = true;
  const wrapper = mount(SettingsModal, { attachTo: document.body });
  await flushPromises();
  return wrapper;
}

beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
});

describe("SettingsModal: sections", () => {
  it("lists the thirteen sections in the sidebar, by topic (issues #556, #596, #638, #662, and #978), and without the old sections New tab, Mouse, Finished items, Needs you, and Past chats", async () => {
    const wrapper = await mountSettings();
    const entries = wrapper.findAll("nav .nav-link").map((entry) => entry.text());
    expect(entries).toEqual(["General", "Color themes", "Terminal", "Text detection", "Coding agents", "Dashboard", "Confirmations", "Guards", "Notifications", "Sidebars", "Dynamic topics", "Mobile access", "Voice input"]);
    wrapper.unmount();
  });

  it("marks the open section as the active link of the Bootstrap nav, and moves the mark when another link is clicked", async () => {
    const wrapper = await mountSettings();
    const links = wrapper.findAll("nav .nav-link");
    expect(links.map((link) => link.classes().includes("active"))).toEqual([true, false, false, false, false, false, false, false, false, false, false, false, false]);
    expect(links[0].attributes("aria-current")).toBe("page");
    await links[6].trigger("click");
    expect(wrapper.get("h3").text()).toBe("Confirmations");
    expect(links.map((link) => link.classes().includes("active"))).toEqual([false, false, false, false, false, false, true, false, false, false, false, false, false]);
    expect(links[6].attributes("aria-current")).toBe("page");
    expect(links[0].attributes("aria-current")).toBeUndefined();
    wrapper.unmount();
  });
});

describe("SettingsModal: section Text detection (issue #638)", () => {
  it("opens its own section after the section Terminal, with its own icon, and keeps it out of the section Terminal", async () => {
    const { settingsModal } = await import("../stores/settings");
    const wrapper = await mountSettings();
    const links = wrapper.findAll("nav .nav-link");
    expect(links[3].text()).toBe("Text detection");
    expect(links[3].get("i").classes()).toContain("bi-regex");
    await links[3].trigger("click");
    expect(settingsModal.section).toBe("textDetection");
    expect(wrapper.get("section h3").text()).toBe("Text detection");
    expect(wrapper.find('[data-option="textDetection"]').exists()).toBe(true);
    settingsModal.section = "terminal";
    await flushPromises();
    expect(wrapper.find('[data-option="textDetection"]').exists()).toBe(false);
    wrapper.unmount();
  });
});

describe("SettingsModal: section Sidebars (issues #442 and #556)", () => {
  it("opens the section Sidebars with one heading for each sidebar section: Needs you, Past chats, and Source control", async () => {
    const { settingsModal } = await import("../stores/settings");
    settingsModal.section = "sidebars";
    const wrapper = await mountSettings();
    expect(wrapper.get("section h3").text()).toBe("Sidebars");
    expect(wrapper.findAll("section h4").map((heading) => heading.text())).toEqual(["Needs you", "Past chats", "Source control", "Code hosting"]);
    wrapper.unmount();
  });

	it('saves the Code hosting list limit and restores it on the next application startup', async () => {
		localStorage.setItem('heidrun.settings', JSON.stringify({
			ownedAgentsConfigured: true,
		}));
		const { settingsModal } = await import('../stores/settings');
		settingsModal.section = 'sidebars';
		const wrapper = await mountSettings();
		const field = wrapper.get<HTMLInputElement>('#code-hosting-list-limit');
		expect(wrapper.get('label[for="code-hosting-list-limit"]').text()).toBe('Maximum results per list');
		expect(field.element.value).toBe('30');
		await field.setValue('50');
		for (const invalid of ['', '0', '101', '50.5']) {
			await field.setValue(invalid);
			expect(field.element.value).toBe('50');
		}
		wrapper.unmount();

		vi.resetModules();
		const { settings } = await import('../stores/settings');
		expect(settings.codeHostingListLimit).toBe(50);
	});

  it("opens the section Guards when the confirmation window asks for the section by its identifier guards (issue #596)", async () => {
    const { openSettings, settingsModal } = await import("../stores/settings");
    openSettings("guards");
    const wrapper = await mountSettings();
    expect(settingsModal.section).toBe("guards");
    expect(wrapper.get("section h3").text()).toBe("Guards");
    expect(wrapper.find('[data-field="no-project"]').exists()).toBe(true);
    wrapper.unmount();
  });

  it("opens the section Coding agents when another part of the application asks for the section by its identifier agents", async () => {
    const { openSettings, settingsModal } = await import("../stores/settings");
    openSettings("agents");
    const wrapper = await mountSettings();
    expect(settingsModal.section).toBe("agents");
    expect(wrapper.get("section h3").text()).toBe("Coding agents");
    wrapper.unmount();
  });
});

describe("SettingsModal: frame (issue #412)", () => {
  it("is a Bootstrap dialog with a header, a title, a body, and a close button", async () => {
    const wrapper = await mountSettings();
    const dialog = wrapper.get("dialog");
    expect(dialog.classes()).toEqual(expect.arrayContaining(["dialog", "dialog-lg", "dialog-instant", "dialog-nonmodal"]));
    expect(dialog.attributes("aria-labelledby")).toBe("settings-title");
    expect(wrapper.get("#settings-title").text()).toBe("Settings");
    expect(wrapper.get("#settings-title").classes()).toContain("dialog-title");
    expect(wrapper.find(".dialog-header button.btn").exists()).toBe(true);
    expect(wrapper.find(".dialog-body nav.nav").exists()).toBe(true);
    wrapper.unmount();
  });

  it("closes the window with the close button and with a click on the dark layer, and stays open for a click inside the dialog", async () => {
    const wrapper = await mountSettings();
    const { settingsModal } = await import("../stores/settings");
    await wrapper.get("dialog").trigger("mousedown");
    expect(settingsModal.open).toBe(true);
    await wrapper.get(".overlay").trigger("mousedown");
    expect(settingsModal.open).toBe(false);
    settingsModal.open = true;
    await wrapper.get(".dialog-header button").trigger("click");
    expect(settingsModal.open).toBe(false);
    wrapper.unmount();
  });

  it("draws the close button as a big X with no border and no background of its own, and not as the square Bootstrap close button", async () => {
    const wrapper = await mountSettings();
    const closeButton = wrapper.get(".dialog-header button");
    expect(closeButton.classes()).toEqual(expect.arrayContaining(["btn", "border-0", "fs-4"]));
    expect(closeButton.classes()).not.toContain("btn-close");
    expect(wrapper.findComponent({ name: "DialogCloseButton" }).exists()).toBe(true);
    expect(closeButton.find(".bi-x-lg").exists()).toBe(true);
    expect(closeButton.text()).toBe("");
    wrapper.unmount();
  });

  it("names the close button for the screen reader", async () => {
    const wrapper = await mountSettings();
    expect(wrapper.get(".dialog-header button").attributes("aria-label")).toBe("Close (Escape)");
    expect(wrapper.get(".dialog-header button").attributes("title")).toBe("Close the window (Escape)");
    wrapper.unmount();
  });
});

describe("SettingsModal: key Escape", () => {
  it("closes the Settings window on the key Escape", async () => {
    const wrapper = await mountSettings();
    const { settingsModal } = await import("../stores/settings");
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    expect(settingsModal.open).toBe(false);
    wrapper.unmount();
  });

  it("leaves the Settings window open on the key Escape while the guard window is open over it (issue #596)", async () => {
    const wrapper = await mountSettings();
    const { settingsModal } = await import("../stores/settings");
    const { closeGuardWindow, openNewGuardWindow } = await import("../stores/guard_window");
    openNewGuardWindow();
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    expect(settingsModal.open).toBe(true);
    closeGuardWindow();
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    expect(settingsModal.open).toBe(false);
    wrapper.unmount();
  });

  it("closes only the open information card of the section Dynamic topics on the first key Escape, and the window on the second", async () => {
    const { settingsModal } = await import("../stores/settings");
    const wrapper = await mountSettings();
    settingsModal.section = "dynamicTopics";
    await flushPromises();
    const mark = wrapper.findAll(".information-card-part")[0];
    await mark.trigger("click");
    expect(wrapper.find(".popover").exists()).toBe(true);
    await mark.trigger("keydown", { key: "Escape" });
    expect(wrapper.find(".popover").exists()).toBe(false);
    expect(settingsModal.open).toBe(true);
    await mark.trigger("keydown", { key: "Escape" });
    expect(settingsModal.open).toBe(false);
    wrapper.unmount();
  });
});

describe("SettingsModal: status item", () => {
  it("shows a switch for the status item in the section Notifications, switched on by default", async () => {
    const wrapper = await mountSettings();
    const { settingsModal } = await import("../stores/settings");
    settingsModal.section = "notifications";
    await flushPromises();
    const label = wrapper.findAll("label").find((candidate) => candidate.text() === "Show the status item in the macOS menu bar");
    expect(label).toBeDefined();
    const checkbox = wrapper.get(`input[id="${label!.attributes("for")}"]`);
    expect(checkbox.attributes("role")).toBe("switch");
    expect((checkbox.element as HTMLInputElement).checked).toBe(true);
    await checkbox.setValue(false);
    const { settings } = await import("../stores/settings");
    expect(settings.showStatusItem).toBe(false);
    wrapper.unmount();
  });
});

describe("SettingsModal: heading Needs you of the section Sidebars (issues #417 and #556)", () => {
  it("shows a switch for the list of workspaces, switched on by default, and saves the choice", async () => {
    const wrapper = await mountSettings();
    const { settings, settingsModal } = await import("../stores/settings");
    settingsModal.section = "sidebars";
    await flushPromises();
    expect(wrapper.get("section h3").text()).toBe("Sidebars");
    const label = wrapper.findAll("label").find((candidate) => candidate.text() === "Show the workspaces");
    expect(label).toBeDefined();
    const checkbox = wrapper.get(`input[id="${label!.attributes("for")}"]`);
    expect(checkbox.attributes("role")).toBe("switch");
    expect((checkbox.element as HTMLInputElement).checked).toBe(true);
    expect(settings.showWorkspacesInNeedsYou).toBe(true);
    await checkbox.setValue(false);
    expect(settings.showWorkspacesInNeedsYou).toBe(false);
    expect(JSON.parse(localStorage.getItem("heidrun.settings") ?? "{}").showWorkspacesInNeedsYou).toBe(false);
    wrapper.unmount();
  });

  it("uses a different icon for the section Sidebars than for the section Notifications, because the bell is the icon of the Needs you sidebar section", async () => {
    const wrapper = await mountSettings();
    const icons = wrapper.findAll("nav .nav-link").map((entry) => entry.get("i").classes().find((name) => name.startsWith("bi-")));
    const sidebarsIcon = icons[9];
    const notificationsIcon = icons[8];
    expect(sidebarsIcon).toBe("bi-layout-sidebar-inset-reverse");
    expect(notificationsIcon).toBe("bi-bell");
    wrapper.unmount();
  });
});

describe('SettingsModal: Color themes', () => {
  it('applies a named color theme throughout the application and remembers it after closing Settings', async () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: () => {},
    }));
    const { settings, settingsModal } = await import('../stores/settings');
    await import('../stores/theme');
    const { ThemePalette } = await import('../design/theme_palette');
    settings.theme = 'light';
    settingsModal.section = 'designReview';
    let wrapper = await mountSettings();
    expect(wrapper.get('h3').text()).toBe('Color themes');
    expect(wrapper.text()).toContain('Cool blue actions, links, and selections.');
    const oceanTheme = wrapper.findAll('[data-option="colorTheme"] button').find((button) => button.text().includes('Ocean'));
    expect(oceanTheme).toBeDefined();
    await oceanTheme?.trigger('click');
    expect(document.documentElement.style.getPropertyValue('--action-bg')).toBe('#145bb8');
    expect(document.documentElement.style.getPropertyValue('--link')).toBe('#175caa');
    expect(document.documentElement.style.getPropertyValue('--working')).toBe('');
    wrapper.unmount();
    settings.theme = 'dark';
    await flushPromises();
    wrapper = await mountSettings();
    expect(ThemePalette.state.mode).toBe('dark');
    expect(ThemePalette.selectedTheme.value).toBe('ocean');
    expect(document.documentElement.style.getPropertyValue('--action-bg')).toBe('#2767c8');
    expect(wrapper.findAll('[data-option="colorTheme"] button')[1].attributes('aria-pressed')).toBe('true');
    wrapper.unmount();
    vi.unstubAllGlobals();
  });

  it('shows the description of the selected color theme in the text color of the main action', async () => {
    const { settingsModal } = await import('../stores/settings');
    settingsModal.section = 'designReview';
    const wrapper = await mountSettings();
    const rowList = wrapper.findAll('[data-option="colorTheme"] .list-group-item');
    expect(rowList.filter((row) => row.classes().includes('active'))).toHaveLength(1);
    for (const row of rowList) {
      const isSelected = row.classes().includes('active');
      expect(row.findAll('span')[1].classes().includes('text-body-secondary')).toBe(isSelected === false);
    }
    wrapper.unmount();
  });
});

describe('SettingsModal restore defaults', () => {
	it('asks before restoring one section, preserves other sections and saves the restored preferences', async () => {
		const { settings, settingsModal } = await import('../stores/settings');
		const { answerConfirm, confirmDialog } = await import('../stores/confirm');
		settingsModal.section = 'notifications';
		settings.goatSound = true;
		settings.showStatusItem = false;
		settings.notificationChannels.blocked.isSoundEnabled = true;
		const wrapper = await mountSettings();
		const restoreButton = wrapper.get('[data-action="restore-section-defaults"]');
		expect(restoreButton.text()).toBe('Restore Notifications defaults');
		expect(restoreButton.attributes('title')).toBe('Restore the default preferences for this section.');
		expect(wrapper.find('[data-action="restore-all-defaults"]').exists()).toBe(false);
		const restoreRow = restoreButton.element.parentElement;
		const divider = restoreRow?.parentElement?.previousElementSibling;
		expect(divider?.classList.contains('border-top')).toBe(true);
		expect(divider?.parentElement?.classList.contains('gap-3')).toBe(true);
		const sectionHelp = wrapper.get('[data-action="restore-section-defaults"] + .information-card-part');
		await sectionHelp.trigger('click');
		expect(sectionHelp.text()).toContain('only the preferences in this section');
		expect(confirmDialog.open).toBe(false);
		await sectionHelp.trigger('keydown', {
			key: 'Escape',
		});

		await restoreButton.trigger('click');
		expect(confirmDialog.title).toContain('Notifications');
		expect(settings.showStatusItem).toBe(false);
		answerConfirm(false);
		await flushPromises();
		expect(settings.showStatusItem).toBe(false);

		await restoreButton.trigger('click');
		answerConfirm(true);
		await flushPromises();
		expect(settings.showStatusItem).toBe(true);
		expect(settings.notificationChannels.blocked.isSoundEnabled).toBe(false);
		expect(settings.goatSound).toBe(true);
		expect(JSON.parse(localStorage.getItem('heidrun.settings') ?? '{}').showStatusItem).toBe(true);
		wrapper.unmount();
	});

	it('restores preferences from several sections while keeping saved searches', async () => {
		const { settings, settingsModal } = await import('../stores/settings');
		const { ThemePalette } = await import('../design/theme_palette');
		const { answerConfirm, confirmDialog } = await import('../stores/confirm');
		const { invoke } = await import('@tauri-apps/api/core');
		settings.goatSound = true;
		settings.mouseMode = 'app';
		settings.voiceInputLanguage = 'fr';
		settings.codeHostingSavedSearches.issues.push({
			name: 'My search',
			query: 'is:open',
		});
		ThemePalette.selectTheme('ocean');
		const wrapper = await mountSettings();
		expect(wrapper.get('[data-action="restore-section-defaults"]').text()).toBe('Restore general defaults');
		const restoreAllButton = wrapper.get('[data-action="restore-all-defaults"]');
		expect(restoreAllButton.attributes('title')).toBe('Restore the default preferences across all Settings sections.');
		const allHelp = wrapper.get('[data-action="restore-all-defaults"] + .information-card-part');
		await allHelp.trigger('click');
		expect(allHelp.text()).toContain('Dashboard network sharing turn off');
		expect(confirmDialog.open).toBe(false);
		await allHelp.trigger('keydown', {
			key: 'Escape',
		});
		await restoreAllButton.trigger('click');
		expect(confirmDialog.title).toContain('Mobile access');
		answerConfirm(true);
		await flushPromises();

		expect(settings.goatSound).toBe(false);
		expect(settings.mouseMode).toBe('select');
		expect(settings.voiceInputLanguage).toBe('auto');
		expect(ThemePalette.selectedTheme.value).toBe('amber');
		expect(settings.codeHostingSavedSearches.issues[0]?.name).toBe('My search');
		expect(invoke).toHaveBeenCalledWith('mobile_disable');
		expect(invoke).toHaveBeenCalledWith('heidrun_code_dashboard_local_network_disable');
		settingsModal.section = 'guards';
		await flushPromises();
		expect(wrapper.find('[data-action="restore-section-defaults"]').exists()).toBe(false);
		wrapper.unmount();
	});
});
