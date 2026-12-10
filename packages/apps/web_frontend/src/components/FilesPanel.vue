<script setup lang="ts">
// The File explorer sidebar section shows the tree rooted at the selected workspace folder. A click on a folder folds
// or unfolds it. A click on a file opens a file view pane. The only changes the section makes are a new empty file and a
// new empty folder. It has no button to rename, move,
// delete, or edit a file. A right click on the row of a file or of a folder opens a context menu that copies the
// absolute path or the relative path to the clipboard, starts a chat about the file, or opens a folder as a workspace.
// The option "Ignored files" of the menu shows the files and the folders that Git ignores, in the muted color.
// A folder that Git ignores unfolds one level at a time.
// - issue #349
// - issue #383
// - issue #430
// - issue #443
// - issue #854
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { invoke } from "@tauri-apps/api/core";
import { openUrl, revealItemInDir } from "@tauri-apps/plugin-opener";
import { FileGitLinks, type FileGitLinksResult } from "../lib/file_git_links";
import CollapsibleSectionLayout from './CollapsibleSectionLayout.vue';
import Icon from "./Icon.vue";
import SourceControlMenu from "./SourceControlMenu.vue";
import VoiceRecordingIcon from './VoiceRecordingIcon.vue';
import { currentGit } from "../stores/git";
import { WorkspaceFolders } from '../stores/workspace_folders';
import {
  buildTree,
  files,
  filesPanelIgnoredChildren,
  filesPanelNewFolders,
  filesPanelSelections,
  isInFolderReadFromDisk,
  isInIgnoredFolder,
  loadExpandedIgnoredFolders,
  loadFiles,
  loadIgnoredFolder,
  visibleRows,
  type TreeRow,
} from "../stores/files";
import { DiffPaneLabel } from '../lib/diff_pane_label';
import { FileViewLabel } from '../lib/file_view_label';
import { pathInsideRoot } from '../lib/path_inside_root';
import { tabIconName } from "../lib/tab_icon";
import { VoiceInput } from '../lib/voice_input';
import { askConfirm } from "../stores/confirm";
import { FileViewPanes } from "../stores/file_view_panes";
import {
  closeTab, openFolderAsWorkspace, selectedPane, selectTab, state, tabLabel, tabs, toast, workspacePanes,
} from '../stores/session';
import { settings } from "../stores/settings";
import { chatAboutFile } from "../stores/chat_open";
import { fileIconName } from "../lib/chat_files";
import { copy } from "../lib/clipboard";
import { t } from "../i18n/index";

const tabExplorerExpanded = ref(true);
const fileTreeExpanded = ref(true);
const fileTreeElement = ref<HTMLElement | null>(null);
const loadedTreeFolder = ref<string | null>(null);
const isClosingTabs = ref(false);
function iconForTab(tabId: string): string {
  return tabIconName(workspacePanes.value.filter((pane) => pane.tab_id === tabId), state.selectedPaneId);
}

async function closeExplorerTabs(tabId?: string) {
  if (isClosingTabs.value) {
    return;
  }
  const tabToKeep = tabs.value.find((tab) => tab.tab_id === state.selectedTabId) ?? tabs.value[0];
  const tabIds = tabId === undefined
    ? tabs.value.filter((tab) => tab.tab_id !== tabToKeep?.tab_id).map((tab) => tab.tab_id)
    : [tabId];
  isClosingTabs.value = true;
  try {
    if (settings.confirmTabClose && tabs.value.length > 1) {
      const question = tabId === undefined
        ? t("filesPanel.closeAllQuestion")
        : t("tabBar.close", { name: tabLabel(tabId) });
      const confirmLabel = tabId === undefined ? t("filesPanel.closeAllTabs") : t("tabBar.closeConfirm");
      if (await askConfirm(question, confirmLabel) === false) {
        return;
      }
    }
    for (const id of tabIds) {
      if (await closeTab(id) === undefined) {
        break;
      }
    }
  } finally {
    isClosingTabs.value = false;
  }
}

const workspaceFolder = computed(() => {
	const workspaceId = state.selectedWorkspaceId;
	return workspaceId === null ? null : WorkspaceFolders.get(workspaceId);
});

const tabExplorerSection = {
  group: 'tabs',
  title: 'filesPanel.tabExplorer',
} as const;
const fileExplorerSection = {
  group: 'files',
  title: 'filesPanel.title',
} as const;
const sections = computed(() => workspaceFolder.value === null
  ? [tabExplorerSection]
  : [tabExplorerSection, fileExplorerSection]);

function clearSelectionInEmptyArea(group: string | null) {
  if (group !== tabExplorerSection.group) {
    clearSelection();
  }
}

/** The selected row of the selected workspace, or null. Each workspace has its own selected row. */
const selection = computed(() => (state.selectedWorkspaceId === null ? null : filesPanelSelections[state.selectedWorkspaceId] ?? null));

