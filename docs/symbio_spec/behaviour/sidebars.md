# Sidebar navigation, Workspace list, and Clipboard behaviour

- Created: 28 November 2026
- Last updated: 3 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1155](https://github.com/heidrun-org/heidrun_code/issues/1155)

## 0. Introduction

### 0.1. Scope

These rules describe what happens when the developer uses the [Sidebar controls](../user_interface/sidebars.md). The [Sidebar conversion record](../migration_reference/sidebar_conversion.md) gives the sources and verification boundaries.

## 1. Sidebar navigation

Clicking the icon of the section already shown in an expanded sidebar collapses that sidebar. Clicking another icon shows its section, expanding the sidebar if needed. The first button of the Sidebar icon bar expands a collapsed sidebar to the section selected before collapse.

Opening a Sidebar section from elsewhere in the application expands its sidebar when needed and leaves the other sidebar alone. For example, Shift+Command+P pins selected text and opens the Clipboard sidebar section. Sidebar sections use their Sidebar icon bar. The Tab bar switches Tabs within the selected Workspace.

With a Herdr snapshot available, both Sidebar icon bars remain visible in normal mode. The Top bar has no button to hide a whole sidebar. Before the first snapshot, the window shows the offline view in the Viewport and only the left sidebar is available. Zen Mode hides both sidebars and their icon bars and keeps their saved visibility settings for when Zen Mode ends.

## 2. Workspace list in Needs you

The list shows all open Workspaces in the [shared Workspace order](workspaces.md#2-workspace-order-and-selection) and is absent when Herdr has none. Clicking a row selects that Workspace directly and leaves the Workspace Information card closed. Dragging a row changes the order in Herdr for both lists and leaves the selection unchanged. A short press is treated as a click.

When both lists are unfolded, the shared layout gives a short list only the height its contents need where space allows. A manual resize saves the Workspace section height when dragging ends or when resized with the keyboard. The height is restored when both sections are unfolded again and after restart, within the available space. Double-clicking the separator restores automatic sizing. Folding both sections leaves both headers at the top. An unfolded section takes the available height when the other section is folded or hidden.

**Show the workspaces** is on by default and applies immediately. With the switch off, the Needs you sidebar shows only the Agent section. **Hide the finished items after** controls how long finished entries remain visible. **Never** keeps finished entries from expiring.

## 3. Clipboard notes

A pinned note belongs to the Workspace in which the text was pinned. Heidrun Code saves the Workspace name with the note because a new Herdr session can assign different identifiers. The Clipboard sidebar section normally shows the selected Workspace’s notes. **All workspaces** shows every note, including notes from Workspaces that no longer exist. The icon count counts only the notes currently included in the list. Folding either section leaves the Workspace filter and selected Pane unchanged. The shared layout gives the available height to an unfolded section when the other section is folded and restores the previous share when both are unfolded again where space allows.

## 4. Chat image selection and refresh

The Clipboard sidebar section and the terminal image previews follow the Chat of the selected Pane. For Claude Code, Heidrun Code uses the Chat identifier from its status line. For Codex, Heidrun Code uses the Chat identifier reported for the selected Pane. A Codex Pane without a reported Chat has no thumbnails. These image views use Claude Code and Codex Chats.

A switch to another Chat reads that Chat’s images immediately. Status reports and coding agent state changes can trigger a reread, with at least two seconds between reads for the same Chat. During Codex work, Heidrun Code refreshes the thumbnails and terminal previews about every two seconds.

Claude Code uses the numbers recorded for pasted images. Removing an attachment before sending can leave gaps. Codex restarts the numbers for each message. A Codex message number counts only messages in the Chat with images. Images from tool output are excluded.

For Codex terminal previews, sent attachment labels are matched to the attachments starting at the end of the Chat. A mention in a reply refers to the preceding attachment with the same number. Issue detection excludes numbers in Chat attachment labels. Heidrun Code reads the images from the coding agent data layer and keeps no saved image copy.
