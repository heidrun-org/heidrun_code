// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DOMWrapper, enableAutoUnmount, flushPromises, mount } from "@vue/test-utils";

const invokeMock = vi.hoisted(() => vi.fn(async (_command: string, _args: Record<string, string>): Promise<unknown> => null));
const openFileViewMock = vi.hoisted(() => vi.fn(async (_workspaceId: string, _path: string) => true));
/** Receives the identifier of the watch that reported a change. */
type FileChangedHandler = (event: {
	/** The backend event data. */
	payload: {
		/** The identifier of the watch that reported the change. */
		watchId: string;
	};
}) => void;

const { listenMock, unlistenMock } = vi.hoisted(() => {
	const unlistenMock = vi.fn();
	const listenMock = vi.fn<(event: string, handler: FileChangedHandler) => Promise<() => void>>()
		.mockResolvedValue(unlistenMock);
	return {
		listenMock,
		unlistenMock,
	};
});
const refreshGitMock = vi.hoisted(() => vi.fn(async (_workspaceId?: string) => {}));

vi.mock("@tauri-apps/api/core", () => ({ invoke: invokeMock }));
vi.mock('@tauri-apps/api/event', () => ({
	listen: listenMock,
}));
vi.mock("@tauri-apps/plugin-opener", () => ({ openUrl: vi.fn(async () => {}), revealItemInDir: vi.fn(async () => {}) }));
vi.mock("@tauri-apps/plugin-clipboard-manager", () => ({ writeText: vi.fn(async () => {}) }));
vi.mock("../stores/theme", async () => {
  const { ref } = await import("vue");
  return { codeThemeClass: ref("github-dark") };
});
vi.mock('../stores/file_view_panes', () => ({
	FileViewPanes: {
		openInWorkspace: openFileViewMock,
	},
}));
vi.mock("../stores/git", async (importOriginal) => {
  const original = await importOriginal<typeof import("../stores/git")>();
  return { ...original, refreshGit: refreshGitMock };
});

import DiffPane from "./DiffPane.vue";
import { git, type GitStatus } from "../stores/git";
import { settings } from "../stores/settings";

enableAutoUnmount(afterEach);

const LABEL = "Heidrun diff: /work/project/src/main.ts";
const COMMIT = '0101010101010101010101010101010101010101';
const DIFF = [
  "diff --git a/src/main.ts b/src/main.ts",
  "--- a/src/main.ts",
  "+++ b/src/main.ts",
  "@@ -1,2 +1,2 @@",
  " const a = 1;",
  "-const b = 2;",
  "+const b = 3;",
  "",
].join("\n");

/** The element of the header of the pane that holds the controls: the test plays the role of the pane header. */
let host: HTMLElement;

function makeStatus(files: GitStatus["files"]): GitStatus {
  return {
    root: "/work/project",
    branch: "dev_jerome",
    upstream: null,
    ahead: 0,
    behind: 0,
    changed: files.length,
    untracked: 0,
    files,
    last_sha: null,
    last_subject: null,
    last_time: null,
    remote: null,
  };
}

function mountDiffPane(label = LABEL) {
  return mount(DiffPane, {
    props: {
      pane: { pane_id: "w1:p2", terminal_id: "t2", workspace_id: "w1", tab_id: "w1:t1", focused: false, agent_status: "unknown", revision: 1, label, cwd: "/work/project" },
      controlsHost: host,
    },
  });
}

function controls() {
  return new DOMWrapper(host);
}

/** The value of one row of the open information card: the text after its label. */
function value(field: string) {
  return controls().get(`[data-field="${field}"]`).findAll(":scope > span")[1]!.text().replace(/\s+/g, " ");
}

/** Opens the menu with three dots, and gives the entry of the action, or null when the menu has no such entry. */
async function menuEntry(action: string): Promise<HTMLButtonElement | null> {
  await controls().get("button[aria-haspopup='menu']").trigger("click");
  await flushPromises();
  return document.body.querySelector<HTMLButtonElement>(`[role='menu'] [data-action='${action}']`);
}

