# Statistics chart behaviour and saved selections

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1166](https://github.com/heidrun-org/heidrun_code/issues/1166)

## 0. Introduction

### 0.1. Scope

This page owns Work of one person ranges, Workspace selection, and totals, and the saved selections of both Statistics tabs. See the [Statistics window and charts](../user_interface/statistics_window.md), [User activity behaviour](user_activity.md), and the [conversion record](../migration_reference/statistics_charts_conversion.md).

## 1. Work of one person choices

On first use, select **Git history**, **Commits and pull requests**, **US dollars** for AI cost, **7 days**, and **1 day**. Select the Person with the most items when Git history provides a Person and no saved Person is available. AI cost uses the coding agent Chats of this computer for the chosen Workspaces.

Use the same 1-hour, 6-hour, and 1-day Slot choices for the last 3, 7, 14, and 30 days. Keep the Slot length when changing the range if available and use one day as the fallback. Changing the Slot length keeps the other controls, and changing the range keeps the Workspace selection. Changing the metric redraws only the chart. The Person, metric, units, range, and Slot length use data already read for their source. Changing the source follows the [data access rules](statistics_data.md).

## 2. Work of one person Workspace selection

On first use, choose the selected Workspace if eligible, otherwise the first eligible Workspace. Allow any subset or all eligible Workspaces. With no eligible Workspace or no selection, read neither source. When a chosen Workspace closes, retain the others. If none remains, use the initial selection rule. Keep the selected source, unit, and range. Keep the Person if still present, and apply the [saved Person rule](#42-work-of-one-person) when the saved Person is available again.

Read each distinct folder once for Git history while the Statistics window stays open. For AI cost, pass the distinct chosen folders together. See [Git history reads](statistics_data.md#22-reading-git-history) and [AI cost reads](statistics_data.md#32-import-and-refresh).

## 3. Work of one person Slots and totals

### 3.1. Calendar boundaries

Use the selected number of local calendar days through the end of today. A one-day [Slot](../glossary/statistics.md#13-slot) runs from local midnight to the next midnight. Count shorter Slots in elapsed hours from each midnight, ending each day’s final Slot at the next midnight. On 23- and 25-hour days, use 23 or 25 one-hour Slots, or four or five six-hour Slots with a last Slot of five hours or one hour. A half-hour time zone offset keeps the Slot boundaries relative to local midnight.

Assign a commit, pull request, or issue to the Slot that contains its date. Assign each hour of AI cost or tokens by its start time. The data layer uses the same boundaries for its hourly rows.

| Days | Bars for 1 day | Bars for 6 hours | Bars for 1 hour |
| --- | --- | --- | --- |
| 3 | 3 | 12 | 72 |
| 7 | 7 | 28 | 168 |
| 14 | 14 | 56 | 336 |
| 30 | 30 | 120 | 720 |

The table assumes 24-hour days. Shorter and longer days affect the sub-day bar counts.

### 3.2. Totals and Average per day

Calculate Git history totals for the selected Person and AI cost totals in the selected unit over the full selected range. For Git history, sum the lines added and deleted by counted commits. Binary files contribute zero lines. Use [Average per day](../glossary/statistics.md#14-average-per-day) for each total. A different Slot length or legend filter leaves the totals and averages unchanged. Changing the Person, unit, or range recomputes them from the loaded data.

Write a localized **{value} per day** below each total. For counts, use at most one decimal digit, or two for a positive average below one. Use zero for a zero count. For US dollars use the same currency format as the totals, with two decimal places for zero. For tokens, round the average to whole tokens and use the [AI cost token format](statistics_data.md#33-pricing-and-display-units).

## 4. Remembered selections

Save each explicit selection immediately and restore the selections independently for each tab after reopening or restarting Heidrun Code. Invalid saved values use the defaults. Keep a saved choice when the interface falls back because a Workspace or Person is unavailable. The Statistics window always opens on User activity.

### 4.1. User activity

Save the range, Slot length, and Workspace folders. Restore the saved Slot length only if the saved range offers the length. Otherwise use the range default. Changing the range also saves the reset Slot length.

Restore all open Workspaces, including later openings, for a saved **All**. Otherwise restore the intersection of the saved folders and open Workspaces. An explicitly empty list stays empty. If a non-empty saved list has no open match at initialization, select all eligible Workspaces.

### 4.2. Work of one person

Save the source, Git history metric, AI cost unit, Person identifier, range, Slot length, and Workspace identifiers. Keep the Git history metric and Person while AI cost hides them, and keep the AI cost unit while Git history hides the unit.

Restore the saved Person as soon as the loaded list contains that Person. When the current Person is unavailable, use the first Person in the list, ordered by item count, while preserving the saved identifier. Restore the saved Slot length only if valid for the saved range, otherwise use one day.

Without a saved Workspace selection, use the initial selection rule. Restore the intersection of the saved identifiers and open eligible Workspaces. An explicitly empty list stays empty. If a non-empty saved list has no open match, use the initial selection rule. Restore a saved AI cost source when the tab is first shown and follow the same explicit import rule.

### 4.3. Legend filters

Save the isolated series separately for each Git history metric and for AI cost. The AI cost filter applies to US dollars and tokens. Keep the filter when the range, Slot length, Person, Workspaces, unit, or interface language changes. Save the series identifier so translated names do not affect the filter. Clearing the filter removes the saved entry. When a saved identifier is absent from a chart, display all series and retain the identifier. Discard malformed stored filters.
