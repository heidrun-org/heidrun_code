# Pane behaviour

- Created: 28 November 2026
- Last updated: 3 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1153](https://github.com/heidrun-org/heidrun_code/issues/1153)

## 0. Introduction

### 0.1. Scope

See the [Pane definition](../glossary/workspaces_tabs_and_panes.md#13-pane), [Pane layout and controls](../user_interface/panes.md), and the [conversion record](../migration_reference/pane_controls_conversion.md).

## 1. Focus, splitting, and pinning

Clicking a Pane gives the Pane keyboard focus. Clicking a Pinned pane gives the Pinned pane focus while the current Tab stays selected. [Pane header](../../../packages/apps/web_frontend/src/components/PaneCard.vue).

A plain click on a split button, the split shortcuts, or the matching command palette commands start **Default command of a new tab** in the new Pane. If the command is a coding agent, Heidrun Code starts a free coding agent as with the Tab bar plus button and keeps the Tab name. A Shift-click on a split button starts a terminal regardless of that setting. See [the default command setting](workspace_opening.md#1-opening-from-the-folder-picker). [Split rules](https://github.com/heidrun-org/heidrun/issues/465) · [Coding agent default](https://github.com/heidrun-org/heidrun/issues/688) · [New Pane tests](../../../packages/apps/web_frontend/src/stores/new_pane.test.ts).

Pinning a Pane places the Pane in the Column of pinned panes. The column shows all Pinned panes, including those from the selected Tab and other Workspaces. Switching Tabs or Workspaces changes the Panes in the grid while the column and its width stay the same. Unpinning removes the Pane from the column and leaves its terminal or coding agent running. [Pinned panes](../../../packages/apps/web_frontend/src/stores/pinned_panes.ts).

## 2. Zen Mode

Zen Mode preserves positions, split sizes, pins, and the Composition bar. Closing the visible Pane exits Zen Mode. Heidrun Code starts in normal mode, and entering Zen Mode keeps the macOS window in its current window mode. [Zen Mode request](https://github.com/heidrun-org/heidrun_code/issues/1110) · [Zen Mode state](../../../packages/apps/web_frontend/src/stores/zen_mode.ts).

## 3. Moving a Pane

A press that moves less than 5 pixels remains a click. Escape cancels the move. Releasing over the dragged Pane or outside a destination does not move the Pane. Zen Mode does not start a drag. A move keeps the terminal or coding agent running and, on success, focuses the moved Pane in its new place. Herdr closes the Tab when the move takes away its last Pane. [Pane move tests](../../../packages/apps/web_frontend/src/stores/pane_move.test.ts).

Dropping on the Tab bar plus button creates and selects a Tab containing only the moved Pane. The move starts no default command. If the Pane is alone in the source Tab, the plus button shows no drop highlight and dropping there has no effect. A failed move shows **The pane did not move** and the reason returned by Herdr. [New Tab drop request](https://github.com/heidrun-org/heidrun/issues/825) · [Move implementation](../../../packages/apps/web_frontend/src/stores/pane_move.ts).

## 4. Pane focus history

One [Pane focus history](../glossary/pane_focus_history.md#12-pane-focus-history) covers all Panes in the window, across Tabs and Workspaces, with one current entry. The history lives in memory and starts empty on launch. The history follows changes to the Pane with the keyboard, such as a click, a Tab or Workspace selection, or opening a Pane from search or a Needs you card. A Pane ordinarily enters the history after 500 milliseconds of focus. Before moving Back, Forward, or to a list entry, Heidrun Code records the current focus immediately so the move can return to that Pane. [Focus history request](https://github.com/heidrun-org/heidrun/issues/380) · [Focus history tests](../../../packages/apps/web_frontend/src/stores/pane_focus_history.test.ts).

Focusing the current entry again leaves the history unchanged. Recording a different Pane after moving back removes the forward entries. At most 50 entries are kept, with the oldest removed first. Closing a Pane removes all its entries and combines adjacent entries for the same Pane. If the current entry disappears, the nearest earlier entry becomes current, or the first remaining entry if there is no earlier entry. [History rules and tests](../../../packages/apps/web_frontend/src/lib/pane_focus_history.test.ts).

Moving through the history focuses an existing Pane without changing the Pane or the layout. Heidrun Code selects the Pane's Workspace and Tab when needed. A Pinned pane takes focus in the column without leaving the selected Tab. When the selected Tab closes, the history offers a Pane still open in another Tab of the same Workspace. The search begins at the current entry and goes backward. If there is no match, the search goes forward from the entry after the current one. If there is still no match, Heidrun Code uses Herdr's active Tab for the Workspace or the first remaining Tab. [Tab close rule](https://github.com/heidrun-org/heidrun_code/issues/862) · [Tab close tests](../../../packages/apps/web_frontend/src/stores/session_tab_close_focus.test.ts).

## 5. Starting Codex

For a new Tab, a resumed Chat, or a Launcher whose command starts with `codex`, Heidrun Code writes the plain launch command to the terminal, for example `codex` or `codex resume '<session identifier>'`. Heidrun Code writes no separate setup line before the command. See the [review question about reporting theme colors](../migration_reference/pane_controls_conversion.md#32-reporting-terminal-theme-colors-to-codex). [Plain Codex command](https://github.com/heidrun-org/heidrun/issues/791) · [Plain command tests](../../../packages/apps/web_frontend/src/stores/agents_codex_plain_command.test.ts).

## 6. Needs you and Pane status

The Needs you sidebar section shows one card per Pane with a coding agent that is Blocked, has a detected question, or is Finished. Blocked cards come first, then questions, then Finished cards. Use a card to select or pin its Pane, hide the card, or answer a Blocked agent through the available choices. Hiding a Blocked card hides the card until the next status change and does not answer the agent. A detected question stays until it is answered or hidden. [Needs you cards](../../../packages/apps/web_frontend/src/components/ToHandlePanel.vue) · [Card selection and status ordering](../../../packages/apps/web_frontend/src/stores/session.ts).

Hiding a Finished card or selecting its Pane acknowledges that completion and changes the displayed Pane status to Idle. Tab, Workspace, and application indicators then reflect the remaining Pane statuses. Acknowledgement itself leaves Herdr focus in place. A Finished status also becomes Idle when its configured delay expires, unless the delay is set to **Never** or a detected question is still present. The default is 15 minutes. Each completion has its own delay, so a previous completion or delay cannot replace a newer Working or Blocked status. [Finished status tests](../../../packages/apps/web_frontend/src/stores/session_finished_status.test.ts).

The **Workspace** section below **Agent** is controlled by `showWorkspacesInNeedsYou`, on by default. [Workspace list request](https://github.com/heidrun-org/heidrun/issues/417) · [Sidebar setting](../../../packages/apps/web_frontend/src/components/settings/SettingsSidebarsSection.vue).

## 7. Copying terminal text

Copy first writes the text displayed in the selection, so an immediate paste has the selected text. When Herdr can confirm the original text of those cells, the original replaces the first copy. Original text joins visual line wraps and preserves explicit line breaks. Copying does not estimate line breaks from the display width.

The selection belongs to the currently visible terminal rows, including older output reached by scrolling. Heidrun Code checks that those rows match the rows Herdr sees. Herdr validates the content revision. Heidrun Code also checks that the returned text matches the selected text apart from spacing and line breaks.

If output, scrolling, size, or selection changes while the original text is read, or if the selected cells cannot be verified, the clipboard keeps the initial displayed text. A different selection made during the operation stays selected. A newer copy keeps its clipboard result. [Original copy request](https://github.com/heidrun-org/heidrun/issues/803) · [Selection and context menu request](https://github.com/heidrun-org/heidrun/issues/805)