beforeEach(() => {
  localStorage.clear();
  host = document.createElement("div");
  document.body.appendChild(host);
  invokeMock.mockReset();
  invokeMock.mockImplementation(async (command: string) => (command === "git_diff" ? DIFF : null));
  openFileViewMock.mockClear();
  refreshGitMock.mockClear();
  unlistenMock.mockClear();
  listenMock.mockReset();
  listenMock.mockResolvedValue(unlistenMock);
  git.status = { w1: makeStatus([{ path: "src/main.ts", status: ".M" }]) };
  settings.diffMode = "unified";
	settings.diffMarkdownDisplay = 'raw';
  settings.codeWrap = false;
});

afterEach(() => {
  host.remove();
});

it.each(['src/main.ts', 'README.md'])('shows committed changes for %s without reading the working file', async (path) => {
	git.status.w1 = makeStatus([]);
	invokeMock.mockImplementation(async (command) => command === 'gitLogFileDiff' ? DIFF : null);
	const wrapper = mountDiffPane(`Heidrun commit diff: ${COMMIT} /work/project/${path}`);
	await flushPromises();

	expect(invokeMock).toHaveBeenCalledWith('gitLogFileDiff', {
		root: '/work/project',
		commit: COMMIT,
		path,
	});
	expect(invokeMock.mock.calls.map(([command]) => command)).toEqual(['gitLogFileDiff']);
	expect(wrapper.text()).toContain('const b = 3;');
	expect(controls().find('input[value="preview"]').exists()).toBe(false);
});

