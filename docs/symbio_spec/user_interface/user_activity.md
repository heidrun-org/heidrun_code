# User activity interface

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1156](https://github.com/heidrun-org/heidrun_code/issues/1156)

## 0. Introduction

### 0.1. Scope

The [User activity sidebar section](../glossary/user_activity.md#14-user-activity-sidebar-section) shows the current state and today’s activity. The [User activity tab](../glossary/user_activity.md#16-user-activity-tab) in the Statistics window shows the activity of the developer at the computer, with no Person chooser. See [User activity behaviour](../behaviour/user_activity.md).

## 1. User activity sidebar section

Place **User activity** after **Past chats** in the right sidebar, with a stopwatch icon and no count. The header shows **Active** in the success color or **Not active** in the secondary color. While active, show **since** and the start time under the header.

Show the selected Workspace folder, time by folder today in descending order, up to 30 ended Active periods from newest to oldest, and the default record file path. See the [configured path review](../migration_reference/activity_conversion.md#33-record-path-in-the-sidebar). Each period shows its time range, duration, folder, keyboard and mouse action counts, and the reason for ending in words. Keep paths on one line and scroll a long path sideways while the pointer is over its row.

With `HEIDRUN_CODE_STATUS_ITEM_USER_ACTIVITY` set, including an empty value, the macOS menu bar icon is faded while inactive and shown normally while active. The option is off by default. See the [environment variable description](../../../.env.example).

## 2. Statistics window controls

Place three choices above the histogram. Use outline radio buttons with tooltips for the time range and **Slot length**. On first use select **Last day**, **1 hour**, and all open Workspaces. Changing the range selects the new range’s default Slot length and keeps the Workspace selection. Changing the Slot length keeps the time range. The tab restores [remembered selections](../behaviour/statistics_charts.md#4-remembered-selections).

| Time range | Slot lengths in display order | Default | Bars in the same order |
| --- | --- | --- | --- |
| Last day | 15 minutes, 30 minutes, 1 hour | 1 hour | 96, 48, 24 |
| Last week | 1 hour, 6 hours, 1 day | 1 day | 168, 28, 7 |
| Last month | 6 hours, 1 day | 1 day | 120, 30 |

After **Workspaces**, show small **All** and **None** radio buttons and one small checkbox button per eligible Workspace. **All** selects every listed Workspace and **None** clears the selection. Show the matching radio button as selected when all or none are chosen. A partial selection leaves both radio buttons unselected. The Workspace buttons wrap on narrow windows. Sort by Workspace name, append the folder in parentheses for duplicate names, and include the folder in the tooltip. Show no color dots on the Workspace buttons.

When no eligible Workspace is open, show the histogram without Workspace buttons. When eligible Workspaces are open and none is chosen, show **No workspace is chosen. Choose a workspace to see its user activity time.** in place of the histogram.

## 3. Histogram

Draw one bar per Slot, with the chosen Workspaces stacked from bottom to top in button order. Use the [Statistics colors](../styling/sidebars_status_and_settings.md#3-statistics-and-settings) and the [shared chart rules](statistics_window.md#2-shared-chart-interaction). The Chart legend lists chosen Workspaces in button order and is absent when there are no Workspace series. The chart fills the available width and responds to window size, theme, and language changes.

### 3.1. Axis labels

Use the [shared label spacing rule](statistics_window.md#21-time-label-spacing). For a one-day step, label midnight with the weekday and date. For a three-day step, label every third midnight counting back from the date of the last Slot. **Last month** has ten labels. For other steps, show the time in the selected clock format.

The vertical title gives the unit and Slot length, such as **Minutes of activity in a slot of 1 hour**. Use the [scale and units](../behaviour/user_activity.md#23-vertical-axis-calculation).

### 3.2. Chart information card

For a one-day Slot, show the day as the title. For shorter Slots, show the start and end times, adding the start date for **Last week** and **Last month**. Show **Total** in minutes and seconds for Slots up to one hour and in hours and minutes for longer Slots. If at least two Workspaces are chosen, show a row with a color dot and time in the same units for each Workspace with activity in the Slot.
