# Workspace opening controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1145](https://github.com/heidrun-org/heidrun_code/issues/1145)

## 0. Introduction

### 0.1. Scope

These controls open a [Workspace](../glossary/workspaces_tabs_and_panes.md#11-workspace) in the desktop application. See [Workspace opening behaviour](../behaviour/workspace_opening.md) for when each action is available and what happens after selection. The [migration record](../migration_reference/workspace_opening_conversion.md) links to the source rules and the issues that established them.

## 1. Workspace status bar section

The [Workspace status bar section](../glossary/status_bar.md#15-workspace-status-bar-section) has an [Information card](../glossary/information_cards_and_text_detection.md#11-information-card) with one **Open workspace** row below the Workspace list. Selecting the row opens a folder picker. The **More workspace opening options** button at the far right opens a submenu above the row. The menu lists the actions in this order.

1. **Open workspace from folder** opens the same single-folder picker.
2. **Open workspace from this repo's worktrees** opens the Git worktree list.
3. **Open workspace from this repo's submodules** opens the Git submodule list.

When a Git opening action is [unavailable](../behaviour/workspace_opening.md#2-opening-from-a-git-worktree-or-submodule), the menu still shows the action in its disabled state, without a hover highlight or tooltip. See [Status bar appearance](../styling/sidebars_status_and_settings.md#2-status-bar) for the Information card cursor.

## 2. Git worktree and submodule lists

Both lists open in a centered window titled with the name of the menu action. The header has **Sort by**, a sort direction button, and a **Refresh** button. **Sort by** offers **Last commit**, **Created**, and **Name**, each in either direction. The window shows a loading message if the first read is still in progress when [the window appears](../behaviour/workspace_opening.md#21-reading-and-refreshing-the-list).

- A Git worktree row shows a folder icon, the branch name or **No branch (detached head)**, and the folder path. A separator divides adjacent rows.
- A Git submodule row shows the name and the path relative to the selected repository. A submodule without a checkout has a disabled opening action and an explanation that the submodule must be initialized first.
- Rows show folder creation time and latest commit time when available. An available row has a **Copy folder path** button in its top right corner. A check mark confirms a successful copy for two seconds.

## 3. File explorer sidebar section

The context menu of a row in the [File explorer sidebar section](../glossary/sidebars.md#11-file-explorer-sidebar-section) shows **Open as workspace** immediately after **Open with VS Code**. The command is enabled for a folder and stays visible and disabled for a file. See [opening the folder from the File explorer sidebar section](../behaviour/workspace_opening.md#3-opening-from-the-file-explorer-sidebar-section).
