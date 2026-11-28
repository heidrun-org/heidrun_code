# Diff pane conversion record

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1150](https://github.com/heidrun-org/heidrun_code/issues/1150)

## 0. Introduction

### 0.1. Scope

The [Diff pane inventory](user_interface_inventory/panes.md#3-user-interface-of-heidrun-code-diff-pane) identifies 26 passages from the [pinned inventory revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7). The [Pane decision](../decisions/2026/11/decision-000004-pane.md) approves glossary wording. The original Diff pane issues supply narrower feature evidence.

## 1. Passage destinations

| Source file | Original lines | Destination or disposition | Evidence and boundary |
| --- | --- | --- | --- |
| `diff_pane.md` | 10 | [Scope](../user_interface/diff_pane.md#01-scope) | The new scope and approved glossary link replace the old navigation. |
| `diff_pane.md` | 14 | [Reading the comparison](../behaviour/diff_pane.md#2-reading-the-comparison) and [Opening the Diff pane](../user_interface/diff_pane.md#1-opening-the-diff-pane) | [Original Diff pane](https://github.com/heidrun-org/heidrun_code/issues/885) and [removal of the old window](https://github.com/heidrun-org/heidrun_code/issues/886). |
| `diff_pane.md` | 18 | [Opening the Diff pane](../user_interface/diff_pane.md#1-opening-the-diff-pane) and [Opening and restoration](../behaviour/diff_pane.md#1-opening-and-restoration) | The [new Tab change](https://github.com/heidrun-org/heidrun_code/issues/1074) supersedes the earlier placement. |
| `diff_pane.md` | 22, 23, 24, 28 | [Pane header](../user_interface/diff_pane.md#2-pane-header) | The [Pane header](../../../packages/apps/web_frontend/src/components/PaneCard.vue) keeps file controls visible independently of the standard buttons. The [Information card](../../../packages/apps/web_frontend/src/components/DiffPaneInformationCard.vue) labels the groups **Staged** and **Not staged**. |
| `diff_pane.md` | 25, 26 | [Pane header](../user_interface/diff_pane.md#2-pane-header) and [Display settings](../behaviour/diff_pane.md#3-display-settings) | [Settings tests](../../../packages/apps/web_frontend/src/stores/settings.test.ts) cover the stored choices and old display values. |
| `diff_pane.md` | 27 | [Pane header](../user_interface/diff_pane.md#2-pane-header), [Opening and restoration](../behaviour/diff_pane.md#1-opening-and-restoration), and [Reading the comparison](../behaviour/diff_pane.md#2-reading-the-comparison) | Menu entries and actions are scoped to the Workspace of the Diff pane. |
| `diff_pane.md` | 29 | [Opening the Diff pane](../user_interface/diff_pane.md#1-opening-the-diff-pane) | [Source control tests](../../../packages/apps/web_frontend/src/components/SourceControlPanel.test.ts) confirm the new entry point and removal of the old Git window. |
| `diff_pane.md` | 30 | [Reading the comparison](../behaviour/diff_pane.md#2-reading-the-comparison) | The component watches the file path, the first Git status, and the repository root. |
| `diff_pane.md` | 31, 32 | [Comparison area](../user_interface/diff_pane.md#3-comparison-area) and [Reading the comparison](../behaviour/diff_pane.md#2-reading-the-comparison) | The empty state applies when parsing yields no text lines. The limit applies to parsed lines before rendering. |
| `diff_pane.md` | 33, 37, 39, 40, 41, 45, 46, 47, 48, 49 | [Implementation notes](#2-implementation-notes) | Source pointers and persistence details stay in the conversion record. [Opening and restoration](../behaviour/diff_pane.md#1-opening-and-restoration) carries the user-visible result. |
| `diff_pane.md` | 50 | [Verification evidence](#3-verification-evidence) | Replaces the old test list with the scope of the current assertions. |
| `diff_pane.md` | 54 | [Historical placement](#4-historical-placement) | Preserves the original design evidence and the later placement change. |

## 2. Implementation notes

- [DiffPaneLabel](../../../packages/apps/web_frontend/src/lib/diff_pane_label.ts) writes and reads the Herdr label `Heidrun diff: <absolute path of the file>`. Herdr keeps the label and the underlying terminal. [DiffPanes](../../../packages/apps/web_frontend/src/stores/diff_panes.ts) passes the file and Tab names to [ViewPanes](../../../packages/apps/web_frontend/src/stores/view_panes.ts), the helper shared with the File view pane. ViewPanes creates the Tab, sets the label, runs `echo 'Below the diff pane of Heidrun'; sleep 99999999` in the underlying terminal, refreshes the layout, and selects the Pane.
- [PaneCard](../../../packages/apps/web_frontend/src/components/PaneCard.vue) shows [DiffPane](../../../packages/apps/web_frontend/src/components/DiffPane.vue) in place of the terminal and supplies the header location for the controls. DiffPane supplies its first two actions to the shared [FileViewMenu](../../../packages/apps/web_frontend/src/components/FileViewMenu.vue). [DiffPaneInformationCard](../../../packages/apps/web_frontend/src/components/DiffPaneInformationCard.vue) uses the shared Information card. [DiffLines](../../../packages/apps/web_frontend/src/components/DiffLines.vue) draws unified and side-by-side lines. The English text is in [diffPane.json](../../../packages/apps/web_frontend/src/i18n/locales/en/diffPane.json).
- DiffPane gets the repository root from the Git status of the owning Workspace and calls [`git_diff`](../../../packages/apps/desktop_tauri/src/git.rs) with a repository-relative path. The renderer uses the parsed comparison for both the display and the card's line counts.

## 3. Verification evidence

[Label tests](../../../packages/apps/web_frontend/src/lib/diff_pane_label.test.ts) cover label formatting and parsing. [Opening tests](../../../packages/apps/web_frontend/src/stores/diff_panes.test.ts) check a new focused Tab without a split and cleanup on failure. [Source control tests](../../../packages/apps/web_frontend/src/components/SourceControlPanel.test.ts) exercise both file groups and the removal of the old Git window. [Pane integration tests](../../../packages/apps/web_frontend/src/components/PaneCardDiffPane.test.ts) check the read-only view in place of the terminal and the header controls. [Diff pane tests](../../../packages/apps/web_frontend/src/components/DiffPane.test.ts) cover the header, card details, selecting and saving **Side by side**, menu contents, refresh, file opening, and empty and error states with simulated desktop calls. The tests also check that the initial read waits for Git status. The display limit, persisted wrapping, and restoration across a desktop restart were checked in the implementation.

## 4. Historical placement

The first design discussed opening a Diff pane beside the terminal, replacing an existing Diff pane, and using the File view pane to open the file. The later new-Tab rule applies to both opening actions and preserves the original Tab layout. [Original Diff pane design](https://github.com/heidrun-org/heidrun_code/issues/885) · [File view design](https://github.com/heidrun-org/heidrun/issues/714) · [New Tab change](https://github.com/heidrun-org/heidrun_code/issues/1074).
