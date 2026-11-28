# Launchers sidebar section and editing windows

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1155](https://github.com/heidrun-org/heidrun_code/issues/1155)

## 0. Introduction

### 0.1. Scope

This page describes the [Launchers sidebar section](../glossary/sidebars.md#25-launchers-sidebar-section) and its editing windows. See [Launcher behaviour](../behaviour/launchers.md) and the [Sidebar conversion record](../migration_reference/sidebar_conversion.md).

## 1. Launcher cards

User-level Launchers appear before Workspace-level Launchers, each group in its saved order. A user-level card shows **User level** next to its state, with the tooltip **This custom launcher shows in every workspace.** A Workspace-level card has no level label. The empty-list message applies when both levels have no Launchers.

The command palette and the Launchers screen of Heidrun Code Mobile use both levels in the same order. The count on the Sidebar icon bar includes running Launchers from both levels.

## 2. Reordering cards

Drag a card by pressing and moving the pointer, then release at the desired position in the same level. A line marks the drop position. A movement below five pixels counts as a click. A drag does not run or stop a Launcher. With a card button focused, Option+Up Arrow or Option+Down Arrow moves the card one place within its level. The tooltip tells the developer about these keys. See [Ordering and importing Launchers](../behaviour/launchers.md#2-ordering-and-importing-launchers).

## 3. Create and edit a custom Launcher

The **Create a custom launcher** and **Edit a custom launcher** windows show **Kind** and its choices first, then **Level** with **User** and **Workspace**, then **Name**, **Description**, and **Current work directory**, followed by fields for the selected kind.

The help under **Level** depends on the choice.

- **User** shows “The custom launcher shows in every workspace. A current work directory that is not empty is read from the root of each workspace.”
- **Workspace** shows “The custom launcher shows only in the workspace” followed by the selected Workspace name.

A new Launcher starts with **Workspace** selected every time. Editing shows the existing level and lets the developer change it. See [Changing level](../behaviour/launchers.md#3-changing-level) for when the move takes effect.
