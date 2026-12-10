# Workspace Explorer and Search in files behaviour

- Created: 28 November 2026
- Last updated: 10 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1157](https://github.com/heidrun-org/heidrun_code/issues/1157), [issue 1257](https://github.com/heidrun-org/heidrun_code/issues/1257)

## 0. Introduction

### 0.1. Scope

This page describes browsing, creating and opening files, and searching their contents. See [Workspace Explorer and Search in files controls](../user_interface/files.md) and the [files migration record](../migration_reference/files_conversion.md). The [File view pane](../glossary/workspaces_tabs_and_panes.md#14-file-view-pane) owns file rendering and editing.

## 1. Workspace Explorer

### 1.1. What the tree reads

The **File explorer** tree in [Workspace Explorer](../glossary/sidebars.md#11-workspace-explorer) starts at the selected Workspace folder, including when that folder is smaller than the Git repository. The tree includes empty folders, including folders that contain only empty subfolders. Within Git it lists tracked and untracked entries. **Ignored files** adds entries that Git ignores. Outside Git the tree reads the Workspace folder from disk. The internal `.git` directory never appears. An ignored folder appears once even when Git also reports an entry inside it. The folder's contents come from [a disk read](#14-folders-read-from-disk).

The tree reloads after a Workspace change, a change to the Git counts for changed or untracked files, a change to **Ignored files**, or **Refresh**. Refresh also rereads submodules and open folders read from disk, preserving folds. Browsing an initialized submodule uses the submodule's own ignore rules. Browsing an uninitialized submodule leaves it empty and never initializes it. Folders and files within initialized submodules can be browsed and opened normally.

### 1.2. Selection and opening

Each Workspace has one selected row at a time. Returning to a Workspace restores its selection and unfolds the ancestors of that row. Selection and folder folds stay when switching sidebar sections, subject to the active file reveal below. Clearing selection in the empty area affects only the current Workspace.

Clicking a file selects the row before opening the file using the [File view pane opening rules](file_view_pane.md#1-opening-files-and-following-markdown-links). If no File view pane can show the file, no fallback window opens.

When a File view pane or Diff pane becomes active, File explorer selects the file shown in the pane, unfolds its parent folders, and scrolls the row as close as possible to the vertical centre of the visible list. Opening Workspace Explorer with an active File view pane or Diff pane also reveals that file. A file with no matching row in the Workspace tree leaves the selection as it was. If the File explorer section is collapsed, the section stays collapsed. Expanding the section centres the row while that file is active.

### 1.3. Creation

**New file** and **New folder** create empty entries in the selected folder, in the containing folder of the selected file, or at the Workspace root when no row is selected. Enter accepts a name, and Escape or leaving the name box cancels. Names cannot contain `/`. If the name already exists or creation fails, Heidrun Code shows an error and keeps the name box open. A successful creation selects the new row. A new file opens in a File view pane.

File explorer offers no rename, move, delete, or edit action. Because Git omits empty folders, Heidrun Code remembers newly created empty folders for the session. Each tree read checks that the remembered folders still exist and removes entries for folders that have been removed. Folders whose contents are read from disk follow the rule below.

### 1.4. Folders read from disk

Unfold an ignored folder or a symbolic link to a folder within the project to read its direct children. A nested folder is read the same way when unfolded. Refresh and ordinary tree reloads reread unfolded folders. A failed read leaves the folder folded and shows a short error notification. The folder read requires a known root and a relative path, stays inside the project, and excludes `.git`. Symbolic links among the direct children of a folder read this way are skipped.

Within a Git tree, a symbolic link to a folder outside the project, to `.git` or its contents, or to the project root remains a file row and cannot be unfolded. Clicking a symbolic link to an eligible file within the project opens the target in a File view pane. Files inside a browsable ignored or linked folder can be opened from their rows.

New files and folders inside an ignored or linked folder appear from disk on the next read. A newly created folder there needs no separate remembered entry. Turning **Ignored files** off clears the selection if the selected row is inside an ignored folder.

### 1.5. Context menu and hosting links

The copy actions put the absolute path or the path relative to the Workspace folder on the clipboard. **Reveal in Finder** reveals the selected entry. **Open with VS Code** opens the entry in Visual Studio Code. These actions and the chat action leave the entry's contents unchanged.

**Chat about this file** works for either a file or a folder. It opens a coding agent in a new tab in the selected Workspace, names the tab after the entry, and sends `Let's chat about <absolute path>`. The **New tab** setting supplies the coding agent, with Claude as the fallback when that setting opens a terminal.

The hosting links require a file with a committed version at the current revision and a supported hosting address. The permalink points to that revision. The headlink follows the current branch. A file in a submodule uses that submodule's repository, revision, branch, and relative path. Folder rows and files without a committed version or hosting address have no hosting links. Opening a link reads the hosting page in the browser and uploads nothing.

### 1.6. Tab Explorer

Tab Explorer lists all open tabs in the selected Workspace in tab bar order, with one row per tab even if it has multiple panes or shares a name with another tab. Selecting a row activates its tab. The row close button follows the [tab close rules](tabs.md). **Close All** closes the other tabs in the selected Workspace, keeping the active tab so the Workspace still has one tab. The **Ask before closing** setting controls the Close All confirmation. Unsaved changes checks still apply, and the operation stops if a close is cancelled. See [Decision 000011](../decisions/2026/11/decision-000011-tab-explorer.md).

The activity dot and voice input microphone update with the corresponding tab's state, including for inactive tabs. See [Decision 000015](../decisions/2026/11/decision-000015-tab-explorer-indicators.md).

## 2. Search in files

The [Search in files sidebar section](../glossary/sidebars.md#28-search-in-files-sidebar-section) searches the Git repository of the selected Workspace. Git searches tracked files and untracked files that Git does not ignore. Binary files are skipped. Each file contributes up to 200 matching lines, and the result contains up to 2,000 matching lines overall. A search taking longer than 15 seconds reports an error.

A search starts 350 milliseconds after typing stops, immediately on Enter, and immediately after either option changes. A query needs two characters after trimming whitespace. By default search treats the query as literal text and ignores letter case. The checkbox choices are saved in settings.

Switching to another sidebar section and back keeps the query, results, and folded groups if the repository is unchanged. Selecting a Workspace with a different repository reruns the query in that repository. An earlier search response cannot replace a newer search.
