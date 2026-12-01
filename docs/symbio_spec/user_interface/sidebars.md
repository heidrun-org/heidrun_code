# Sidebar controls, Needs you, and Clipboard

- Created: 28 November 2026
- Last updated: 29 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1155](https://github.com/heidrun-org/heidrun_code/issues/1155)

## 0. Introduction

### 0.1. Scope

This page describes desktop sidebar navigation, the Workspace list in the Needs you sidebar section, and the [Clipboard sidebar section](../glossary/sidebars.md#24-clipboard-sidebar-section). See [Sidebar behaviour](../behaviour/sidebars.md) and the [Sidebar conversion record](../migration_reference/sidebar_conversion.md).

## 1. Sidebar icon bars

Each sidebar shows one [Sidebar section](../glossary/sidebars.md#23-sidebar-section) at a time when expanded. Its [Sidebar icon bar](../glossary/sidebars.md#29-sidebar-icon-bar) is at the outside edge of the window. Both sides use the same vertical bar. Each section has an icon whose tooltip matches the title at the top of that section. Where a section has a count, the count appears in the upper right of the icon.

| Sidebar | Sections in order from top to bottom |
| --- | --- |
| Left sidebar | Workspace Explorer, Search in files, Launchers, Source control, Code hosting |
| Right sidebar | Needs you, Clipboard, Past chats, User activity |

The left side uses a folder, magnifying glass, play button, Git logo, and hosting service logo. Code hosting uses the GitHub or GitLab logo when known and a cloud while the hosting service is unknown. The right side uses a bell, note, chat bubble, and stopwatch.

The first button of each Sidebar icon bar collapses or expands that sidebar. Its arrow points toward the edge of the window when expanded and toward the Viewport when collapsed. Command+B toggles the left sidebar. Option+Command+B toggles the right sidebar.

An expanded sidebar shows the Sidebar icon bar and section content in one frame with a dividing line. Its width includes the Sidebar icon bar, with a minimum of 200 pixels on the left and 260 pixels on the right. The window layout limits the maximum width. A collapsed sidebar shows the 48 pixel Sidebar icon bar with no selected icon background and no resize handle. The gap beside the Viewport stays in place. See [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars).

## 2. Workspace list in Needs you

The Workspace list sits at the bottom of the Needs you sidebar section, below the coding agent cards. It has a resizable separator, a **Workspaces** title, and one 40 pixel row for each Workspace. If the cards do not fit, they scroll independently. If the rows do not fit, only the rows scroll within the list and the title stays visible. See [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) for the selected row, insets, and highlights.

Each row shows the same kind of status dot as the [Workspace Information card](workspaces.md#11-workspace-information-card), then the Workspace name. A recording Pane adds the recording icon after the name. The Git branch, when available, appears at the right in secondary text. It takes at most half the row. A long branch name ends with an ellipsis, and its tooltip gives the full name. The [Workspace Information card](workspaces.md#12-workspace-row-actions) holds the rename and close buttons.

Drag the separator upward to give the list more room. The separator uses the same resize appearance and tooltip as the outer resize handles, with a vertical resize cursor. Double-click to restore the default height. The separator is reachable from the keyboard. Up and Down Arrow resize by ten pixels, or by forty pixels with Shift. See [Workspace list behaviour](../behaviour/sidebars.md#2-workspace-list-in-needs-you) for the limits and saving.

### 2.1. Settings window

The **Sidebars** section uses the sidebar icon. Its headings are **Needs you**, **Past chats**, and **Source control**. Under **Needs you**, **Show the workspaces** is a switch with a help Information card. **Hide the finished items after** offers **5 min**, **15 min**, **1 h**, and **Never** as radio buttons.

## 3. Clipboard sidebar section

The Clipboard header contains the **Clipboard** title and the **All workspaces** switch to its right on the same line. The icon count reflects the [visible notes](../behaviour/sidebars.md#3-clipboard-notes). See [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) for the title spacing.

**Images of the chat** sits at the bottom, below the notes, even if there is space between them. The thumbnails follow Chat order, with the attachment number below each image. For Codex, the caption also gives the message number. When there is no associated Chat or the Chat has no images, the section shows a text message. See [Chat image selection and refresh](../behaviour/sidebars.md#4-chat-image-selection-and-refresh).

### 3.1. Big view

Click a thumbnail to open the same [Big view](../glossary/workspaces_tabs_and_panes.md#212-big-view) available from a terminal image preview. The whole image fits within 85 percent of the window width and height, preserves its proportions, and leaves room for the caption and controls. A solid, pill-shaped caption is centered below the image. Left and Right Arrow move to the previous and next image. Escape or a click on the surrounding backdrop closes the Big view. A click on the image or caption keeps it open.

### 3.2. Terminal image preview

The [Input image previews setting](text_detection.md#3-input-image-previews) controls underlining and previews for attachment labels in the selected terminal. After half a second over an underlined label, a dark preview of fixed width shows the image and its name. The preview opens above the label if there is room and below otherwise. The arrow points to the center of the label. Moving onto the preview keeps it open. Click the preview to open the Big view.
