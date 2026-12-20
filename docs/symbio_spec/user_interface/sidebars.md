# Sidebar controls, Needs you, and Clipboard

- Created: 28 November 2026
- Last updated: 20 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1155](https://github.com/heidrun-org/heidrun_code/issues/1155), [issue 1192](https://github.com/heidrun-org/heidrun_code/issues/1192), [issue 1270](https://github.com/heidrun-org/heidrun_code/issues/1270), [issue 1274](https://github.com/heidrun-org/heidrun_code/issues/1274), [issue 1277](https://github.com/heidrun-org/heidrun_code/issues/1277)

## 0. Introduction

### 0.1. Scope

This page describes desktop sidebar navigation, the Workspace list in the Needs you sidebar section, and the [Clipboard sidebar section](../glossary/sidebars.md#24-clipboard-sidebar-section). See [Sidebar behaviour](../behaviour/sidebars.md) and the [Sidebar conversion record](../migration_reference/sidebar_conversion.md).

## 1. Sidebar icon bars

Each sidebar shows one [Sidebar section](../glossary/sidebars.md#23-sidebar-section) at a time when expanded. Its [Sidebar icon bar](../glossary/sidebars.md#29-sidebar-icon-bar) is at the outside edge of the window. Both sides use the same vertical bar. Each section has an icon whose tooltip matches the title at the top of that section. Where a section has a count, the count appears in the upper right of the icon.

| Sidebar | Sections in order from top to bottom |
| --- | --- |
| Left sidebar | Workspace Explorer, Search in files, Launchers, Source Control, Git Log, Code hosting |
| Right sidebar | Needs you, Clipboard, Past chats, User activity |

The left side uses a folder, magnifying glass, play button, Git diamond for both Source Control and Git Log, and hosting service logo. Code hosting uses the GitHub or GitLab logo when known and a cloud while the hosting service is unknown. The right side uses a bell, note, chat bubble, and stopwatch.

The first button of each Sidebar icon bar collapses or expands that sidebar. Its arrow points toward the edge of the window when expanded and toward the Viewport when collapsed. Command+B toggles the left sidebar. Option+Command+B toggles the right sidebar.

An expanded sidebar shows the Sidebar icon bar and section content in one frame with a dividing line. Its width includes the Sidebar icon bar, with a minimum of 200 pixels on the left and 260 pixels on the right. The window layout limits the maximum width. A collapsed sidebar shows the 48 pixel Sidebar icon bar with no selected icon background and no resize handle. The gap beside the Viewport stays in place. See [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars).

## 2. Workspace list in Needs you

The fixed **Needs you** title sits above two folding sections. **Agent** contains the coding agent cards. **Workspace** contains one 40 pixel row for each Workspace. The sections use the shared collapsible layout, and each list scrolls independently below its header. A click anywhere on a header folds or unfolds its section. The header can also be activated with the keyboard. See [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) for the selected row, insets, and highlights.

Each row shows the same kind of status dot as the [Workspace Information card](workspaces.md#11-workspace-information-card), then the Workspace name. A recording Pane adds the recording icon after the name. The Git branch, when available, appears at the right in secondary text. It takes at most half the row. A long branch name ends with an ellipsis, and its tooltip gives the full name. The [Workspace Information card](workspaces.md#12-workspace-row-actions) holds the rename and close buttons.

When both sections are unfolded, drag the separator or focus it and press Up or Down to redistribute the height. The separator uses the shared full-width green highlight on hover, drag, and keyboard focus. Double-click the separator to restore automatic sizing. See [Workspace list behaviour](../behaviour/sidebars.md#2-workspace-list-in-needs-you) for the limits and saving.

### 2.1. Settings window

The **Sidebars** section uses the sidebar icon. Its headings are **Needs you**, **Past chats**, and **Source control**. Under **Needs you**, **Show the workspaces** is a switch with a help Information card. **Hide the finished items after** offers **5 min**, **15 min**, **1 h**, and **Never** as radio buttons.

## 3. Clipboard sidebar section

The fixed **Clipboard** title sits above two folding sections. The **More options** button at the right of the **Pinned Text** heading opens a menu with one setting, **All workspaces**. The setting shows a check mark when enabled. **Chat Images** sits below **Pinned Text**. Both headings stay visible when the lists scroll or are empty. Click a heading or activate it with the keyboard to fold its section. When both sections are unfolded, drag the divider or use the Up and Down arrow keys on it to redistribute the height. The icon count reflects the [visible notes](../behaviour/sidebars.md#3-clipboard-notes). See [Sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) for the title spacing.

The **Chat Images** thumbnails show the newest images first. A filled information icon (ⓘ) sits near the top-right corner of each thumbnail. The button background changes when the pointer hovers over it. The image details card opens on hover or keyboard focus. The card shows the original attachment number and, for Codex, the message number. When there is no associated Chat or the Chat has no images, the section shows a text message. See [Chat image selection and refresh](../behaviour/sidebars.md#4-chat-image-selection-and-refresh).

### 3.1. Big view

Click a thumbnail to open the same [Big view](../glossary/workspaces_tabs_and_panes.md#212-big-view) available from a terminal image preview. The whole image fits within 85 percent of the window width and height, preserves its proportions, and leaves room for the caption and controls. A solid, pill-shaped caption is centered below the image. Left and Right Arrow move to the previous and next image. Escape or a click on the surrounding backdrop closes the Big view. A click on the image or caption keeps it open.

### 3.2. Terminal image preview

The [Input image previews setting](text_detection.md#3-input-image-previews) controls underlining and previews for attachment labels in the selected terminal. After half a second over an underlined label, a dark preview of fixed width shows the image and its name. The preview opens above the label if there is room and below otherwise. The arrow points to the center of the label. Moving onto the preview keeps it open. Click the preview to open the Big view.


## 4. Git Log sidebar section

**Git Log** shows up to 50 recent commits reachable from the selected Workspace's current Git revision. Each row begins with a circular author avatar followed by the commit title. The relative time appears immediately after the commit title on the same line when both fit. If only the full commit title fits, the row hides the relative time. If the commit title is too long, the row shortens the commit title with an ellipsis at the right edge and hides the relative time. A person icon appears when the author has no available avatar. Selecting a commit opens an Information card to the right of the row with the date and time and the author beneath it. The author row shows the handle and avatar when the hosting service identifies an account, or the Git author name and a person icon. The header has actions to open the commit on its hosting service, copy the full commit identifier, and start a chat with the commit address. The header, full message, and changed files are separated by dividers. The **View changes** menu beside **Changed files** offers **List** and **Tree**, with **Expand All** and **Collapse All** available in Tree. List shows each file icon and name followed by its containing folder. Tree groups files into folders using the same order as [Source Control](source_control.md#2-change-groups-and-rows). Folders begin expanded when the Information card opens and can be folded individually. Git Log remembers its own view preference. Selecting a changed file opens a [Diff pane in the Viewport](../behaviour/diff_pane.md#1-opening-and-restoration) for that commit and keeps the Information card open with its current folder state. The comparison for a merge commit uses the first parent. For the first commit the comparison uses an empty tree. Reading Git Log leaves the Workspace files and Git state unchanged.