describe("DiffPane (issue #885)", () => {
  it("reads the diff of the file of the label, with the path inside the Git repository of the workspace", async () => {
    const wrapper = mountDiffPane();
    await flushPromises();
    expect(invokeMock).toHaveBeenCalledWith("git_diff", { root: "/work/project", path: "src/main.ts" });
    expect(wrapper.findAll("tr.add")).toHaveLength(1);
    expect(controls().find('input[value="preview"]').exists()).toBe(false);
    expect(wrapper.findAll("tr.del")).toHaveLength(1);
    expect(wrapper.get("td.hunk").text()).toBe("@@ -1,2 +1,2 @@");
  });

	it('renders the full Markdown document and highlights only the inserted words inside existing formatting', async () => {
		const before = '# Guide\n\nRead the [shared guide](guide.md).\n\n- Keep this item.\n';
		const after = before.replace('shared guide', 'shared production guide');
		invokeMock.mockImplementation(async (command, args) => {
			if (command === 'git_diff') {
				return '@@ -3 +3 @@\n-Read the [shared guide](guide.md).\n+Read the [shared production guide](guide.md).\n';
			}
			if (command === 'git_file') {
				return args.rev === 'HEAD' ? before : after;
			}
			return null;
		});
		const wrapper = mountDiffPane('Heidrun diff: /work/project/README.md');
		await flushPromises();

		expect(invokeMock.mock.calls.some(([command]) => command === 'git_file')).toBe(false);
		await controls().get('input[value="preview"]').setValue();
		await flushPromises();

		expect(wrapper.get('.markdown-preview.full h1').text()).toBe('Guide');
		expect(wrapper.get('.markdown-preview li').text()).toBe('Keep this item.');
		expect(wrapper.findAll('.diff-block-added')).toHaveLength(1);
		expect(wrapper.findAll('.diff-block-removed')).toHaveLength(0);
		expect(wrapper.get('p.diff-block-added a').attributes('href')).toBe('guide.md');
		expect(wrapper.get('a .diff-text-added').text()).toBe('production');
		expect(settings.diffMode).toBe('unified');

		const preview = controls().get<HTMLInputElement>('input[value="preview"]');
		const split = controls().get<HTMLInputElement>('input[value="split"]');
		expect(preview.attributes('name')).not.toBe(split.attributes('name'));

		await split.setValue();
		expect(settings.diffMode).toBe('split');
		expect(preview.element.checked).toBe(true);
		const cells = wrapper.findAll('.markdown-preview-split.full .markdown-preview-cell');
		expect(cells).toHaveLength(6);
		expect(cells[0].get('h1').text()).toBe('Guide');
		expect(cells[1].get('h1').text()).toBe('Guide');
		expect(cells[2].get('p a').text()).toBe('shared guide');
		expect(cells[3].get('p.diff-block-added a .diff-text-added').text()).toBe('production');

		await controls().get('input[value="raw"]').setValue();
		expect(settings.diffMarkdownDisplay).toBe('raw');
		expect(wrapper.find('.markdown-preview').exists()).toBe(false);
		expect(split.element.checked).toBe(true);
		expect(wrapper.findAll('.split2 .side')).toHaveLength(2);
		await controls().get('input[value="unified"]').setValue();
		expect(wrapper.find('tr.add').exists()).toBe(true);
		expect(controls().get<HTMLInputElement>('input[value="raw"]').element.checked).toBe(true);

		await controls().get('input[value="preview"]').setValue();
		wrapper.unmount();
		const otherFile = mountDiffPane('Heidrun diff: /work/project/CONTRIBUTING.md');
		await flushPromises();

		expect(controls().get<HTMLInputElement>('input[value="preview"]').element.checked).toBe(true);
		expect(otherFile.get('.markdown-preview h1').text()).toBe('Guide');
	});

	it('shows replaced words and highlights only the changed item of a rendered list', async () => {
		const before = '- Keep this item.\n- Run the old command.\n- Keep this item too.\n';
		const after = before.replace('old', 'new');
		invokeMock.mockImplementation(async (command, args) => {
			if (command === 'git_diff') {
				return '@@ -2 +2 @@\n-- Run the old command.\n+- Run the new command.\n';
			}
			if (command === 'git_file') {
				return args.rev === 'HEAD' ? before : after;
			}
			return null;
		});
		const wrapper = mountDiffPane('Heidrun diff: /work/project/README.md');
		await flushPromises();
		await controls().get('input[value="preview"]').setValue();
		await flushPromises();

		expect(wrapper.get('ul > li.diff-block-added .diff-text-added').text()).toBe('new');
		expect(wrapper.get('ul > li.diff-block-removed .diff-text-removed').text()).toBe('old');
		expect(wrapper.findAll('ul.diff-block-added, ul.diff-block-removed')).toHaveLength(0);
	});

	it.each([
		['added', '--- /dev/null\n+++ b/README.md', '@@ -0,0 +1 @@\n+# Guide', null],
		['removed', '--- a/README.md\n+++ /dev/null', '@@ -1 +0,0 @@\n-# Guide', 'HEAD'],
	] as const)('reads only the available version of an entirely %s Markdown file', async (side, header, hunk, rev) => {
		invokeMock.mockImplementation(async (command) => {
			if (command === 'git_diff') {
				return [header, hunk, ''].join('\n');
			}
			if (command === 'git_file') {
				return '# Guide\n';
			}
			return null;
		});
		const wrapper = mountDiffPane('Heidrun diff: /work/project/README.md');
		await flushPromises();
		await controls().get('input[value="preview"]').setValue();
		await flushPromises();

		const reads = invokeMock.mock.calls.filter(([command]) => command === 'git_file');
		expect(reads).toEqual([['git_file', {
			root: '/work/project',
			path: 'README.md',
			rev,
		}]]);
		expect(wrapper.get(`h1.diff-block-${side}`).text()).toBe('Guide');
	});

	it.each([
		['unified', false],
		['unified', true],
		['split', false],
		['split', true],
	] as const)('highlights separate path edits in %s view with wrapping %s', async (mode, isWrap) => {
		const oldLine = 'See [mobile & settings](../agents_rules/user_interface/heidrun_code_mobile/screens.md).';
		const newLine = 'See [mobile & settings](../symbio_spec/user_interface/heidrun_code_mobile.md).';
		invokeMock.mockImplementation(async (command) => command === 'git_diff'
			? ['@@ -1,1 +1,2 @@', `-${oldLine}`, `+${newLine}`, '+Entirely new line'].join('\n')
			: null);
		settings.diffMode = mode;
		settings.codeWrap = isWrap;

		const wrapper = mountDiffPane('Heidrun diff: /work/project/docs/mobile.md');
		await flushPromises();

		const source = wrapper.findAll('td.src').filter((cell) => cell.find('.hljs-link').exists());
		expect(source.map((cell) => cell.element.textContent)).toEqual([oldLine, newLine]);
		expect(source[0].findAll('.hljs-link .diff-text-removed').map((part) => part.text()))
			.toEqual(['agents_rules', '/screens']);
		expect(source[1].findAll('.hljs-link .diff-text-added').map((part) => part.text()))
			.toEqual(['symbio_spec']);
		const newLineCell = wrapper.findAll('td.src').find((cell) => cell.text() === 'Entirely new line');
		expect(newLineCell?.find('.diff-text-added').exists()).toBe(false);
	});

  it("puts Diff and Side by side, Wrap lines, and the menu with three dots in the header, and nothing in the body", async () => {
    const wrapper = mountDiffPane();
    await flushPromises();
    expect(controls().findAll(".btn-group label").map((label) => label.text())).toEqual(["Diff", "Side by side"]);
    expect(controls().find(".switch").exists()).toBe(true);
    expect(controls().findAll("button").map((button) => button.attributes("aria-label"))).toEqual(["More actions"]);
    expect(wrapper.find("button").exists()).toBe(false);
  });

  it("lists Refresh, Open the file, Copy path, Show in Finder, and Open in VS Code in the menu, and no Search", async () => {
    mountDiffPane();
    await flushPromises();
    await menuEntry("refresh");
    const actions = Array.from(document.body.querySelectorAll("[role='menu'] [role='menuitem']")).map((entry) => entry.getAttribute("data-action"));
    expect(actions).toEqual(["refresh", "open-file", "copy-path", "show-in-finder", "open-in-visual-studio-code"]);
  });

  it("opens a card with the file, the staged status, the numbers of lines, and the last commit after a click on the circled question mark", async () => {
    git.status = {
      w1: {
        ...makeStatus([{ path: "src/main.ts", status: "MM" }]),
        last_sha: "f853124abcdef",
        last_subject: "Merge pull request #294",
        last_time: Date.now() / 1000 - 120,
      },
    };
    mountDiffPane();
    await flushPromises();
    expect(controls().element.firstElementChild?.classList.contains("information-card-part")).toBe(true);
    expect(controls().find(".popover").exists()).toBe(false);
    await controls().get(".information-card-part").trigger("click");
    await flushPromises();
    const field = (name: string) => value(name);
    expect(field("file")).toBe("src/main.ts");
    expect(field("staged")).toBe("Modified");
    expect(field("not-staged")).toBe("Modified");
    expect(field("added")).toBe("+1");
    expect(field("removed")).toBe("−1");
    expect(field("last-commit")).toBe("f853124 Merge pull request #294");
    expect(field("last-commit-date")).toBe("2 min ago");
  });

  it("says No for a group that does not hold the file, and shows an untracked file as Untracked", async () => {
    git.status = { w1: makeStatus([{ path: "src/main.ts", status: "??" }]) };
    mountDiffPane();
    await flushPromises();
    await controls().get(".information-card-part").trigger("click");
    await flushPromises();
    expect(value("staged")).toBe("No");
    expect(value("not-staged")).toBe("Untracked");
    expect(value("last-commit")).toBe("No commit yet");
    expect(controls().find('[data-field="last-commit-date"]').exists()).toBe(false);
  });

  it("shows the diff side by side after a click on Side by side, and saves the choice in the setting diffMode", async () => {
    const wrapper = mountDiffPane();
    await flushPromises();
    await controls().get('input[value="split"]').setValue(true);
    expect(settings.diffMode).toBe("split");
    expect(wrapper.findAll(".side")).toHaveLength(2);
  });

  it("reads the diff and the Git status again after a click on Refresh", async () => {
    mountDiffPane();
    await flushPromises();
    (await menuEntry("refresh"))!.click();
    await flushPromises();
    expect(invokeMock.mock.calls.filter(([command]) => command === "git_diff")).toHaveLength(2);
    expect(refreshGitMock).toHaveBeenCalledWith("w1");
  });

	it('refreshes the same comparison after an external edit and undo', async () => {
		const wrapper = mountDiffPane();
		await flushPromises();

		const watch = invokeMock.mock.calls.find(([command]) => command === 'file_watch_start');
		expect(watch?.[1]).toMatchObject({
			root: '/work/project',
			path: 'src/main.ts',
		});
		const watchId = watch![1].watchId;
		const onFileChanged = listenMock.mock.calls.find(([event]) => event === 'file-changed')![1];
		const savedDiff = DIFF.replace('const b = 3;', 'const b = 4;');
		invokeMock.mockImplementation(async (command) => command === 'git_diff' ? savedDiff : null);

		vi.useFakeTimers({
			toFake: ['setTimeout', 'clearTimeout'],
		});
		try {
			onFileChanged({
				payload: {
					watchId: 'another-pane',
				},
			});
			await vi.advanceTimersByTimeAsync(150);
			expect(wrapper.get('tr.add').text()).toContain('const b = 3;');

			const event = {
				payload: {
					watchId,
				},
			};
			onFileChanged(event);
			onFileChanged(event);
			await vi.advanceTimersByTimeAsync(150);
			expect(wrapper.get('tr.add').text()).toContain('const b = 4;');
			expect(wrapper.get('tr.del').text()).toContain('const b = 2;');

			invokeMock.mockImplementation(async (command) => command === 'git_diff' ? DIFF : null);
			onFileChanged(event);
			await vi.advanceTimersByTimeAsync(150);
			expect(wrapper.get('tr.add').text()).toContain('const b = 3;');
		} finally {
			vi.useRealTimers();
		}
		const comparisons = invokeMock.mock.calls.filter(([command]) => command === 'git_diff');
		expect(comparisons).toHaveLength(3);
		for (const [, args] of comparisons) {
			expect(args).toEqual({
				root: '/work/project',
				path: 'src/main.ts',
			});
		}

		wrapper.unmount();
		await flushPromises();
		expect(unlistenMock).toHaveBeenCalledOnce();
		expect(invokeMock).toHaveBeenCalledWith('file_watch_stop', {
			watchId,
		});
	});

  it("opens the file in a new tab in the diff workspace after a click on Open the file", async () => {
    mountDiffPane();
    await flushPromises();
    (await menuEntry("open-file"))!.click();
    await flushPromises();
    expect(openFileViewMock).toHaveBeenCalledWith("w1", "/work/project/src/main.ts");
  });

  it("has no entry Open the file for a deleted file", async () => {
    git.status = { w1: makeStatus([{ path: "src/main.ts", status: "D." }]) };
    mountDiffPane();
    await flushPromises();
    expect(await menuEntry("open-file")).toBeNull();
    expect(document.body.querySelector("[role='menu'] [data-action='refresh']")).not.toBeNull();
  });

  it("says that there is no change when the diff is empty", async () => {
    invokeMock.mockImplementation(async () => "");
    const wrapper = mountDiffPane();
    await flushPromises();
    expect(wrapper.get(".empty").text()).toContain("No text change compared to the last commit");
  });

  it("waits for the Git status of the workspace before it reads the diff", async () => {
    git.status = {};
    const wrapper = mountDiffPane();
    await flushPromises();
    expect(invokeMock).not.toHaveBeenCalled();
    expect(wrapper.get(".empty").text()).toBe("Loading…");
    git.status.w1 = makeStatus([{ path: "src/main.ts", status: ".M" }]);
    await flushPromises();
    expect(invokeMock).toHaveBeenCalledWith("git_diff", { root: "/work/project", path: "src/main.ts" });
  });

  it("shows an error when the workspace is not a Git repository", async () => {
    git.status = { w1: null };
    const wrapper = mountDiffPane();
    await flushPromises();
    expect(wrapper.get(".err").text()).toContain("not a Git repository");
    expect(invokeMock).not.toHaveBeenCalled();
  });

  it("shows an error when the file is outside the Git repository of the workspace", async () => {
    const outside = mountDiffPane("Heidrun diff: /elsewhere/notes.md");
    await flushPromises();
    expect(outside.get(".err").text()).toContain("/elsewhere/notes.md");
    expect(invokeMock).not.toHaveBeenCalled();
  });
});
