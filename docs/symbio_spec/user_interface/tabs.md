# Tab bar and new Tab controls

- Created: 28 November 2026
- Last updated: 6 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1152](https://github.com/heidrun-org/heidrun_code/issues/1152), [issue 1230](https://github.com/heidrun-org/heidrun_code/issues/1230)

## 0. Introduction

### 0.1. Scope

This page describes the [Tab bar](../glossary/workspaces_tabs_and_panes.md#26-tab-bar) and Settings controls for [Tabs](../glossary/workspaces_tabs_and_panes.md#22-tab). See [Tab behaviour](../behaviour/tabs.md) and the [Tab conversion record](../migration_reference/tabs_conversion.md).

## 1. Tab bar

The Tab bar is visible at the top of the Viewport, inside its border, in normal mode. It has one entry per Tab of the selected Workspace. The [Workspace status bar section](workspaces.md#1-workspace-status-bar-section) supplies the Workspace selector.

Each entry uses generous horizontal padding. Click anywhere on the entry, including its padding, to select its Tab and show that Tab’s Panes. The close button instead closes the Tab. A small terminal or coding agent icon sits between the status dot and the name. The icons are the Claude icon for Claude Code, the OpenAI icon for Codex, and the Google icon for Antigravity. See [Tab status icon](../behaviour/tabs.md#4-tab-status-icon) for which Pane supplies the icon. When a Pane records through voice input, the Tab shows a recording icon after its name.

While a Tab waits for a generated name, a small ring spins around its coding agent icon. The current label and the other controls keep their space. Hovering over the Tab says **Generating Tab name…**. With reduced motion, the ring stays still. It disappears when the request finishes.

The **Tabs** group in **Settings → General** contains **Automatically name coding agent Tabs** and **Maximum Tab width**. Automatic naming is on by default. The default maximum width is 320 layout pixels. Tabs can be as narrow as 170 pixels. Confirming a new width updates all Tabs and saves the choice. The names already displayed are used with the new width.

## 2. Plus button and Settings

The plus button follows the Tab entries. A plain click opens a Tab immediately. Holding the button for half a second opens a command list beneath it, using the appearance and long-press interaction of the Top bar Back button. The list starts with **Terminal**, followed by enabled coding agents in the order **Claude Code**, **Codex**, **Antigravity**. See [Opening a Tab](../behaviour/tabs.md#1-opening-a-tab) for shortcuts and how the command is chosen.

In the Settings window, under **Coding agents**, the **Default command of a new tab** heading has a Bootstrap 6 radio button group with **Terminal** and the available coding agent choices, with a help Information card beside the heading. **Antigravity** is available only when enabled in Settings.

## 3. Reordering and moving Panes

To reorder a Tab, press its entry, move the pointer, then release at the new position. A movement under five pixels is a click. Escape cancels the move. While dragging a Pane, hovering over a Tab selects that Tab immediately. Dropping the Pane on the plus button moves the Pane into a new Tab. See [Pane move appearance and placement](web_styling_layout.md#1-viewport-and-pane-controls).

## 4. Switching and closing

Option+Command+Left Arrow selects the previous Tab and Option+Command+Right Arrow selects the next Tab. Both shortcuts work in Zen Mode while the Tab bar is hidden.

The close button, Command+W, and the command palette use the same Tab closing action. Command+W requires two presses for the same selected Tab. The first press shows **Press ⌘W again to close this tab**. See [Closing a Tab](../behaviour/tabs.md#3-closing-a-tab) for timing, confirmation, and what happens next.
