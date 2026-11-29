# Decision 000011: Tab Explorer

- Created: 29 November 2026
- Last updated: 29 November 2026
- Status: Recorded human decision
- Related framing: [Decisions](../../README.md)
- Related issue: [Issue 1144](https://github.com/heidrun-org/heidrun_code/issues/1144)
- Decision number: 000011
- History order: 11
- Decision date: 29 November 2026
- Outcome: Accepted
- Scope: Tab Explorer and File explorer controls
- Topics: Tab Explorer
- Source: [Issue 1144](https://github.com/heidrun-org/heidrun_code/issues/1144)
- Approval evidence: Jérôme Étienne specified the Tab Explorer name and close controls in the issue conversation and requested implementation of [issue 1144](https://github.com/heidrun-org/heidrun_code/issues/1144).
- Affected specifications: [Files controls](../../../user_interface/files.md#11-header-and-options), [Files behaviour](../../../behaviour/files.md#16-tab-explorer)
- Related decisions: [Decision 000007](decision-000007-file-explorer-sidebar-section.md)

## 0. Introduction

### 0.1. Purpose

Record the approved controls for returning to and closing open tabs.

## 1. Decision

Add Tab Explorer above File explorer, with independent expand and collapse controls for both sections. Tab Explorer shows one row per open tab in the selected Workspace. Each row can activate or close its tab. The right side of the Tab Explorer header has a Close All button that follows the existing tab close safeguards.

## 2. Reason

A list of open tabs makes it possible to return to them directly from the sidebar.

## 3. Effect on earlier decisions

The controls extend the File explorer sidebar section defined by [Decision 000007](decision-000007-file-explorer-sidebar-section.md).

## 4. Unresolved conditions

None recorded.
