# Decision 000015: Tab Explorer indicators

- Created: 30 November 2026
- Last updated: 30 November 2026
- Status: Recorded human decision
- Related framing: [Decisions](../../README.md)
- Related issue: [Issue 1195](https://github.com/heidrun-org/heidrun_code/issues/1195)
- Decision number: 000015
- History order: 15
- Decision date: 30 November 2026
- Outcome: Accepted
- Scope: The order and state of the indicators in Tab Explorer rows
- Topics: Tab Explorer
- Source: [Issue 1195](https://github.com/heidrun-org/heidrun_code/issues/1195)
- Approval evidence: Jérôme Étienne supplied a tab bar screenshot in the issue fix conversation, specified the row order, and requested implementation.
- Affected specifications: [Files controls](../../../user_interface/files.md#11-header-and-options), [Files behaviour](../../../behaviour/files.md#16-tab-explorer)
- Related decisions: [Decision 000011](decision-000011-tab-explorer.md)

## 0. Introduction

### 0.1. Purpose

Record the approved order and appearance of the indicators in Tab Explorer rows.

## 1. Decision

Show the activity dot, tab type icon, and tab name in that order on the left. On the right, show the voice input microphone when the tab bar shows the microphone for the same voice input state. Place the close button at the far right. Use the tab bar's activity dot appearance, colour, and animation, and its voice input microphone icon and colours. Update the indicators even when their tab is inactive.

## 2. Reason

The Tab Explorer row and tab bar entry show the same state for the same tab.

## 3. Effect on earlier decisions

This decision adds indicators and specifies their placement in the rows defined by [Decision 000011](decision-000011-tab-explorer.md).

## 4. Unresolved conditions

None recorded.