/** Selects a row of the selected workspace, or selects nothing when the path is null. */
function select(path: string | null, isFolder: boolean) {
  const workspaceId = state.selectedWorkspaceId;
  if (workspaceId === null) {
    return;
  }
  if (path === null) {
    delete filesPanelSelections[workspaceId];
    return;
  }
  filesPanelSelections[workspaceId] = { path, isFolder };
}

const tree = computed(() => buildTree(
  files.list,
  [...(filesPanelNewFolders[files.root] ?? []), ...files.submodules],
  files.ignored,
  files.linkedFolders,
));
const rows = computed(() => visibleRows(tree.value, files.expanded, files.status, filesPanelIgnoredChildren));

/** The width in pixels that each level of a folder adds at the left of a row, for each choice of the menu. */
const INDENT_WIDTHS = { small: 12, medium: 20, large: 28 } as const;

/** The height in pixels of a row, for each choice of the menu. */
const ROW_HEIGHTS = { compact: 24, comfortable: 30 } as const;

const indentWidth = computed(() => INDENT_WIDTHS[settings.filesPanelIndent]);
const rowHeight = computed(() => ROW_HEIGHTS[settings.filesPanelRowHeight]);

/** The mark that the menu puts before the choice that is on. */
function mark(isOn: boolean): string {
  return isOn ? "✓ " : "\u2003";
}

/**
 * The items of the menu of the three dots: the indentation, the row height, the indent guides, and the ignored files.
 * A separator line sits between two groups.
 */
const menuItems = computed(() => [
  { id: "indentTitle", label: t("filesPanel.menu.indent"), isDisabled: true },
  ...(["small", "medium", "large"] as const).map((choice) => ({
    id: `indent:${choice}`,
    label: mark(settings.filesPanelIndent === choice) + t(`filesPanel.menu.indent.${choice}`),
  })),
  { id: "rowHeightTitle", label: t("filesPanel.menu.rowHeight"), isDisabled: true, hasDividerBefore: true },
  ...(["compact", "comfortable"] as const).map((choice) => ({
    id: `rowHeight:${choice}`,
    label: mark(settings.filesPanelRowHeight === choice) + t(`filesPanel.menu.rowHeight.${choice}`),
  })),
  { id: "guidesTitle", label: t("filesPanel.menu.guides"), isDisabled: true, hasDividerBefore: true },
  { id: "guides:on", label: mark(settings.filesPanelIndentGuides) + t("filesPanel.menu.guides.on") },
  { id: "guides:off", label: mark(settings.filesPanelIndentGuides === false) + t("filesPanel.menu.guides.off") },
  { id: "ignoredTitle", label: t("filesPanel.menu.ignored"), isDisabled: true, hasDividerBefore: true },
  { id: "ignored:on", label: mark(settings.filesShowIgnored) + t("filesPanel.menu.ignored.on") },
  { id: "ignored:off", label: mark(settings.filesShowIgnored === false) + t("filesPanel.menu.ignored.off") },
]);

function chooseMenuItem(id: string) {
  const [name, choice] = id.split(":");
  if (name === "indent") {
    settings.filesPanelIndent = choice as typeof settings.filesPanelIndent;
  } else if (name === "rowHeight") {
    settings.filesPanelRowHeight = choice as typeof settings.filesPanelRowHeight;
  } else if (name === "guides") {
    settings.filesPanelIndentGuides = choice === "on";
  } else if (name === "ignored") {
    settings.filesShowIgnored = choice === "on";
  }
}

/**
 * Reads the tree again, then forgets the new empty folders that do not exist any more on the disk, for example after the
 * developer removed them in the Finder or in a terminal.
 */
async function loadTree(root: string) {
  if ((await loadFiles(root)) === false || workspaceFolder.value !== root) {
    return false;
  }
  await loadExpandedIgnoredFolders();
  const remembered = filesPanelNewFolders[root] ?? [];
  if (remembered.length > 0) {
    try {
      filesPanelNewFolders[root] = await invoke<string[]>('dirs_existing', {
        root,
        paths: remembered,
      });
    } catch {
      // The folders stay in the list when the backend cannot answer: the next reading tries again.
    }
  }
  if (workspaceFolder.value !== root) {
    return false;
  }
  loadedTreeFolder.value = root;
  return true;
}

/** Unfolds the folders above the selected row, so that the selected row shows after the tree is read again. */
function revealSelection() {
  const path = selection.value?.path ?? null;
  if (path === null || path.includes("/") === false) {
    return;
  }
  files.expanded = new Set([...files.expanded, ...parentFolders(path)]);
}

/**
 * Lists the ancestors of a row from the outermost folder to the innermost.
 * @param path The path relative to the workspace folder.
 * @returns The parent folders in the order they appear in the tree.
 */
