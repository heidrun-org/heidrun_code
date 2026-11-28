# Desktop window

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1162](https://github.com/heidrun-org/heidrun_code/issues/1162)

## 0. Introduction

### 0.1. Layout and controls

The main window layout, compact display of text and time, the Status bar, the macOS status item, and the notices and controls shown at startup are traced in the [Window conversion record](../migration_reference/window_conversion.md).

## 1. Main window layout

The left sidebar, [Viewport](../glossary/workspaces_tabs_and_panes.md#27-viewport), and right sidebar sit across the window in matching frames. The Viewport contains the Tab bar above the selected Tab's Panes and the column of Pinned panes. Panes use the [shared Pane appearance](../styling/panes_and_composition_bar.md). Give the Viewport the most space for reading and writing. Keep frequent controls visible and open infrequent controls only when needed.

Drag either expanded sidebar's handle to resize it. Neither sidebar has a fixed maximum. The handle stops widening the sidebar when the space reserved for the main Panes, excluding Pinned panes, reaches 400 pixels. The 5 pixel gap between each sidebar and the Viewport contains the handle when expanded and stays empty when collapsed. [Sidebar width request](https://github.com/heidrun-org/heidrun/issues/371) · [Gap request](https://github.com/heidrun-org/heidrun/issues/323).

The [Top bar](../glossary/pane_focus_history.md#11-top-bar) is 43 pixels high. The top controls have 9 pixels of clearance above them and below them to the first Tab and the first sidebar icon buttons. The 30 pixel Back and Forward buttons sit in that order immediately to the left of the search button and match the theme button's height. [Top bar spacing request](https://github.com/heidrun-org/heidrun/issues/315) · [Pane focus history request](https://github.com/heidrun-org/heidrun/issues/380).

The search button shows the selected Workspace name on one line, with an ellipsis when the name does not fit and the full name on hover. The other controls keep their space. Switching or renaming the Workspace updates the name. Changes to the selected Tab, Pane, or terminal folder leave the name as it was. With no selected Workspace available, the button says **Search, run a command…**. Clicking anywhere on the button opens command search. [Workspace name request](https://github.com/heidrun-org/heidrun/issues/752).

## 2. Zen Mode and keyboard shortcuts

Zen Mode fills the window content with one Pane and hides the Top bar, Tab bar, sidebars, sidebar icon bars, and Status bar. The window stays in its current macOS virtual space. Normal layout returns when Zen Mode ends. The following shortcuts work in both layouts.

| Shortcut | Action |
| --- | --- |
| Option + Command + Left Arrow or Right Arrow | Select the previous or next Tab. |
| Option + Command + Up Arrow or Down Arrow | Select the previous or next Workspace. |
| Command + 1 through Command + 9 | Select a Workspace by position. |
| Command + K | Open command search. |
| Command + [ or Command + ] | Go back or forward in Pane focus history. |

[Keyboard handling](../../../packages/apps/web_frontend/src/App.vue) · [Zen Mode state](../../../packages/apps/web_frontend/src/stores/zen_mode.ts).

## 3. Compact text and abbreviated times

Show paths and other compact text marked for single-line display without wrapping or breaking words. A scrolling line clips at its edge when the text is too long and moves sideways on hover, as the folder path does in the Workspace Information card. The Git branch picker uses the one-line ellipsis treatment for branch names and commit details. [Workspace path request](https://github.com/heidrun-org/heidrun/issues/303) · [Branch picker](../../../packages/apps/web_frontend/src/components/GitBranchPicker.vue).

Where Heidrun Code displays a time relative to now, such as **Just now**, **3 min ago**, or **2 days ago**, put a small circled question mark immediately after the time. Hovering over the mark shows the exact date, weekday, and time. The rule applies in sidebars, windows, dialogs, and Information cards, including dates shown for a chat. [Abbreviated time request](https://github.com/heidrun-org/heidrun/issues/499).

## 4. Status bar and macOS status item

### 4.1. Status bar

The [Status bar](../glossary/status_bar.md) spans the bottom of the normal window. Its sections include the selected Workspace, coding agent quota usage, the [Git branch section](git_branch_status.md), and the Herdr connection. Open a section's Information card above the section by clicking its control. The Workspace actions are in [Workspace opening](workspace_opening.md#1-workspace-status-bar-section). Hover and open states, separators, and quota rings follow [Status bar appearance](../styling/sidebars_status_and_settings.md#2-status-bar). The usual Information card width is 340 pixels. Quota Information cards are 408 pixels wide and the Workspace Information card uses 648 pixels, limited by the window. [Quota card request](https://github.com/heidrun-org/heidrun/issues/290) · [Workspace card width request](https://github.com/heidrun-org/heidrun_code/issues/1066).

Quota figures for Claude Code, Codex, or Antigravity appear only when **Quota monitoring** and the matching coding agent are enabled in **Coding agents** in the Settings window. When Claude Code is enabled and quota monitoring is on but no Claude Code report has arrived, the Status bar says **Claude quota: unspecified** to indicate that the value is unknown. Quota monitoring is controlled in Settings and also controls the Claude Code status line integration. The Status bar does not show counts of Blocked, Finished, or Working coding agents. See [status meaning and priority](../../architecture/status_dot.md). [Quota setting request](https://github.com/heidrun-org/heidrun/issues/694).

### 4.2. macOS status item

The macOS menu bar status item shows the application icon and three compact discs, with the order **Blocked**, **Finished**, **Working**. Empty discs have the same grey interior and a thicker outline in red, green, or violet respectively. The dots for agents in the menu use the same status colors, including violet for Working for visibility on the macOS menu bar. Keep the image narrow so it can fit beside the camera notch. Quota figures remain in the window. [Status item request](https://github.com/heidrun-org/heidrun/issues/311) · [Working color request](https://github.com/heidrun-org/heidrun/issues/313).

Click the item to open the menu. The tooltip names the application. The first entry is **Open Heidrun Code** or **Open Heidrun Code Development**, followed by the three sections in disc order, with no separator after the last section. Clicking the first entry or a section title opens the window. Clicking an agent opens the window and selects that agent's Pane. The section titles use normal enabled menu text and macOS hover highlighting. Empty sections show the disabled grey **None** entry. [Menu title request](https://github.com/heidrun-org/heidrun/issues/293) · [Native menu implementation](../../../packages/apps/desktop_tauri/src/status_item.rs).

An optional [activity diagnostic](../migration_reference/window_conversion.md#22-startup-and-status-item-implementation) fades the application icon while the main window is not in front or five seconds have passed without keyboard or mouse activity. The diagnostic is off by default. [Activity diagnostic request](https://github.com/heidrun-org/heidrun/issues/440).

## 5. Startup notices and sound controls

The splash screen includes a sound button at the bottom right. Clicking the sound button leaves the splash screen open. The missing programs notice, when needed, appears beneath the splash screen. It names each affected program, indicates whether it is required or optional, and shows the install command or asks for a Herdr update. **Continue** dismisses the notice. [Startup behaviour](../behaviour/desktop_startup.md#3-splash-screen-and-missing-programs).

The splash screen, About window, and the smiley beside the joke in an empty Tab can play the [goat sounds](../behaviour/desktop_startup.md#4-goat-sounds). The switch **Enable goat sound** is in **General** in the Settings window. The About window credits the sound author and links to the source.
