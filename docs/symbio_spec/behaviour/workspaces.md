# Workspace folder, order, and selection

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1151](https://github.com/heidrun-org/heidrun_code/issues/1151)

## 0. Introduction

### 0.1. Scope

These rules apply to [Workspaces](../glossary/workspaces_tabs_and_panes.md#11-workspace) in the desktop window. See [Workspace selection and controls](../user_interface/workspaces.md), [Workspace opening behaviour](workspace_opening.md), and the [Workspace conversion record](../migration_reference/workspace_conversion.md).

## 1. Fixed Workspace folder

The [Workspace folder](../glossary/workspaces_tabs_and_panes.md#21-workspace-folder) is saved by Herdr session and Workspace identifier, separately from Pane folders, and survives restarts. Features for the whole Workspace use this folder or its repository. The same rules apply outside Git repositories. When an application creation action supplies no folder, it uses the absolute path to the developer’s home folder.

For an existing Workspace, use the saved folder first. If none is saved, use the absolute creation folder reported by the command line, or the Git worktree checkout folder reported by Herdr. Save the resolved folder once. Later changes to the creation information leave the saved folder in place. Closing a Workspace clears its saved folder record, including a close from the command line. If Herdr reuses the Workspace identifier, the new Workspace gets its own folder.

When no source gives the original folder, ask the developer to recover the original folder once. Existing Pane folders are never adopted. Wait for the choice before creating Panes. Commands in existing Panes remain available.

New terminals, coding agents, resumed Chats, and commands started in new Panes use the Workspace folder. Guards check the folder where a command will start. For an existing Pane, Guards use the actual Pane folder. Launchers keep their [configured starting folders](launchers.md#4-starting-folder). See the original [fixed Workspace folder request](https://github.com/heidrun-org/heidrun/issues/724).

## 2. Workspace order and selection

The Workspace Information card, the Workspace list in the Needs you sidebar section, and the Workspace selection shortcuts use the same order, by Workspace number in Herdr. Starting, blocking, finishing, or stopping a coding agent leaves the order unchanged. The developer can move a Workspace by drag and drop, with the keyboard, or from command search. See the [Workspace order request](https://github.com/heidrun-org/heidrun/issues/417).

One Workspace is selected at a time when any are open. Heidrun Code saves the Workspace selection. At the next start, it restores that Workspace with its most recently selected Tab and Pane if they still exist. If the saved Workspace is gone, use the Workspace focused in Herdr, or the first Workspace when Herdr has none focused.

In Zen Mode, choosing another Workspace keeps Zen Mode active and shows the last focused Pane of the selected Tab in the new Workspace.

## 3. Status indicators

A Workspace row shows the status of that Workspace’s coding agents, with a hollow ring when the Workspace has no coding agent. The Workspace status bar section gives priority to other Workspaces that have a blocked coding agent or finished work still shown in the Needs you sidebar section, in that order. Otherwise the section’s status dot represents the selected Workspace.

## 4. Command-line integration

The `heidrun_code_ctrl` command groups for Workspaces, Tabs, and Panes act on a running Herdr session. Herdr supplies the session state. The command-line tool does not contact the Heidrun Code window directly or start a server. Closing a Workspace, Tab, or Pane that contains a coding agent requires `--force`. See the [command-line reference](../../../packages/auxiliary/heidrun_code_ctrl/README.md) and the [integration details](../migration_reference/workspace_conversion.md#22-command-line-routing-and-refresh).

An explicit Workspace focus event from Herdr selects the requested Workspace even if Herdr’s focus did not change. A fresh command-line focus request can also select a Workspace on its own. A command that creates or focuses a Tab or splits or focuses a Pane can identify a Pane in the request, which selects that Pane, its Tab, and its Workspace. The accompanying Workspace focus event keeps that Pane selected. If the request has no Pane or the requested Pane is unavailable in the Workspace, the request selects only the Workspace. A later Workspace-only request cannot reuse a Pane from an earlier request. Repeated request values, ordinary refreshes, and already saved request values at startup leave the developer’s selection in place.

The window reads the Herdr snapshot at startup, after pushed events, when Herdr connects or reports missed events, and after actions in the window that change the snapshot. The snapshot has no periodic read. Codex usage has a separate ten-second read because Codex writes the usage outside Heidrun Code and sends no event for the change.