function parentFolders(path: string): string[] {
	const parts = path.split('/');
	return parts.slice(0, -1).map((_, index) => parts.slice(0, index + 1).join('/'));
}

// Workspace selection sets the root. Git status changes refresh badges within that root.
watch(
	[workspaceFolder, () => state.selectedWorkspaceId, () => currentGit.value?.changed, () => currentGit.value?.untracked],
	([folder, workspaceId], previous) => {
		const isAnotherWorkspace = folder !== previous[0] || workspaceId !== previous[1];
		if (isAnotherWorkspace && previous.length > 0) {
			closeFileMenu();
			cancelNaming();
		}
		if (folder === null) {
			return;
		}
		void loadTree(folder).then((isLoaded) => {
			if (isLoaded && isAnotherWorkspace && state.selectedWorkspaceId === workspaceId) {
				revealSelection();
				void loadExpandedIgnoredFolders();
			}
		});
	},
	{ immediate: true },
);

/** The active file's path relative to the selected workspace folder, or null when the pane shows no such file. */
const activeFilePath = computed(() => {
	const pane = selectedPane.value;
	const folder = workspaceFolder.value;
	if (folder === null || pane === null || pane.workspace_id !== state.selectedWorkspaceId
		|| pane.tab_id !== state.selectedTabId) {
		return null;
	}
	const path = FileViewLabel.parse(pane.label) ?? DiffPaneLabel.parse(pane.label);
	return path === null ? null : pathInsideRoot(folder, path);
});

/** Centers the selected file in the visible File explorer list as far as the scroll limits allow. */
function scrollToSelectedFile() {
	fileTreeElement.value?.querySelector('.row.selected')?.scrollIntoView({
		block: 'center',
		inline: 'nearest',
	});
}

const isTreeReady = computed(() =>
	loadedTreeFolder.value === workspaceFolder.value && files.root === workspaceFolder.value,
);
watch(
	[() => state.selectedPaneId, activeFilePath, isTreeReady],
	async ([, path, isReady], _, onCleanup) => {
		if (path === null || isReady === false || (files.list.includes(path) === false
			&& isInFolderReadFromDisk(path) === false)) {
			return;
		}
		const reveal = new AbortController();
		onCleanup(() => reveal.abort());
		const previousSelection = selection.value;
		const parents = parentFolders(path);
		for (const folder of parents) {
			if (isInFolderReadFromDisk(folder)) {
				const isLoaded = await loadIgnoredFolder(folder);
				if (isLoaded === false || reveal.signal.aborted || selection.value !== previousSelection) {
					return;
				}
			}
		}

		const expanded = new Set([...files.expanded, ...parents]);
		const fileRows = visibleRows(tree.value, expanded, files.status, filesPanelIgnoredChildren);
		if (fileRows.some((row) => row.dir === false && row.path === path) === false) {
			return;
		}
		files.expanded = expanded;
		select(path, false);
		await nextTick();
		if (reveal.signal.aborted === false && selection.value?.path === path && selection.value.isFolder === false) {
			scrollToSelectedFile();
		}
	},
	{ immediate: true },
);

watch(fileTreeExpanded, (isExpanded) => {
	if (isExpanded && selection.value?.isFolder === false && selection.value.path === activeFilePath.value) {
		scrollToSelectedFile();
	}
}, { flush: 'post' });

// The tree is read again when the developer shows or hides the files that Git ignores. A selected row inside a folder
// that Git ignores disappears with the option, so the selection is cleared and a new file does not go into a hidden folder.
watch(
  () => settings.filesShowIgnored,
  (isShown) => {
    const path = selection.value?.path ?? null;
    if (isShown === false && path !== null && isInIgnoredFolder(path)) {
      select(null, false);
    }
    refresh();
  },
);

/** The folder that a new file or a new folder goes into: the selected folder, or the folder of the selected file. */
const targetFolder = computed(() => {
  const selected = selection.value?.path ?? null;
  if (selected === null) {
    return "";
  }
  if (selection.value?.isFolder === true) {
    return selected;
  }
  return selected.includes("/") ? selected.slice(0, selected.lastIndexOf("/")) : "";
});

/** The name that the developer is typing for a new file or a new folder, or null when no name is being typed. */
const naming = ref<{ kind: "file" | "dir"; value: string; folder: string } | null>(null);
let nameInput: HTMLInputElement | null = null;

/** One entry of the list under the header: a row of the tree, or the box where the developer types a new name. */
type ListEntry = { type: "row"; row: TreeRow } | { type: "naming"; depth: number };

/** The rows, with the name box as the first child of the folder that receives the new file or the new folder. */
const entries = computed((): ListEntry[] => {
  const list: ListEntry[] = rows.value.map((row) => ({ type: "row", row }));
  const current = naming.value;
  if (current === null) {
    return list;
  }
  const depth = current.folder === "" ? 0 : current.folder.split("/").length;
  const folderIndex = rows.value.findIndex((row) => row.dir && row.path === current.folder);
  list.splice(current.folder === "" ? 0 : folderIndex + 1, 0, { type: "naming", depth });
  return list;
});

