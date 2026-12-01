# Decision 000010: Highlights within a line in the Diff pane

- Created: 29 November 2026
- Last updated: 29 November 2026
- Status: Recorded human decision
- Related framing: [Decisions](../../README.md)
- Related issue: [issue 1182](https://github.com/heidrun-org/heidrun_code/issues/1182)
- Decision number: 000010
- History order: 10
- Decision date: 29 November 2026
- Outcome: Accepted
- Scope: Highlights within a line in the Diff pane
- Topics: diff_pane
- Source: [Feature request and comparison examples](https://github.com/heidrun-org/heidrun_code/issues/1182)
- Approval evidence: Jérôme Étienne requested the highlights and instructed Codex to implement issue 1182 in the same conversation.
- Affected specifications: [Comparison area](../../../user_interface/diff_pane.md#3-comparison-area)
- Related decisions: None recorded

## 0. Introduction

### 0.1. Purpose

Record how the Diff pane shows separate edits within a changed line.

## 1. Decision

The Diff pane highlights removed and added text within a paired line in **Diff** and **Side by side**, including with **Wrap lines** on. Each separate edit has its own stronger highlight over the existing line background.

## 2. Reason

The developer wanted to see both a folder name replacement and a separate path segment removal within the same line.

## 3. Effect on earlier decisions

No replacement recorded.

## 4. Unresolved conditions

None recorded.
