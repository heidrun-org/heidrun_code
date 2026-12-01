# Workspace selection and controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1151](https://github.com/heidrun-org/heidrun_code/issues/1151)

## 0. Introduction

### 0.1. Scope

Use these controls to select, rename, move, and close a [Workspace](../glossary/workspaces_tabs_and_panes.md#11-workspace). See [Workspace opening controls](workspace_opening.md) for opening paths, [Workspace behaviour](../behaviour/workspaces.md) for folder and selection rules, and the [Workspace conversion record](../migration_reference/workspace_conversion.md) for source evidence.

## 1. Workspace status bar section

The [Workspace status bar section](../glossary/status_bar.md#15-workspace-status-bar-section) is the first section at the left end of the Status bar. A status dot is always visible before the name of the selected Workspace. Click the section to open the **Workspace** Information card above it. Hover alone leaves the card closed. See [Status bar appearance](../styling/sidebars_status_and_settings.md#2-status-bar) for shared spacing and the active appearance.

### 1.1. Workspace Information card

The card is 648 pixels wide when space allows and fits within a narrower window. It uses the space above the Status bar. The details give the selected Workspace folder, Git branch, and repository. A folder path stays on one line. If the path does not fit, it scrolls to its end while the pointer is over the card and returns to its start when the pointer leaves.

The folder, Git branch, and repository address have copy buttons when available. The web address of the Git remote named `origin` opens in the browser and leaves the card open. With no Git remote, the card says **No repository** and has no repository link.

The Workspace list is below the details. Each row shows a status dot followed by the Workspace name. An available Git branch appears to the right in smaller, muted text. After half a second of hover, an Information card tooltip opens beside the row with an arrow at the bottom left. The Workspace name is the tooltip heading. The tooltip shows the Git branch and full folder path, with wrapping for long paths.

Workspace rows, detail rows, and opening actions are at least 32 pixels tall. Workspace rows have four pixels between them so highlights do not touch. Keep detail rows and opening actions adjacent within their groups, with compact spacing around the heading and between groups. The Workspace list scrolls above the separator when the available height runs out. The primary opening row stays below the list and the submenu stays reachable by pointer and keyboard. See [Workspace opening options](workspace_opening.md#1-workspace-status-bar-section) for current labels and placement.

### 1.2. Workspace row actions

Clicking a Workspace row selects that Workspace and closes the card. Drag a row to move the Workspace. A short press can still select the Workspace as a click. On hover or keyboard focus within the row, the rename and close buttons appear over the branch without shifting the row, and the row stays highlighted over either button. Rename closes the card and puts a text field in place of the name in the Status bar. Double-clicking the Status bar section leaves the name unchanged.

A Workspace with a Pane recording through voice input shows a recording icon after its name. The [Needs you Workspace list](sidebars.md#2-workspace-list-in-needs-you) offers selection and reordering in the same order. The Information card supplies the rename and close buttons.

## 2. Shortcuts and command search

Use Command+K to open command search. Command with a digit from 1 to 9 selects a Workspace by its position. Shift+Option+Command+Up Arrow or Down Arrow moves the selected Workspace one place. Option+Command+Up Arrow and Option+Command+Down Arrow select the previous or next Workspace. Command search and the Workspace shortcuts stay available in Zen Mode while the Top bar, sidebars, and Status bar are hidden. See [Workspace order and selection](../behaviour/workspaces.md#2-workspace-order-and-selection).

## 3. Missing Workspace folder

A Workspace whose original folder is unknown shows a notice with a button to choose the original folder. The notice stays available until a folder is saved. See [Fixed Workspace folder](../behaviour/workspaces.md#1-fixed-workspace-folder).