function setNameInput(element: unknown) {
  nameInput = element as HTMLInputElement | null;
}

function startNaming(kind: "file" | "dir") {
  const folder = targetFolder.value;
  const folders = new Set(files.expanded);
  const parts = folder === "" ? [] : folder.split("/");
  for (let index = 1; index <= parts.length; index++) {
    folders.add(parts.slice(0, index).join("/"));
  }
  files.expanded = folders;
  fileTreeExpanded.value = true;
  naming.value = { kind, value: "", folder };
  void nextTick(() => nameInput?.focus());
}

function cancelNaming() {
  naming.value = null;
}

async function submitNaming() {
  const current = naming.value;
  const workspaceId = state.selectedWorkspaceId;
  const root = files.root;
  if (current === null || workspaceId === null || workspaceFolder.value !== root) {
    return;
  }
  const name = current.value.trim();
  if (name === "") {
    naming.value = null;
    return;
  }
  if (name.includes("/")) {
    toast(t("filesPanel.nameHasSlash"), "error");
    void nextTick(() => nameInput?.focus());
    return;
  }
  const path = current.folder === "" ? name : `${current.folder}/${name}`;
  try {
    await invoke("file_create", { root, path, dir: current.kind === "dir" });
  } catch (error) {
    toast(String(error), "error");
    void nextTick(() => nameInput?.focus());
    return;
  }
  if (state.selectedWorkspaceId !== workspaceId || workspaceFolder.value !== root) {
    return;
  }
  naming.value = null;
  const folders = new Set(files.expanded);
  if (current.kind === "dir") {
    folders.add(path);
    // A new folder inside a folder that Git ignores, or inside a symbolic link to a folder, shows from the disk, so the
    // tree does not remember it.
    if (isInFolderReadFromDisk(path) === false) {
      filesPanelNewFolders[files.root] = [...(filesPanelNewFolders[files.root] ?? []), path];
    }
  }
  files.expanded = folders;
  select(path, current.kind === "dir");
  await loadTree(root);
  if (current.kind === "file" && state.selectedWorkspaceId === workspaceId) {
    void FileViewPanes.open(`${root}/${path}`);
  }
}

/** A click on the empty space of the section selects nothing: a new file or a new folder then goes to the root. */
function clearSelection() {
  select(null, false);
}

function collapseAll() {
  files.expanded = new Set();
}

function refresh() {
  const root = workspaceFolder.value;
  if (root !== null) {
    void loadTree(root);
  }
}

/**
 * Folds or unfolds a folder. A folder that Git ignores, and a symbolic link to a folder, unfold after the program reads
 * their first level from the disk.
 * @param row - The row of the folder.
 */
async function toggleFolder(row: TreeRow) {
  if (files.expanded.has(row.path)) {
    const folded = new Set(files.expanded);
    folded.delete(row.path);
    files.expanded = folded;
    return;
  }
  if (row.ignored && (await loadIgnoredFolder(row.path)) === false) {
    toast(t("filesPanel.cannotReadFolder"), "error");
    return;
  }
  const unfolded = new Set(files.expanded);
  unfolded.add(row.path);
  files.expanded = unfolded;
}

function chooseRow(row: TreeRow) {
  select(row.path, row.dir);
  if (row.dir) {
    toggleFolder(row);
    return;
  }
  const workspaceId = state.selectedWorkspaceId;
  if (workspaceId !== null) {
    void FileViewPanes.openInWorkspace(workspaceId, `${files.root}/${row.path}`);
  }
}

/** A file or folder row's context menu. */
type FileMenu = {
	/** The repository root when the menu opened. */
	root: string;
	/** The row's path relative to the root. */
	path: string;
	/** The displayed name of the row. */
	name: string;
	/** Whether the row represents a folder. */
	isFolder: boolean;
	/** The menu's vertical position in pixels. */
	top: number;
	/** The menu's horizontal position in pixels. */
	left: number;
};

/** The context menu, or null when closed. */
const fileMenu = ref<FileMenu | null>(null);
let fileMenuRequest = 0;
const fileGitLinks = ref<FileGitLinksResult | null>(null);
const fileMenuElement = ref<HTMLElement>();

/** The space in pixels that the context menu keeps between itself and the edge of the window. */
const FILE_MENU_MARGIN = 8;

