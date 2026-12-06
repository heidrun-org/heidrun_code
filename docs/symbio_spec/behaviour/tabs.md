# Tab creation, switching, and closing

- Created: 28 November 2026
- Last updated: 6 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1152](https://github.com/heidrun-org/heidrun_code/issues/1152), [issue 1226](https://github.com/heidrun-org/heidrun_code/issues/1226), [issue 1230](https://github.com/heidrun-org/heidrun_code/issues/1230)

## 0. Introduction

### 0.1. Scope

These rules apply to desktop [Tabs](../glossary/workspaces_tabs_and_panes.md#22-tab). See the [Tab bar controls](../user_interface/tabs.md), [Workspace command-line integration](workspaces.md#4-command-line-integration), and the [Tab conversion record](../migration_reference/tabs_conversion.md).

## 1. Opening a Tab

A plain click on the plus button or Command+T creates a Tab with the [default command](../user_interface/tabs.md#2-plus-button-and-settings). **Terminal** is the default and starts a shell. For a coding agent choice, the first Pane starts the chosen coding agent with its default model and without a starting prompt, and the Tab is named after the coding agent. The starting folder follows the [fixed Workspace folder rule](workspaces.md#1-fixed-workspace-folder).

Shift-click on the plus button or Command+Shift+T creates a terminal Tab regardless of the saved choice. Neither keyboard shortcut opens the **New pane** window. Choosing a command from the long-press list uses the chosen command for that Tab. Releasing at the end of the long press, pressing Escape, or clicking outside the list does not create a Tab. Escape and clicking outside dismiss the list.

## 2. Switching and retaining Panes

The first visit to a Tab loads its terminal Panes. For the rest of that Heidrun Code run, the Viewport keeps the Panes of visited Tabs in place and at their existing size, hiding those of other Tabs. Switching back reuses their terminals, so a Tab switch does not cause the terminal to go blank while Herdr redraws the screen. Closing a Pane or pinning it removes its terminal from that Tab’s Viewport.

In Zen Mode, switching Tabs keeps Zen Mode active and shows the last focused Pane for the selected Tab. Heidrun Code remembers the Pane separately for each Tab during the current Zen Mode run.

## 3. Closing a Tab

The desktop controls leave at least one Tab in each Workspace. An attempt to close the last Tab shows **You cannot close the last tab of a workspace.** immediately, without the **Ask before closing** confirmation.

The two Command+W presses must be within two seconds. A key held down does not count as the second press. The second press closes the entire selected Tab, including every Pane in it, subject to checks such as unsaved changes in a File view pane. The close button uses its confirmation dialog when **Ask before closing** is on.

After closing the selected Tab, use [Pane focus history](../glossary/pane_focus_history.md) to select the most recently focused surviving Pane in another Tab of the same Workspace, and select that Pane’s Tab. Skip all Panes in the closed Tab. When the history has no such Pane, select the Tab made active by Herdr. Closing a Tab that was not selected leaves the current selection in place.

## 4. Tab status icon

A Pane with a recognized coding agent supplies the icon in preference to a terminal. The status priority runs from blocked through working, done, and idle, with unknown last. For equal status, prefer the selected Pane, then the focused Pane, then the first Pane in Tab order. A Tab with no recognized coding agent uses the terminal icon.

## 5. Names from coding chats

A Tab with a single Codex or Claude Code Pane can use a short label when Heidrun Code knows the chat identifier. The Tab can have a default name or the name provided when opening the chat from Past chats. Heidrun Code saves the generated label with the chat identifier and the title it describes. Opening Heidrun Code or reopening a chat restores a matching label without asking for a summary. An existing title without a saved label keeps the stored Tab name. A title change observed while Heidrun Code is open, including after the developer uses `/rename`, starts a new summary request. Heidrun Code asks a background coding agent to summarize only the saved title, using a few short words and putting the most recognizable words first. The visible Tab name changes only when the summary is ready. While the request runs or when it fails, the Tab keeps its current name. Hovering over the Tab shows the full saved title. Turning off automatic naming returns the Tab to its stored name and stops new summary requests. The request leaves the active chat unchanged. A Tab uses its stored name when it has a custom name, has several coding agents, or has no specific saved chat title. See [issue 1226](https://github.com/heidrun-org/heidrun_code/issues/1226).
