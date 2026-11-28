# User activity behaviour

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1156](https://github.com/heidrun-org/heidrun_code/issues/1156)

## 0. Introduction

### 0.1. Scope

Heidrun Code measures the [User activity time](../glossary/statistics.md#12-user-activity-time) of the developer at the computer. The [User activity interface](../user_interface/user_activity.md) presents the measurement. The [conversion record](../migration_reference/activity_conversion.md) links the source and tests.

## 1. Detection and records

Heidrun Code counts key presses, mouse button presses, mouse movement, and wheel movement at the window before a Pane can consume the event. An [Active period](../glossary/user_activity.md#12-active-period) requires a focused Heidrun Code window and a selected Workspace with a known folder. An action keeps the period active for five seconds. Actions outside the focused window do not count. Losing focus ends the period immediately.

Heidrun Code saves one [User activity record](../glossary/user_activity.md#13-user-activity-record) for each ended period. The end is five seconds after the last action or the earlier time of the focus loss, change of the selected Workspace folder, or application close. A folder change during an Active period starts a new period when the window still has focus and the new folder is known. The change resets the cool down and adds no keyboard or mouse action to the counts. Saving on application close is attempted before the page closes and can be interrupted.

### 1.1. Record storage

Each record is one line in the JavaScript Object Notation file `~/.config/heidrun_code/user_activity.jsonl`. Heidrun Code uses the configured data folder when `HEIDRUN_CODE_DIR` contains a non-empty value. The record identifies the Workspace by its folder, using its worktree path or a Pane’s current working folder. The record contains the start, last action, and end times in the computer’s local time with milliseconds and a numeric offset, the keyboard and mouse action counts, and the reason for ending. The record contains no keystroke content or terminal text. Loading the sidebar records removes records older than 400 days and malformed lines or objects with invalid end times from the file. See the [record fields and storage evidence](../migration_reference/activity_conversion.md#21-record-storage).

## 2. Statistics window snapshot

On each opening, the Statistics window synchronizes User activity records into the data layer and reads the overlapping records once, from the earliest Slot start offered by any range and Slot length through the read time. The read covers the longest offered range, **Last month**. Changing controls or the list of open Workspaces recalculates the histogram from these records. See the [statistics data boundary](statistics_data.md#1-data-layer-boundary).

The histogram also counts the Active period obtained during the read, from its start up to the recorded read time, while its Workspace is chosen. The chart uses the opening snapshot until the window is reopened.

### 2.1. Slot boundaries and counting

Each range ends in the [Slot](../glossary/statistics.md#13-slot) containing the read time. The first Slot depends on the chosen Slot length. Minute Slots align to multiples of their length within the hour, hour Slots to multiples within the local day, and one-day Slots to local midnight. **Last month** uses 30 nominal days. The [range and Slot choices](../user_interface/user_activity.md#2-statistics-window-controls) give the corresponding bar counts.

Count only the part of each Active period inside a Slot and at or before the read time. Split periods at Slot boundaries and clip periods that start before the first Slot. A Slot without activity has value zero. The [conversion review](../migration_reference/activity_conversion.md#31-totals-when-slot-length-changes) records the effect of moving the oldest boundary.

### 2.2. Workspace selection

The histogram uses only chosen open Workspaces with known folders, including Workspaces without records. Closing a Workspace drops its activity from the chart. While all Workspaces are chosen, an opening or closing Workspace keeps the selection on all. While a subset is chosen, keep the folders that remain open. If none of the subset remains and other Workspaces are open, choose the first available Workspace. Preserve an explicit **None** selection. See [remembered selections](statistics_charts.md#4-remembered-selections).

### 2.3. Vertical axis calculation

Use minutes for Slots of up to one hour and hours for longer Slots. Start at zero. Choose the lowest eligible top at least 10 percent above the highest stacked bar. Use the smallest eligible top for an empty histogram and the nominal Slot length when no eligible top has enough room. Limit eligible tops to the nominal Slot length. Recalculate the scale from the visible data and Slot length whenever the chart changes.

| Unit | Eligible tops | Corresponding grid steps |
| --- | --- | --- |
| Minutes | 5, 10, 15, 30, 60 | 1, 2, 5, 5, 10 |
| Hours | 1, 2, 3, 6, 12, 24 | 0.5, 0.5, 1, 1, 2, 4 |