/** Opens the context menu at the pointer for the row of a file or of a folder, and hides the default context menu. */
function openFileMenu(event: MouseEvent, row: TreeRow) {
  event.preventDefault();
  fileMenu.value = {
    root: files.root,
    path: row.path,
    name: row.name,
    isFolder: row.dir,
    top: event.clientY,
    left: event.clientX,
  };
  fileGitLinks.value = null;
  const request = ++fileMenuRequest;
  if (row.dir === false) {
    void FileGitLinks.load(files.root, row.path).then((links) => {
      if (request === fileMenuRequest && fileMenu.value !== null) {
        fileGitLinks.value = links;
        fitFileMenu();
      }
    }).catch(() => {});
  }
  document.addEventListener("mousedown", onDocumentMouseDown, true);
  document.addEventListener("keydown", onDocumentKeyDown, true);
  fitFileMenu();
}

/** Keeps the menu inside the window after its contents change. */
function fitFileMenu() {
  void nextTick(() => {
    const menuElement = fileMenuElement.value;
    const current = fileMenu.value;
    if (menuElement === undefined || current === null) {
      return;
    }
    // The context menu stays inside the window, whatever the place of the pointer.
    fileMenu.value = {
      ...current,
      top: Math.max(FILE_MENU_MARGIN, Math.min(current.top, window.innerHeight - menuElement.offsetHeight - FILE_MENU_MARGIN)),
      left: Math.max(FILE_MENU_MARGIN, Math.min(current.left, window.innerWidth - menuElement.offsetWidth - FILE_MENU_MARGIN)),
    };
  });
}

/** Opens the selected hosting address and closes the context menu. */
async function openGitLink(kind: "permalink" | "headlink") {
  const address = fileGitLinks.value?.[kind] ?? null;
  closeFileMenu();
  if (address === null) {
    return;
  }
  try {
    await openUrl(address);
  } catch (error) {
    toast(String(error), "error");
  }
}

/** Closes the context menu. */
function closeFileMenu() {
  fileMenuRequest += 1;
  fileMenu.value = null;
  document.removeEventListener("mousedown", onDocumentMouseDown, true);
  document.removeEventListener("keydown", onDocumentKeyDown, true);
}

/** Closes the context menu on a click outside the context menu. */
function onDocumentMouseDown(event: MouseEvent) {
  if (fileMenuElement.value?.contains(event.target as Node) === true) {
    return;
  }
  closeFileMenu();
}

/** Closes the context menu on the key Escape. */
function onDocumentKeyDown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.stopPropagation();
    closeFileMenu();
  }
}

/** Puts the absolute path or the relative path of the row of the context menu on the clipboard, and closes the menu. */
async function copyPath(kind: "absolute" | "relative") {
  const relativePath = fileMenu.value?.path ?? null;
  closeFileMenu();
  if (relativePath === null) {
    return;
  }
  let text = relativePath;
  if (kind === "absolute") {
    try {
      text = await invoke<string>("file_full_path", { root: files.root, path: relativePath });
    } catch (error) {
      toast(String(error), "error");
      return;
    }
  }
  await copy(text);
  toast(t("filesPanel.copied", { path: text }));
}

/**
 * Starts a coding agent in a new tab of the selected workspace, with the first message "Let's chat about <absolute path>"
 * for the row of the context menu, and closes the menu. The new tab has the name of the file.
 * Issue: https://github.com/heidrun-org/heidrun_code/issues/854
 */
async function chatAboutRow() {
  const relativePath = fileMenu.value?.path ?? null;
  closeFileMenu();
  if (relativePath === null) {
    return;
  }
  let absolutePath: string;
  try {
    absolutePath = await invoke<string>("file_full_path", { root: files.root, path: relativePath });
  } catch (error) {
    toast(String(error), "error");
    return;
  }
  await chatAboutFile(absolutePath, relativePath.split("/").pop() ?? relativePath, files.root);
}

/**
 * Shows the file or the folder of the row of the context menu in the Finder, and closes the menu.
 * Issue: https://github.com/heidrun-org/heidrun_code/issues/964
 */
async function revealRowInFinder() {
  const relativePath = fileMenu.value?.path ?? null;
  closeFileMenu();
  if (relativePath === null) {
    return;
  }
  try {
    const absolutePath = await invoke<string>("file_full_path", { root: files.root, path: relativePath });
    await revealItemInDir(absolutePath);
  } catch (error) {
    toast(String(error), "error");
  }
}

/**
 * Opens the file or the folder of the row of the context menu in Visual Studio Code, and closes the menu.
 * Issue: https://github.com/heidrun-org/heidrun_code/issues/964
 */
async function openRowWithVisualStudioCode() {
  const relativePath = fileMenu.value?.path ?? null;
  closeFileMenu();
  if (relativePath === null) {
    return;
  }
  await invoke("file_open_external", { root: files.root, path: relativePath }).catch((error) => toast(String(error), "error"));
}

/**
 * Closes the context menu and opens its folder as a workspace.
 * @returns A promise that ends when the workspace is selected or the failure is shown.
 */
async function openRowAsWorkspace(): Promise<void> {
	const menu = fileMenu.value;
	if (menu === null || menu.isFolder === false) {
		return;
	}
	closeFileMenu();
	await openFolderAsWorkspace(`${menu.root}/${menu.path}`, menu.name);
}

