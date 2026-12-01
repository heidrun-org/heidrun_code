# Workspace opening behaviour

- Created: 28 November 2026
- Last updated: 30 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1145](https://github.com/heidrun-org/heidrun_code/issues/1145)

## 0. Introduction

### 0.1. Scope

These rules cover opening a [Workspace](../glossary/workspaces_tabs_and_panes.md#11-workspace) from the [Workspace opening controls](../user_interface/workspace_opening.md). The [migration record](../migration_reference/workspace_opening_conversion.md) links to the original requests and test evidence.

## 1. Opening from the folder picker

Choosing a folder creates a Workspace named after that folder. Heidrun Code selects the new Workspace, its first [Tab](../glossary/workspaces_tabs_and_panes.md#22-tab), and its first [Pane](../glossary/workspaces_tabs_and_panes.md#13-pane) as soon as the Workspace is created. The Workspace starts with one Tab. Cancelling the folder picker leaves the existing Workspace selection in place.

The first Pane uses **Default command of a new tab**, the same setting used by a plain click on the [Tab bar](../glossary/workspaces_tabs_and_panes.md#26-tab-bar) plus button. With **Terminal**, the first Pane runs the shell started in the chosen folder. With **Claude Code**, **Codex**, or **Antigravity**, Heidrun Code starts the configured coding agent in that Pane and renames the first Tab for the coding agent. See the original [Workspace creation request](https://github.com/heidrun-org/heidrun_code/issues/379) and [Antigravity setting request](https://github.com/heidrun-org/heidrun_code/issues/688).

## 2. Opening from a Git worktree or submodule

Both actions require a selected Workspace with a Git repository root. The [Git worktree](../glossary/workspaces_tabs_and_panes.md#12-git-worktree) list includes the main checkout and all linked worktrees whose folders still exist. The Git submodule list includes the direct submodules of the selected repository. A submodule without a checkout cannot be opened.

Selecting an available list entry selects the existing Workspace for the same folder when one is already open. Otherwise, Heidrun Code opens and selects a new Workspace for the chosen folder. See the original [Git worktree request](https://github.com/heidrun-org/heidrun_code/issues/685) and [Git submodule request](https://github.com/heidrun-org/heidrun_code/issues/1115).

Heidrun Code places the new Workspace immediately below the Workspace that was active when the developer chose the menu action. Choosing a checkout whose Workspace is already open keeps the existing Workspace in its current position. See [Decision 000014](../decisions/2026/11/decision-000014-git-checkout-workspace-placement.md).

### 2.1. Reading and refreshing the list

Heidrun Code reads the list each time the action is chosen. If the first read finishes within half a second, the window opens with the result. If the read takes longer, the window opens after half a second and shows the loading state until the read finishes. During a refresh, any existing rows stay visible until the updated list is ready.

## 3. Opening from File explorer

**Open as workspace** opens and selects a Workspace for the folder whose context menu the developer opened, including when the folder is a Git worktree. A file row cannot open a Workspace. See the original [File explorer sidebar section request](https://github.com/heidrun-org/heidrun_code/issues/1131).
