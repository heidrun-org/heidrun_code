# Launcher levels, ordering, and starting folders

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1155](https://github.com/heidrun-org/heidrun_code/issues/1155)

## 0. Introduction

### 0.1. Scope

These rules apply to [Launchers](../glossary/sidebars.md#26-launcher) in the [Launchers sidebar section](../user_interface/launchers.md). The [Sidebar conversion record](../migration_reference/sidebar_conversion.md) records the original source and persistence details.

## 1. User and Workspace levels

A user-level Launcher is available in every Workspace and is saved to the developer’s local `launchers.json`. A Workspace-level Launcher is available only in the Workspace for its project and is shared through that project’s `.heidrun/config.json`. The desktop window reads the user-level file about once a second to pick up external changes.

Launchers in a Workspace require distinct identifiers across both levels. When creating a Launcher, choose an identifier unused in either level. If the user-level file cannot be read or is invalid, report the reason and block writes until it is valid again.

## 2. Ordering and importing Launchers

Display each level in its saved file order. A Launcher moves only within its level. A drop more than four pixels before the first card or after the last card of that level leaves the order unchanged. Dropping over the other level does not move the Launcher. Save a reorder immediately to that level’s file, preserving other keys in the project configuration. Keep the previous order if saving fails.

**Import launchers** excludes a detected command already present at either level.

## 3. Changing level

Use **Edit a custom launcher** to change a Launcher’s level. Save the Launcher at the end of the destination level before removing it from the original level. If saving to the destination fails, the Launcher stays at its original level. This order of writes prevents a failure from losing the Launcher.

## 4. Starting folder

Choose a folder within the selected Workspace’s repository. An empty **Current work directory** means the repository root. Save a user-level Launcher’s starting folder relative to the root so that it resolves from each Workspace’s own root.

If the folder does not exist when the developer runs a user-level Launcher, show an error naming the Launcher, folder, and Workspace. No Tab opens. A Launcher whose Tab is already open brings its Tab forward without this folder check. Workspace-level Launchers do not have this check.

## 5. Command line

The `launchers` group of `heidrun_code_ctrl` lists, adds, updates, and deletes Workspace-level Launchers only. It operates on the project configuration. This group does not read or write `launchers.json`. See the [command-line reference](../../../packages/auxiliary/heidrun_code_ctrl/README.md).
