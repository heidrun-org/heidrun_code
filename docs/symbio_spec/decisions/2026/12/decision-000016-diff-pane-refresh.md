# Decision 000016: Automatic Diff pane refresh

- Created: 10 December 2026
- Last updated: 10 December 2026
- Status: Recorded human decision
- Related framing: [Decisions](../../README.md)
- Related issue: [issue 1258](https://github.com/heidrun-org/heidrun_code/issues/1258)
- Decision number: 000016
- History order: 16
- Decision date: 10 December 2026
- Outcome: Accepted
- Scope: Refreshing an open Diff pane after its file changes on disk
- Topics: diff_pane
- Source: [Automatic refresh request](https://github.com/heidrun-org/heidrun_code/issues/1258)
- Approval evidence: Jérôme Étienne instructed Codex to fix issue 1258.
- Affected specifications: [Reading the comparison](../../../behaviour/diff_pane.md#2-reading-the-comparison)
- Related decisions: None recorded

## 0. Introduction

### 0.1. Purpose

Record when an open Diff pane refreshes its comparison.

## 1. Decision

When the file changes on disk, the open Diff pane updates the additions and deletions using the comparison already shown in the Tab. Another save after undoing an edit updates the same Diff pane again.

## 2. Reason

The developer wants to see the current changes without reopening the Tab or using Refresh after each save.

## 3. Effect on earlier decisions

No replacement recorded.

## 4. Unresolved conditions

None recorded.
