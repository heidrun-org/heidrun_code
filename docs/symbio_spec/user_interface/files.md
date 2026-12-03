# Workspace Explorer and Search in files controls

- Created: 28 November 2026
- Last updated: 3 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1157](https://github.com/heidrun-org/heidrun_code/issues/1157), [issue 1212](https://github.com/heidrun-org/heidrun_code/issues/1212)

## 0. Introduction

### 0.1. Scope

The [Workspace Explorer](../glossary/sidebars.md#11-workspace-explorer) is first in the [Left sidebar](../glossary/sidebars.md#21-left-sidebar), with a folder icon. The sidebar button and its tooltip use the name **Workspace Explorer**. The [Search in files sidebar section](../glossary/sidebars.md#28-search-in-files-sidebar-section) is second, with a magnifying glass icon. Neither icon has a count. See [Files behaviour](../behaviour/files.md) and the [files migration record](../migration_reference/files_conversion.md).

## 1. Workspace Explorer

### 1.1. Header and options

The fixed **Workspace Explorer** title uses the same size and spacing as the **Code hosting** title. It sits above both folding headers and remains visible while their lists scroll or are collapsed.

The **Tab Explorer** header sits above the **File explorer** header. Each header has an arrow beside its title. Select anywhere on a header outside its action buttons to collapse or expand its section independently. The arrow and title share a button for keyboard use. The right side of the Tab Explorer header has a **Close All** icon button.

A full-width divider separates the two lists in every folding state. Both lists scroll independently, with their headers and controls visible. With both sections collapsed, both headers sit at the top. With one section expanded, that section fills the space between any collapsed headers above and below it. With both sections expanded, drag the horizontal separator or focus it and press Up or Down to redistribute the height. The separator uses the same full-width green highlight as Code hosting when hovered, dragged, or focused with the keyboard. Before manual resizing, a short list takes only the height its contents need where space allows. Reopening a section restores its previous share where space allows. Folding and resizing preserve the open tabs, unfolded folders, and file tree selection.

Each row shows the activity dot, tab type icon, and tab name on the left, in that order. The voice input microphone appears on the right, just before the close button, when the corresponding tab has a voice input state shown in the tab bar. The activity dot matches the tab bar in appearance, colour, and animation. The microphone uses the tab bar's icon and colours. See [Decision 000015](../decisions/2026/11/decision-000015-tab-explorer-indicators.md).

The active tab has a highlighted row. Rows follow the [shared selectable list row appearance](../styling/shared_appearance.md#6-selectable-list-rows). See [Tab Explorer behaviour](../behaviour/files.md#16-tab-explorer) and [Decision 000011](../decisions/2026/11/decision-000011-tab-explorer.md).

The **File explorer** header stays visible while the tree scrolls. Five icon buttons follow the title in order. **New file**, **New folder**, **Refresh**, **Collapse all folders** with a minus sign inside a square, and **More options** with three vertical dots. **Collapse all folders** folds the tree. Folders can be unfolded individually.

**More options** has four groups separated by lines. A check mark identifies the current choice in each group.

| Group | Choices | Default |
| --- | --- | --- |
| Indentation | Small (12 pixels per level), Medium (20), Large (28) | Medium |
| Row height | Compact (24 pixels), Comfortable (30) | Comfortable |
| Indent guides | Show, Hide | Show |
| Ignored files | Show, Hide | Hide |

### 1.2. Tree rows

At each level, folders precede files and each set is alphabetical. A row has an indent guide for each level when guides are on, space for a folder arrow, an icon for the folder or file type, the name, and a coloured Git status letter at the right for a changed file. The empty space for the arrow on a file row keeps names aligned. A Git submodule has a grey submodule icon and an arrow, even when the submodule is uninitialized. An eligible symbolic link to a folder uses a normal folder row. See [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) for colours, hover and selection.

Click a folder to select and fold or unfold it. Click a file to select and open it. Click the empty area of the sidebar section to clear the selection for the selected Workspace. See [selection and opening behaviour](../behaviour/files.md#12-selection-and-opening).

### 1.3. Creating a file or folder

**New file** and **New folder** put a name box at the top of the target folder's children and indent the name box with them. The target and the result of confirming or cancelling the name are described in [creation behaviour](../behaviour/files.md#13-creation).

### 1.4. Context menu

Right-click a row to open its context menu at the pointer, within the application window. File explorer uses this menu for file and folder rows. Escape, clicking outside, or choosing an action closes the menu.

The first group has **Copy absolute path** and **Copy relative path**. The second group has **Chat about this file**. The third group has **Reveal in Finder**, **Open with VS Code**, and [Open as workspace](workspace_opening.md#3-file-explorer). A copy shows a short notification with the copied path.

For an eligible file, a final group shows **Open GitHub permalink** and **Open GitHub headlink**, with **GitLab** in the labels for GitLab. A detached checkout leaves the headlink visible and disabled. See [context menu behaviour](../behaviour/files.md#15-context-menu-and-hosting-links).

## 2. Search in files sidebar section

The **Search in files** title is followed by a text box labelled **Text to search in the files of the project**, then **Match case** and **Regular expression** checkboxes. See [search behaviour](../behaviour/files.md#2-search-in-files) for timing and limits.

Below the options, **Searching…** indicates a search in progress. The result count gives both the number of lines and the number of files, for example **3 results in 2 files**. The section prompts **Type at least 2 characters.** for short input and shows **No result.** when no line matches. Search errors use the error colour. When results are truncated, the section says **More than 2,000 results: make the search more precise.** The section prompts for a Workspace or explains that its folder is outside Git when search is unavailable.

Each file group shows an arrow, a file type icon, the file name, its containing folder, and the number of matching lines. Click the group to fold or unfold the lines. Each matching line shows its number and text, with the first match highlighted when visible. Click the line to open the file in a File view pane at that line.
