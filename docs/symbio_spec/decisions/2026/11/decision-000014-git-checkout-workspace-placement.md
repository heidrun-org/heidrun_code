# Decision 000014: Placement of new Git checkout Workspaces

- Created: 30 November 2026
- Last updated: 30 November 2026
- Status: Recorded human decision
- Related framing: [Decisions](../../README.md)
- Related issue: [Issue 1194](https://github.com/heidrun-org/heidrun_code/issues/1194)
- Decision number: 000014
- History order: 14
- Decision date: 30 November 2026
- Outcome: Accepted
- Scope: New Workspaces opened from the Git worktree or submodule list in the Open workspace menu
- Topics: Workspace opening
- Source: [Issue 1194](https://github.com/heidrun-org/heidrun_code/issues/1194)
- Approval evidence: Jérôme Étienne requested the fix in the implementation conversation after confirming the placement rule for the issue.
- Affected specifications: [Opening from a Git worktree or submodule](../../../behaviour/workspace_opening.md#2-opening-from-a-git-worktree-or-submodule)
- Related decisions: None recorded.

## 0. Introduction

### 0.1. Purpose

Record where a newly opened Git worktree or submodule Workspace appears in the Workspace list.

## 1. Decision

Place each new Workspace directly below the Workspace that was active when the developer chose the Git worktree or submodule action. If the developer opens two new Workspaces from the same Workspace in succession, the second takes the position directly below the source.

## 2. Reason

The developer can find the Workspace they just opened next to the Workspace they opened it from.

## 3. Effect on earlier decisions

This adds a placement rule to the existing checkout opening behaviour. An already open Workspace keeps its position when the developer selects it from a checkout list.

## 4. Unresolved conditions

None recorded.
