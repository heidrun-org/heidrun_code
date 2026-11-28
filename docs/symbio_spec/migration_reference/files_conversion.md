# File explorer and Search in files conversion

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1157](https://github.com/heidrun-org/heidrun_code/issues/1157)

## 0. Introduction

### 0.1. Scope

This record maps the file browsing, creation, menu, and content search passages from the [pinned inventory revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7) to [User Interface](../user_interface/files.md) and [Behaviour](../behaviour/files.md). File view pane rendering and editing belong to the File view pane conversion. The [File explorer naming decision](../decisions/2026/11/decision-000007-file-explorer-sidebar-section.md) applies to the name. Origin issues listed below and in the inventory identify the scope of the source requirements.

## 1. Passage destinations

The inventory preserves the source copies and origin issues for [Search in files](user_interface_inventory/source_and_files.md#5-user-interface-of-heidrun-code-search-in-files), [File explorer](user_interface_inventory/source_and_files.md#6-user-interface-of-heidrun-code-files), and [folders read from disk](user_interface_inventory/source_and_files.md#7-user-interface-of-heidrun-code-folders-of-the-file-explorer-read-from-the-disk).

| Source filename | Original lines | Destination and disposition | Evidence and boundary |
| --- | --- | --- | --- |
| `file_search.md` | 10 | Superseded by [scope and Glossary links](../user_interface/files.md#01-scope). | Source navigation. |
| `file_search.md` | 14, 18, 23 | [Search scope, timing, and state](../behaviour/files.md#2-search-in-files). | The sidebar uses the current Git root. The search store holds the query, hits, and folds across sidebar switches. [Issue 900](https://github.com/heidrun-org/heidrun_code/issues/900). |
| `file_search.md` | 16 | [Sidebar positions and icons](../user_interface/files.md#01-scope). | Sidebar component and tests. |
| `file_search.md` | 17 | [Search controls](../user_interface/files.md#2-search-in-files-sidebar-section), [search behaviour](../behaviour/files.md#2-search-in-files), and [settings identifiers](#21-file-explorer-and-search-implementation). | The settings store persists both choices. |
| `file_search.md` | 19 | [Search limits](../behaviour/files.md#2-search-in-files), [truncation message](../user_interface/files.md#2-search-in-files-sidebar-section), and [backend limits](#21-file-explorer-and-search-implementation). | Search component and Rust implementation. |
| `file_search.md` | 20, 21, 22 | [Search messages, file groups, and result rows](../user_interface/files.md#2-search-in-files-sidebar-section). | Component and store tests check shown controls, grouping, and forwarding the line number. |
| `file_search.md` | 27, 28 | [Implementation pointers](#21-file-explorer-and-search-implementation). | Engineering reference. The repository root must be known to the backend. |
| `file_search.md` | 29 | Superseded by [current test evidence](#22-focused-tests). | Source test names are historical navigation. |
| `files.md` | 10 | Superseded by [scope and Glossary links](../user_interface/files.md#01-scope). | Source navigation. |
| `files.md` | 14, 30 | [Tree root, visibility, and reloads](../behaviour/files.md#11-what-the-tree-reads). | The workspace folder is the tree root. The panel listens to the Git counts for changed and untracked files. [Issue 349](https://github.com/heidrun-org/heidrun/issues/349), [issue 430](https://github.com/heidrun-org/heidrun/issues/430). |
| `files.md` | 16, 21 | [Creation scope and remembered empty folders](../behaviour/files.md#13-creation). | The panel test covers the available actions and removing stale empty folders after Refresh. |
| `files.md` | 17, 25 | [Header and options](../user_interface/files.md#11-header-and-options). | File explorer component and tests. |
| `files.md` | 18 | [Option groups and defaults](../user_interface/files.md#11-header-and-options), [tree reloads](../behaviour/files.md#11-what-the-tree-reads), and [settings and obsolete Files window navigation](#21-file-explorer-and-search-implementation). | The settings store and the panel cover the current options. |
| `files.md` | 19 | [Tree rows](../user_interface/files.md#12-tree-rows) and [tree inputs](../behaviour/files.md#11-what-the-tree-reads). | Row presentation links to the existing shared style. |
| `files.md` | 20 | [Name box](../user_interface/files.md#13-creating-a-file-or-folder) and [creation outcome](../behaviour/files.md#13-creation). | File explorer component and tests. |
| `files.md` | 22 | [Tree inputs and ignored entry rule](../behaviour/files.md#11-what-the-tree-reads) and [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars). | Git output is filtered and deduplicated. [Issue 441](https://github.com/heidrun-org/heidrun/issues/441). |
| `files.md` | 23 | [Folders read from disk](../behaviour/files.md#14-folders-read-from-disk). | The link to the earlier standalone rule is replaced by the common maintained section. [Issue 923](https://github.com/heidrun-org/heidrun_code/issues/923). |
| `files.md` | 24 | [Submodule rows](../user_interface/files.md#12-tree-rows) and [submodule browsing](../behaviour/files.md#11-what-the-tree-reads). | Component and native file-listing implementation. [Issue 761](https://github.com/heidrun-org/heidrun/issues/761). |
| `files.md` | 26 | [Row interactions](../user_interface/files.md#12-tree-rows) and [Workspace selection](../behaviour/files.md#12-selection-and-opening). The obsolete window clause is recorded in [implementation notes](#21-file-explorer-and-search-implementation). | Workspace selection persists in the sidebar state. The row appearance has its existing owner. |
| `files.md` | 27 | [Folder interactions](../user_interface/files.md#12-tree-rows) and [retained folds](../behaviour/files.md#12-selection-and-opening). | Folder folds remain when changing sidebar sections. |
| `files.md` | 28 | [Context menu](../user_interface/files.md#14-context-menu) and [context menu actions](../behaviour/files.md#15-context-menu-and-hosting-links). | The existing Workspace opening page owns **Open as workspace**. [Issue 383](https://github.com/heidrun-org/heidrun/issues/383), [issue 443](https://github.com/heidrun-org/heidrun/issues/443), [issue 854](https://github.com/heidrun-org/heidrun_code/issues/854), [issue 964](https://github.com/heidrun-org/heidrun_code/issues/964). |
| `files.md` | 29 | [File opening](../behaviour/files.md#12-selection-and-opening). | The component calls the new-tab entry point. [Issue 1062](https://github.com/heidrun-org/heidrun_code/issues/1062), [issue 886](https://github.com/heidrun-org/heidrun_code/issues/886). |
| `files.md` | 31 | [Sidebar positions and icons](../user_interface/files.md#01-scope). | Sidebar component and tests. |
| `files.md` | 35, 36 | [Hosting menu group](../user_interface/files.md#14-context-menu) and [committed versions and submodules](../behaviour/files.md#15-context-menu-and-hosting-links). | File explorer and link builder tests, with repository and revision lookups in the native implementation. |
| `files_folders_read_from_disk.md` | 10 | Superseded by [tree inputs](../behaviour/files.md#11-what-the-tree-reads) and [folders read from disk](../behaviour/files.md#14-folders-read-from-disk). | Source navigation and scope. |
| `files_folders_read_from_disk.md` | 14, 15, 20, 21, 22, 23 | [Disk browsing, protections, creation, and selection](../behaviour/files.md#14-folders-read-from-disk). | Direct-child reads, path checks, and symbolic link classification in the native implementation. File explorer tests cover folds, errors, refresh, and opening. |
| `files_folders_read_from_disk.md` | 19 | [Symbolic link rows](../user_interface/files.md#12-tree-rows) and [eligible folder targets](../behaviour/files.md#14-folders-read-from-disk). | File explorer component and native target classification. [Issue 923](https://github.com/heidrun-org/heidrun_code/issues/923). |
| `files_folders_read_from_disk.md` | 24 | [Backend error language](#21-file-explorer-and-search-implementation). | Native error wording is engineering evidence. The sidebar's unreadable-folder notification is localized. |

## 2. Implementation and verification

### 2.1. File explorer and search implementation

- The [sidebar](../../../packages/apps/web_frontend/src/components/Sidebar.vue) uses `folder2` and `search`. The [File explorer component](../../../packages/apps/web_frontend/src/components/FilesPanel.vue) uses `dash-square` for **Collapse all folders** and a grey Visual Studio Code submodule icon. The [file tree store](../../../packages/apps/web_frontend/src/stores/files.ts) loads file listings and the contents of open ignored or linked folders. The [native files module](../../../packages/apps/desktop_tauri/src/files.rs) lists Git and disk entries, checks the known root and relative path, resolves eligible symbolic links, filters `.git`, and checks remembered folders through `dirs_existing`. Backend error strings written in that module are in English. The panel's failed folder read uses its localized **This folder cannot be read.** notification.
- [Settings](../../../packages/apps/web_frontend/src/stores/settings.ts) keeps `filesPanelIndent`, `filesPanelRowHeight`, `filesPanelIndentGuides`, and `filesShowIgnored`. The old Files window checkbox and preservation of selection on closing that window are obsolete after removal of the Files window. The current File explorer tests cover opening no fallback when the file cannot be shown. [Issue 886](https://github.com/heidrun-org/heidrun_code/issues/886).
- The [search component](../../../packages/apps/web_frontend/src/components/FileSearchPanel.vue) takes the Git root from the Workspace status and reads the options `fileSearchMatchCase` and `fileSearchRegularExpression`. The [search store](../../../packages/apps/web_frontend/src/stores/file_search.ts) invokes `files_grep`, groups the result by file, and splits the displayed text around the first match. The [native command](../../../packages/apps/desktop_tauri/src/files.rs) requires a known root, uses `git grep --untracked` with a limit of 200 lines per file, and returns at most 2,000 results. The parser sets the truncation flag when it sees an additional result and retains up to 300 characters of each line. The command has a 15-second timeout and rejects queries over 500 bytes. The command has a recursive disk search fallback. The sidebar requires Git status with a repository root, so the sidebar does not expose that fallback.
- The [revision lookup](../../../packages/apps/desktop_tauri/src/files.rs) checks that the file exists in the current commit in the repository that owns the path. The [link builder](../../../packages/apps/web_frontend/src/lib/file_git_links.ts) uses the committed file's repository-relative path and encodes the address. A modified file with an existing committed version can still have links to that version. The [chat action](../../../packages/apps/web_frontend/src/stores/chat_open.ts) owns the first message and the **New tab** coding agent fallback.

### 2.2. Focused tests

At the [software revision examined](https://github.com/heidrun-org/heidrun_code/commit/7b1a2738cb154e0067263d3c8373db60feb56ea4), the focused `web_frontend` run passed 101 tests across five files on macOS. [File explorer tests](../../../packages/apps/web_frontend/src/components/FilesPanel.test.ts) cover tree ordering, selection, submodules, ignored and linked folders, creation, menu actions, and new-tab opening. [Search controls tests](../../../packages/apps/web_frontend/src/components/FileSearchPanel.test.ts) and [search store tests](../../../packages/apps/web_frontend/src/stores/file_search.test.ts) cover options, the delay, grouping, line opening, and stale replies. [Sidebar tests](../../../packages/apps/web_frontend/src/components/Sidebar.test.ts) cover sidebar selection and icon positions. [Hosting link tests](../../../packages/apps/web_frontend/src/lib/file_git_links.test.ts) cover addressing and detached checkout behaviour.

The shared [settings tests](../../../packages/apps/web_frontend/src/stores/settings.test.ts) also passed and cover persistence of file search preferences.

The 23 [native files tests](../../../packages/apps/desktop_tauri/src/files.rs) passed. Two Past chats file tests also matched the first filter and passed. The files tests cover parsing and truncation, ignored entries, submodules, symbolic link and path constraints, and committed file revision lookup. The native library tests used the development configuration with release bundle resources removed for the test command. The component tests use simulated application state and backend answers. No desktop window, Finder, Visual Studio Code, or hosting service was exercised.

## 3. Product review

The comparison found no remaining product decision for this task. The obsolete Files window clauses are recorded under [implementation notes](#21-file-explorer-and-search-implementation).
