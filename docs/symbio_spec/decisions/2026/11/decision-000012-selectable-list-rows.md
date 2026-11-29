# Decision 000012: Selectable list rows

- Created: 29 November 2026
- Last updated: 29 November 2026
- Status: Recorded human decision
- Related framing: [Decisions](../../README.md)
- Related issue: [Issue 1144](https://github.com/heidrun-org/heidrun_code/issues/1144)
- Decision number: 000012
- History order: 12
- Decision date: 29 November 2026
- Outcome: Accepted
- Scope: Desktop selectable-list appearance
- Topics: Selectable list rows
- Source: [Tab Explorer review](https://github.com/heidrun-org/heidrun_code/issues/1144)
- Approval evidence: Jérôme Étienne approved the Tab Explorer hover color in light and dark themes and requested one shared styling rule for selectable lists.
- Affected specifications: [Selectable list rows](../../../styling/shared_appearance.md#6-selectable-list-rows)
- Related decisions: [Decision 000011](decision-000011-tab-explorer.md)

## 0. Introduction

### 0.1. Purpose

Record the decision to share selectable-row colors across Heidrun Code.

## 1. Decision

Use the hover and selection appearance reviewed in Tab Explorer as the shared default for selectable list rows.

## 2. Reason

A single styling rule gives selectable lists consistent feedback in light and dark themes.

## 3. Effect on earlier decisions

This decision extends the appearance reviewed for Tab Explorer to selectable list rows.

## 4. Unresolved conditions

Existing lists need a separate implementation check against the shared rule.
