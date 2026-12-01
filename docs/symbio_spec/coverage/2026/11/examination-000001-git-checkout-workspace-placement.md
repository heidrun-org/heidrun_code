# Examination 000001: Git checkout Workspace placement

- Created: 30 November 2026
- Last updated: 30 November 2026
- Status: Recorded examination
- Related framing: [Coverage](../../README.md)
- Related issue: [Issue 1194](https://github.com/heidrun-org/heidrun_code/issues/1194)
- Examination number: 000001
- History order: 1
- Examination date: 30 November 2026
- Topics: Workspace opening

## 0. Introduction

### 0.1. Purpose and scope

Verify the implementation of [Decision 000014](../../../decisions/2026/11/decision-000014-git-checkout-workspace-placement.md) for the two [Git checkout opening actions](../../../behaviour/workspace_opening.md#2-opening-from-a-git-worktree-or-submodule). The examination covers the worktree and submodule opening paths and reuse of an already open checkout. Other Workspace opening paths are outside this examination.

## 1. Revision and methods

The uncommitted issue worktree on macOS uses [the base revision](https://github.com/heidrun-org/heidrun_code/commit/02407f2eb9820b667cb11e5bd0148c1138e420a7). The specification and tests were examined in the same worktree.

Before implementation, the verified Heidrun Code Development session tested a real Herdr `workspace.create` followed by `workspace.move` with insert index 1. The Workspace identifiers and order from the inspected responses were:

```text
Before move [{"workspace_id": "w1", "number": 1, "label": "Source workspace"}, {"workspace_id": "w2", "number": 2, "label": "Unrelated workspace"}, {"workspace_id": "w3", "number": 3, "label": "New checkout workspace"}]
After move [{"workspace_id": "w1", "number": 1, "label": "Source workspace"}, {"workspace_id": "w3", "number": 2, "label": "New checkout workspace"}, {"workspace_id": "w2", "number": 3, "label": "Unrelated workspace"}]
```

## 2. Results and limits

The [Workspace status bar section tests](../../../../../packages/apps/web_frontend/src/components/WorkspaceStatusSummary.test.ts) use simulated Herdr responses to exercise both menu actions, a Workspace selection change while each list is open, and the final Workspace order. The [Workspace folder component tests](../../../../../packages/apps/web_frontend/src/components/workspace_folder_components.test.ts) check that an already open checkout is selected without creating another Workspace.

```text
Focused frontend run
Test Files  4 passed (4)
Tests       91 passed (91)

Full frontend run
Test Files  302 passed (302)
Tests       4460 passed (4460)

Frontend build
✓ 940 modules transformed.
✓ built in 14.45s
```

The Herdr check exercised the underlying move with existing Workspaces. The tests exercised both application controls with simulated Herdr responses. Clicking through both controls in the native window remains part of the Issue Fix Review. No software difference was found in the checks performed.

## 3. Related examinations

None recorded.
