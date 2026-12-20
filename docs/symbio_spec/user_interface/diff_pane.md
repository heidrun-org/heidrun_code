# Diff pane controls

- Created: 28 November 2026
- Last updated: 20 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1150](https://github.com/heidrun-org/heidrun_code/issues/1150)

## 0. Introduction

### 0.1. Scope

The [Diff pane](../glossary/workspaces_tabs_and_panes.md#15-diff-pane) opens from the Source control sidebar section and shows a read-only comparison. See [Diff pane behaviour](../behaviour/diff_pane.md) and the [conversion record](../migration_reference/diff_pane_conversion.md).

## 1. Opening the Diff pane

Click a file row in **Changes** or **Staged Changes** in the [Source control sidebar section](../glossary/sidebars.md#12-source-control-sidebar-section). A click follows the [Diff pane opening rules](../behaviour/diff_pane.md#1-opening-and-restoration). Open another changed file from the sidebar. The Diff pane has no file list, filter, **File** or **Preview** buttons, or list of open pull requests. The former Git window is retired. [Diff pane entry point](https://github.com/heidrun-org/heidrun_code/issues/1074) · [Git window removal](https://github.com/heidrun-org/heidrun_code/issues/886).

## 2. Pane header

The header shows the file name and a short path. The file name gives the absolute path in its tooltip and does not respond to a double-click to rename. The Diff pane controls stay visible as the header narrows. The standard grid Pane buttons follow the Diff pane controls in the order **Pin the pane**, **Split right**, **Split down**, Zen Mode, and **Close the pane**. Those buttons follow the [Pane header visibility rule](panes.md#2-pane-header). The Diff pane has no Composition bar toggle, Macro menu, or Composition bar. [Original Diff pane design](https://github.com/heidrun-org/heidrun_code/issues/885) · [Pane header implementation](../../../packages/apps/web_frontend/src/components/PaneCard.vue).

The Diff pane controls appear in this order.

1. A circled question mark opens the **About these changes** [Information card](../glossary/information_cards_and_text_detection.md#11-information-card) below the button on click. The card shows the file path relative to the repository, the **Staged** and **Not staged** statuses for the two sidebar groups, **No** for a group without the file, the numbers of added and removed lines, and the short identifier, subject, and date of the last commit. With no commit, the card says **No commit yet** and omits the date. The line counts belong in the card so the header leaves room for the file name.
2. **Diff** and **Side by side** select the layout. When comparing working changes to a Markdown file, a second group offers **Preview** and **Raw**. Either layout works with either display. **Wrap lines** appears when the pane shows source text. See [display settings](../behaviour/diff_pane.md#3-display-settings) for persistence.
3. The menu with three vertical dots contains **Refresh**, **Open the file**, **Copy path**, **Show in Finder**, and **Open in VS Code**. **Copy path** copies the repository-relative path when available. Holding Option selects the absolute path. The menu omits **Search** and the switches specific to the File view pane. A deleted file has no **Open the file** entry. [Diff pane component](../../../packages/apps/web_frontend/src/components/DiffPane.vue) · [Change details component](../../../packages/apps/web_frontend/src/components/DiffPaneInformationCard.vue).

## 3. Comparison area

The comparison occupies the place of the terminal. While the first comparison is being read, the area shows **Loading…**. When the [comparison refreshes](../behaviour/diff_pane.md#2-reading-the-comparison), any displayed lines stay visible until the result arrives. The same area shows an error, a message when there is no text change, or a notice when the [display limit](../behaviour/diff_pane.md#2-reading-the-comparison) is reached.

For a pair of removed and added lines, the Diff pane gives each changed part of the text a stronger red or green background over the existing line color. Text between edits keeps the line background, and syntax colors stay visible. The highlights appear in both **Diff** and **Side by side**, with **Wrap lines** on or off. Lines without a corresponding line use the existing line color. [Decision 000010](../decisions/2026/11/decision-000010-diff-pane-highlights.md).

**Preview** shows the formatted document with unchanged content in place. Text wraps at the available width of the Diff pane in **Diff** and at the available width of each column in **Side by side**. [Preview width request](https://github.com/heidrun-org/heidrun_code/issues/1278). In **Side by side**, the committed version is on the left and the working version is on the right. Corresponding document blocks share a row. A light green or red background spans each changed paragraph, heading, or list item. A stronger background marks the added or removed words within that block when the two blocks can be paired. When a source change has no visible effect on the preview, the area says so. [Feature request and visual reference](https://github.com/heidrun-org/heidrun_code/issues/1271).