onBeforeUnmount(closeFileMenu);

/** The icon of a row: a folder that is closed or open, or the kind of the file. */
function rowIcon(row: TreeRow): string {
  if (row.dir) {
    if (files.submodules.includes(row.path)) {
      return "file-submodule";
    }
    return files.expanded.has(row.path) ? "folder2-open" : "folder2";
  }
  return fileIconName(row.name);
}

/** The name of the arrow of a folder row. A file row has no arrow, but it keeps the space of the arrow. */
function arrowIcon(row: TreeRow): string | null {
  if (row.dir === false) {
    return null;
  }
  return files.expanded.has(row.path) ? "chevron-down" : "chevron-right";
}

/** The class that gives a status letter its color. */
function letterClass(letter: string): string {
  if (letter === "A" || letter === "?") {
    return "added";
  }
  if (letter === "D") {
    return "deleted";
  }
  if (letter === "R") {
    return "renamed";
  }
  return "modified";
}
</script>

<template>
  <div class="files-panel" @click.self="clearSelection">
    <header class="workspace-explorer-heading d-flex align-items-center">
      <span class="title">{{ t("filesPanel.sidebarSection") }}</span>
    </header>
    <div v-if="state.selectedWorkspaceId === null" class="muted">{{ t("filesPanel.selectWorkspace") }}</div>
    <CollapsibleSectionLayout
      v-else
      :sections="sections"
      :is-collapsed="section => section.group === 'tabs' ? !tabExplorerExpanded : !fileTreeExpanded"
      :section-label="section => t(section.title)"
      @empty-click="clearSelectionInEmptyArea"
    >
      <template #header="{ section }">
        <header
          v-if="section.group === 'tabs'"
          class="panel-header tab-explorer-header d-flex align-items-center"
          @click.self="tabExplorerExpanded = !tabExplorerExpanded"
        >
          <button
            type="button"
            class="section-toggle list-action d-flex align-items-center text-start"
            :aria-expanded="tabExplorerExpanded"
            @click="tabExplorerExpanded = !tabExplorerExpanded"
          >
            <Icon :name="tabExplorerExpanded ? 'chevron-down' : 'chevron-right'" class="arrow" />
            <span class="title">{{ t("filesPanel.tabExplorer") }}</span>
          </button>
          <button
            type="button"
            class="btn icon btn-sm icon-button"
            :title="t('filesPanel.closeAllTabs')"
            :aria-label="t('filesPanel.closeAllTabs')"
            :disabled="isClosingTabs || tabs.length <= 1"
            @click="closeExplorerTabs()"
          >
            <Icon name="x-square" />
          </button>
        </header>
        <header
          v-else
          class="panel-header file-tree-header d-flex align-items-center"
          @click.self="fileTreeExpanded = !fileTreeExpanded"
        >
          <button
            type="button"
            class="section-toggle list-action d-flex align-items-center text-start"
            :aria-expanded="fileTreeExpanded"
            @click="fileTreeExpanded = !fileTreeExpanded"
          >
            <Icon :name="fileTreeExpanded ? 'chevron-down' : 'chevron-right'" class="arrow" />
            <span class="title">{{ t("filesPanel.title") }}</span>
          </button>
          <button
            type="button"
            class="btn icon btn-sm icon-button"
            :aria-label="t('filesPanel.newFile')"
            :title="t('filesPanel.newFile')"
            :disabled="files.root !== workspaceFolder || files.error !== ''"
            @click="startNaming('file')"
          >
            <Icon name="file-earmark-plus" />
          </button>
          <button
            type="button"
            class="btn icon btn-sm icon-button"
            :aria-label="t('filesPanel.newFolder')"
            :title="t('filesPanel.newFolder')"
            :disabled="files.root !== workspaceFolder || files.error !== ''"
            @click="startNaming('dir')"
          >
            <Icon name="folder-plus" />
          </button>
          <button
            type="button"
            class="btn icon btn-sm icon-button"
            :aria-label="t('filesPanel.refresh')"
            :title="t('filesPanel.refresh')"
            :disabled="files.loading"
            @click="refresh()"
          >
            <Icon name="arrow-clockwise" />
          </button>
          <button
            type="button"
            class="btn icon btn-sm icon-button"
            :aria-label="t('filesPanel.collapseAll')"
            :title="t('filesPanel.collapseAll')"
            @click="collapseAll()"
          >
            <Icon name="dash-square" />
          </button>
          <SourceControlMenu
            button-class="btn btn-sm icon-button"
            icon="three-dots-vertical"
            :label="t('filesPanel.menu.label')"
            :items="menuItems"
            @choose="chooseMenuItem"
          />
        </header>
      </template>
      <template #contents="{ section }">
        <ul v-if="section.group === 'tabs'" class="rows tab-explorer-rows" :style="{ '--row-height': `${rowHeight}px` }">
          <li
            v-for="tab in tabs"
            :key="tab.tab_id"
            class="row tab-explorer-row d-flex align-items-center gap-2"
            :class="{ selected: tab.tab_id === state.selectedTabId }"
          >
            <button
              type="button"
              class="tab-explorer-tab list-action d-flex align-items-center gap-2 text-start"
              :aria-current="tab.tab_id === state.selectedTabId ? 'true' : undefined"
              :title="tabLabel(tab.tab_id)"
              @click="selectTab(tab.tab_id)"
            >
              <span class="dot" :class="tab.agent_status === 'idle' ? '' : tab.agent_status"></span>
              <Icon :name="iconForTab(tab.tab_id)" class="kind" />
              <span class="name">{{ tabLabel(tab.tab_id) }}</span>
              <VoiceRecordingIcon :state="VoiceInput.recordingIconState('tab_id', tab.tab_id)" />
            </button>
            <button
              type="button"
              class="btn icon btn-sm icon-button"
              :title="t('filesPanel.closeTab', { name: tabLabel(tab.tab_id) })"
              :aria-label="t('filesPanel.closeTab', { name: tabLabel(tab.tab_id) })"
              :disabled="isClosingTabs"
              @click="closeExplorerTabs(tab.tab_id)"
            >
              <Icon name="x-lg" />
            </button>
          </li>
        </ul>
        <template v-else>
          <div v-if="files.error !== ''" class="error">{{ files.error }}</div>
          <ul
            v-else-if="files.root === workspaceFolder"
            ref="fileTreeElement"
            class="rows file-tree-rows"
            :style="{ '--row-height': `${rowHeight}px`, '--indent-width': `${indentWidth}px` }"
            @click.self="clearSelection"
          >
            <template v-for="entry in entries" :key="entry.type === 'row' ? entry.row.path + (entry.row.dir ? '/' : '') : 'naming'">
              <li v-if="entry.type === 'naming' && naming !== null" class="naming-row d-flex align-items-center">
                <template v-if="settings.filesPanelIndentGuides">
                  <span v-for="level in entry.depth" :key="level" class="guide"></span>
                </template>
                <span v-else :style="{ width: `${entry.depth * indentWidth}px` }" class="flex-shrink-0"></span>
                <span class="arrow"></span>
                <Icon :name="naming.kind === 'dir' ? 'folder2' : 'file-earmark'" class="kind" />
                <input
                  :ref="setNameInput"
                  v-model="naming.value"
                  class="form-control form-control-sm"
                  spellcheck="false"
                  :aria-label="naming.kind === 'dir' ? t('filesPanel.newFolder') : t('filesPanel.newFile')"
                  @keydown.enter.prevent="submitNaming"
                  @keydown.esc.prevent="cancelNaming"
                  @blur="cancelNaming"
                />
              </li>
              <li v-else-if="entry.type === 'row'">
                <button
                  type="button"
                  class="row list-action d-flex align-items-center text-start"
                  :class="{
                    selected: entry.row.path === selection?.path && entry.row.dir === selection.isFolder,
                    ignored: entry.row.isGitIgnored,
                  }"
                  :title="entry.row.path"
                  :aria-expanded="entry.row.dir ? files.expanded.has(entry.row.path) : undefined"
                  @click="chooseRow(entry.row)"
                  @contextmenu="openFileMenu($event, entry.row)"
                >
                  <template v-if="settings.filesPanelIndentGuides">
                    <span v-for="level in entry.row.depth" :key="level" class="guide"></span>
                  </template>
                  <span v-else :style="{ width: `${entry.row.depth * indentWidth}px` }" class="flex-shrink-0"></span>
                  <span class="arrow">
                    <Icon v-if="arrowIcon(entry.row) !== null" :name="arrowIcon(entry.row) ?? ''" />
                  </span>
                  <Icon :name="rowIcon(entry.row)" class="kind" />
                  <span class="name me-auto">{{ entry.row.name }}</span>
                  <span v-if="entry.row.status !== null && entry.row.dir" class="letter modified">•</span>
                  <span v-else-if="entry.row.status !== null" class="letter" :class="letterClass(entry.row.status)">{{ entry.row.status === "?" ? "U" : entry.row.status }}</span>
                </button>
              </li>
            </template>
          </ul>
          <div v-if="files.root === workspaceFolder && files.truncated" class="muted">{{ t("filesPanel.truncated") }}</div>
        </template>
      </template>
    </CollapsibleSectionLayout>
    <div v-if="state.selectedWorkspaceId !== null && workspaceFolder === null" class="muted">{{ t("filesPanel.chooseWorkspaceFolder") }}</div>
    <Teleport to="body">
      <div
        v-if="fileMenu !== null"
        ref="fileMenuElement"
        class="menu show position-fixed"
        role="menu"
        :aria-label="t('filesPanel.fileMenu.label')"
        :style="{ top: `${fileMenu.top}px`, left: `${fileMenu.left}px` }"
      >
        <button type="button" class="menu-item" role="menuitem" @click="copyPath('absolute')">
          {{ t("filesPanel.fileMenu.copyAbsolutePath") }}
        </button>
        <button type="button" class="menu-item" role="menuitem" @click="copyPath('relative')">
          {{ t("filesPanel.fileMenu.copyRelativePath") }}
        </button>
        <div class="menu-divider" role="separator"></div>
        <button type="button" class="menu-item" role="menuitem" @click="chatAboutRow()">
          {{ t("filesPanel.fileMenu.chatAboutFile") }}
        </button>
        <div class="menu-divider" role="separator"></div>
        <button type="button" class="menu-item" role="menuitem" @click="revealRowInFinder()">
          {{ t("filesPanel.fileMenu.revealInFinder") }}
        </button>
        <button type="button" class="menu-item" role="menuitem" @click="openRowWithVisualStudioCode()">
          {{ t("filesPanel.fileMenu.openWithVisualStudioCode") }}
        </button>
        <button
          type="button"
          class="menu-item"
          role="menuitem"
          :disabled="fileMenu.isFolder === false"
          @click="openRowAsWorkspace()"
        >
          {{ t("filesPanel.fileMenu.openAsWorkspace") }}
        </button>
        <template v-if="fileGitLinks !== null">
          <div class="menu-divider" role="separator"></div>
          <button type="button" class="menu-item" role="menuitem" @click="openGitLink('permalink')">
            {{ t("filesPanel.fileMenu.openPermalink", { service: fileGitLinks.service }) }}
          </button>
          <button type="button" class="menu-item" role="menuitem" :disabled="fileGitLinks.headlink === null" @click="openGitLink('headlink')">
            {{ t("filesPanel.fileMenu.openHeadlink", { service: fileGitLinks.service }) }}
          </button>
        </template>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.files-panel { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.workspace-explorer-heading { flex: 0 0 auto; min-height: 42px; padding: 12px 16px 8px; }
.panel-header { height: 42px; padding: 0 8px; cursor: pointer; }
.panel-header:hover { background: var(--hover-soft); }
.section-toggle, .tab-explorer-tab { flex: 1; min-width: 0; align-self: stretch; color: inherit; border: 0; background: transparent; }
.section-toggle { padding: 0 0 0 8px; gap: 6px; }
.section-toggle:hover:not(:disabled) { background: transparent; }
.tab-explorer-tab { padding: 0; font-weight: 500; }
.tab-explorer-tab .kind { margin-right: 0; }
.tab-explorer-tab .name { flex: 1; min-width: 0; }
.tab-explorer-row.selected .tab-explorer-tab { font-weight: 600; }
.tab-explorer-tab:hover:not(:disabled) { background: transparent; }
.tab-explorer-row { padding-left: 18px; }
.title { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.files-panel :deep(.icon-button) { height: 22px; padding: 0 5px; color: var(--muted); border: none; }
.files-panel :deep(.icon-button:hover:not(:disabled)) { background: var(--hover); color: var(--text); }
.rows { list-style: none; margin: 0 8px; padding: 0; }
.row { width: 100%; height: var(--row-height); padding: 0 8px; border: none; border-radius: 5px; color: var(--text); font-size: var(--font-size); white-space: nowrap; }
.row.ignored { color: var(--muted); }
.row.selected { background: var(--line-strong); box-shadow: inset 0 0 0 1px var(--done); }
.row:hover { background: var(--bg-4); }
.files-panel .tab-explorer-row .icon-button:hover:not(:disabled) { background: transparent; }
/* One guide for each level: its line sits under the arrow of the folder of that level. */
.guide { position: relative; flex: 0 0 var(--indent-width); align-self: stretch; }
.guide::before { content: ""; position: absolute; left: 7px; top: 0; bottom: 0; border-left: 1px solid var(--line); }
.arrow { flex: 0 0 16px; width: 16px; display: inline-flex; justify-content: center; color: var(--muted); }
.kind { flex: 0 0 auto; margin-right: 6px; color: var(--muted); }
.name { overflow: hidden; text-overflow: ellipsis; }
.letter { width: 18px; flex-shrink: 0; text-align: center; font: 600 var(--font-size) var(--mono); }
.letter.modified { color: var(--accent); }
.letter.added { color: var(--ok); }
.letter.deleted { color: var(--blocked-text); }
.letter.renamed { color: var(--done-text); }
.naming-row { height: var(--row-height); padding: 0 8px; }
.naming-row .form-control { flex: 1 1 auto; min-width: 0; }
.error { font-size: var(--font-size); color: var(--fail); padding: 0 8px; }
.muted { font-size: var(--font-size); color: var(--muted); padding: 0 16px; }
</style>
