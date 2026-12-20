# Diff pane behaviour

- Created: 28 November 2026
- Last updated: 20 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1150](https://github.com/heidrun-org/heidrun_code/issues/1150)

## 0. Introduction

### 0.1. Scope

See the [Diff pane definition](../glossary/workspaces_tabs_and_panes.md#15-diff-pane), the [Diff pane controls](../user_interface/diff_pane.md), and the [conversion record](../migration_reference/diff_pane_conversion.md).

## 1. Opening and restoration

Selecting a changed file from Source control focuses the Tab that already shows the Diff pane for that file in the selected Workspace. If the Diff pane is closed, Heidrun Code creates a new Tab. Repeated requests for the same Diff pane while it opens use that same Tab. [Diff Tab reuse](https://github.com/heidrun-org/heidrun_code/issues/1252). Heidrun Code names the new Tab after the file and focuses the new Tab when the Diff pane is ready. The original Tab keeps its layout. When opening fails, Heidrun Code shows an error and attempts to close any Pane created for the failed opening. A Diff pane comes back after a restart when Herdr has kept its Pane. [New Tab behaviour](https://github.com/heidrun-org/heidrun_code/issues/1074) · [Diff pane opening tests](../../../packages/apps/web_frontend/src/stores/diff_panes.test.ts).

**Open the file** follows the [File view pane opening rules](file_view_pane.md#1-opening-files-and-following-markdown-links). If the file is closed, the new Tab opens in the Workspace that owns the Diff pane. The Diff pane and its Tab layout stay in place. [File opening tests](../../../packages/apps/web_frontend/src/components/DiffPane.test.ts).

Selecting a changed file in [Git Log](../user_interface/sidebars.md#4-git-log-sidebar-section) opens or focuses a Diff pane for that file and commit in the selected Workspace. Herdr saves the selected commit with the Diff pane.

## 2. Reading the comparison

The comparison is read-only. The Diff pane offers no editing, staging, or committing actions. For working changes, the comparison uses the last commit of the current branch, called `HEAD` in Git. The comparison includes staged and unstaged content together, whichever sidebar group opened the Diff pane. A text file absent from the last commit is shown as entirely added. [Original Diff pane design](https://github.com/heidrun-org/heidrun_code/issues/885) · [Desktop Git comparison](../../../packages/apps/desktop_tauri/src/git.rs).

A Git Log comparison shows the selected commit relative to its first parent, or an empty tree for the first commit. A save to the working file does not reload the committed comparison.

Heidrun Code reads the comparison when the Diff pane opens and when its file or repository root changes. If Git status has yet to arrive, the first status starts the read. A routine Git status check with the same repository root leaves the comparison in place. **Refresh** reads both the comparison and Git status for the Workspace of the Diff pane. A saved change to the file on disk automatically refreshes the comparison in the same Tab. The same check applies when an edit is undone and saved again. A result from an earlier read cannot replace the result of a newer read. [Decision 000016](../decisions/2026/12/decision-000016-diff-pane-refresh.md) · [Diff pane component and refresh logic](../../../packages/apps/web_frontend/src/components/DiffPane.vue).

A comparison with no text change shows a message. Examples include an unchanged committed file, a binary file with no text comparison, and a rename with no text changes in the comparison. If the Workspace has no Git repository or the file lies outside its Git repository, the Diff pane shows an error. The display stops at 6,000 parsed lines and indicates when more lines are available in the comparison than are shown. The card counts additions and removals from the displayed lines. [Diff pane tests](../../../packages/apps/web_frontend/src/components/DiffPane.test.ts) · [Change details component](../../../packages/apps/web_frontend/src/components/DiffPaneInformationCard.vue).

## 3. Display settings

The saved `diffMode` values are `unified` for **Diff**, the default, and `split` for **Side by side**. The old values `file`, `preview`, and `read` fall back to `unified`. **Wrap lines** uses the shared `codeWrap` setting, off by default. [Settings and migration tests](../../../packages/apps/web_frontend/src/stores/settings.test.ts) · [Settings defaults](../../../packages/apps/web_frontend/src/stores/settings.ts).

Heidrun Code saves the **Preview** or **Raw** choice and uses the saved choice when another Diff pane opens for working changes to any Markdown file. **Raw** is the default until a choice is saved. [Saved display request](https://github.com/heidrun-org/heidrun_code/issues/1278). Changing this choice leaves the layout in place. The preview renders the full versions of the document at the last commit and on disk. A new or deleted file uses an empty document for the missing version. Refresh and automatic file change detection apply while the preview is selected. [Feature request](https://github.com/heidrun-org/heidrun_code/issues/1271).
