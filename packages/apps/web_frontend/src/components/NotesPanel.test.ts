import { beforeEach, describe, expect, it, vi } from "vitest";
import { DOMWrapper, mount } from '@vue/test-utils';

vi.mock("@tauri-apps/api/event", () => ({ listen: vi.fn(async () => () => {}) }));

/** Mounts the Clipboard sidebar section with no note. */
async function mountNotesPanel(attachTo?: HTMLElement) {
  const { notes } = await import("../stores/notes");
  const { settings } = await import("../stores/settings");
  const { default: NotesPanel } = await import("./NotesPanel.vue");
  notes.list.splice(0, notes.list.length);
  settings.notesShowAll = false;
	const wrapper = mount(NotesPanel, {
		attachTo,
	});
  return { wrapper, settings };
}

beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
});

describe("NotesPanel", () => {
  it("shows the title Clipboard, in normal letters and in semibold, like the title of the Past chats sidebar section", async () => {
    const { wrapper } = await mountNotesPanel();
    const title = wrapper.get("header.notes-title span");
    expect(title.text()).toBe("Clipboard");
    expect(title.classes()).toContain("fw-semibold");
    expect(wrapper.find(".eyebrow").exists()).toBe(false);
  });

	it('shows Pinned Text above Chat Images when both lists are empty', async () => {
		const { wrapper } = await mountNotesPanel();
		expect(wrapper.findAll('.section-toggle').map((header) => header.text())).toEqual(['Pinned Text', 'Chat Images']);
		expect(wrapper.find('[data-group="pinned-text"] .results .empty').exists()).toBe(true);
		expect(wrapper.find('[data-group="chat-images"] .results .chat-images').exists()).toBe(true);
		expect(wrapper.find('.resize-separator').exists()).toBe(true);
	});

	it('folds each list independently and keeps both headings reachable', async () => {
		const { wrapper } = await mountNotesPanel();
		const [pinnedText, chatImages] = wrapper.findAll('.section-toggle');
		await pinnedText.trigger('click');
		expect(wrapper.find('[data-group="pinned-text"] .results').exists()).toBe(false);
		expect(wrapper.find('[data-group="chat-images"] .results').exists()).toBe(true);
		expect(wrapper.find('.resize-separator').exists()).toBe(false);
		await chatImages.trigger('click');
		expect(wrapper.findAll('.results')).toHaveLength(0);
		expect(wrapper.findAll('.section-toggle').map((header) => header.text())).toEqual(['Pinned Text', 'Chat Images']);
		await pinnedText.trigger('click');
		await chatImages.trigger('click');
		expect(wrapper.findAll('.results')).toHaveLength(2);
		expect(wrapper.find('.resize-separator').exists()).toBe(true);
	});

  it("gives the title the same word as the tooltip of its icon in the sidebar icon bar", async () => {
    const { wrapper } = await mountNotesPanel();
    const { t } = await import("../i18n/index");
    expect(wrapper.get("header.notes-title span").text()).toBe(t("rightPanel.sidebarSection.notes"));
  });

	it('toggles All workspaces from the only choice in the Pinned Text menu', async () => {
		const { wrapper, settings } = await mountNotesPanel(document.body);
		try {
			const pinnedText = wrapper.get('[data-group="pinned-text"]');
			const button = pinnedText.get<HTMLButtonElement>('header button[aria-haspopup="menu"]');
			const body = new DOMWrapper(document.body);
			expect(button.attributes('aria-label')).toBe('More options');
			expect(pinnedText.text()).not.toContain('All workspaces');
			await button.trigger('click');
			const menu = body.get('[role="menu"]');
			const items = menu.findAll('button');
			expect(items.map((item) => item.text())).toEqual(['All workspaces']);
			const option = menu.get('[role="menuitemcheckbox"]');
			expect(option.attributes('aria-checked')).toBe('false');
			expect(document.activeElement).toBe(option.element);
			await option.trigger('click');
			expect(settings.notesShowAll).toBe(true);
			expect(pinnedText.get('.section-toggle').attributes('aria-expanded')).toBe('true');
			expect(document.activeElement).toBe(button.element);
			await button.trigger('click');
			expect(body.get('[role="menuitemcheckbox"]').attributes('aria-checked')).toBe('true');
			await body.get('[role="menuitemcheckbox"]').trigger('click');
			expect(settings.notesShowAll).toBe(false);
		} finally {
			wrapper.unmount();
		}
	});

  it("shows the title above the message when there is no note", async () => {
    const { wrapper } = await mountNotesPanel();
    expect(wrapper.element.children[0]).toBe(wrapper.get("header.notes-title").element);
    expect(wrapper.find(".empty").exists()).toBe(true);
  });
});
