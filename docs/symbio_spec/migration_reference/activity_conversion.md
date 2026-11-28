# User activity conversion record

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1156](https://github.com/heidrun-org/heidrun_code/issues/1156)

## 0. Introduction

### 0.1. Scope

This record follows 73 passages from four files at the [pinned inventory revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7). Consult the [sidebar inventory](user_interface_inventory/sidebar_navigation.md#6-user-interface-of-heidrun-code-user-activity-sidebar-section) and the [Statistics inventory](user_interface_inventory/statistics.md#12-user-interface-of-heidrun-code-statistics-window-tab-user-activity) for original lines and navigation. The [activity request](https://github.com/heidrun-org/heidrun/issues/440), [Statistics request](https://github.com/heidrun-org/heidrun/issues/473), [stacked bars request](https://github.com/heidrun-org/heidrun/issues/498), [saved selections request](https://github.com/heidrun-org/heidrun/issues/707), and [axis scaling request](https://github.com/heidrun-org/heidrun/issues/683) are the original references. [Decision 000003](../decisions/2026/11/decision-000003-slot.md) approves the shared Slot definition.

## 1. Passage destinations

| Source file | Original lines | Destination and disposition |
| --- | --- | --- |
| `user_activity.md` | 10 | Navigation replaced by [User activity interface scope](../user_interface/user_activity.md#01-scope) and [Glossary](../glossary/user_activity.md). |
| `user_activity.md` | 14, 15, 16 | [Detection and records](../behaviour/user_activity.md#1-detection-and-records). |
| `user_activity.md` | 17 | Code pointers in [Detection and record evidence](#21-record-storage). |
| `user_activity.md` | 21, 22, 23, 24, 27, 29 | [Record storage](../behaviour/user_activity.md#11-record-storage) and [record fields](#21-record-storage). |
| `user_activity.md` | 25, 26 | [Detection and records](../behaviour/user_activity.md#1-detection-and-records) and [record fields](#21-record-storage). |
| `user_activity.md` | 28 | [Statistics window snapshot](../behaviour/user_activity.md#2-statistics-window-snapshot). |
| `user_activity.md` | 33, 34, 36, 40 | [User activity sidebar section](../user_interface/user_activity.md#1-user-activity-sidebar-section), with [sidebar and status item evidence](#21-record-storage). |
| `user_activity.md` | 35 | [User activity sidebar section](../user_interface/user_activity.md#1-user-activity-sidebar-section), [sidebar tests](#21-record-storage), and [configured path review](#33-record-path-in-the-sidebar). |
| `statistics_user_activity.md` | 10 | Navigation replaced by [User activity interface scope](../user_interface/user_activity.md#01-scope), which keeps this tab distinct from Work of one person. |
| `statistics_user_activity.md` | 14 | [Statistics window controls](../user_interface/user_activity.md#2-statistics-window-controls), [snapshot](../behaviour/user_activity.md#2-statistics-window-snapshot), and [saved selections](../behaviour/statistics_charts.md#41-user-activity). |
| `statistics_user_activity.md` | 15, 16, 17, 18, 19, 20, 24 | [Statistics window controls](../user_interface/user_activity.md#2-statistics-window-controls). The available range list replaces the old reference to the removed Last hour choice. |
| `statistics_user_activity.md` | 21 | [Statistics window controls](../user_interface/user_activity.md#2-statistics-window-controls). |
| `statistics_user_activity.md` | 22, 23 | [Statistics window controls](../user_interface/user_activity.md#2-statistics-window-controls) and [Workspace selection](../behaviour/user_activity.md#22-workspace-selection). |
| `statistics_user_activity.md` | 28, 42 | Code pointers and deferred chart loading in [Histogram implementation](#22-histogram-implementation). |
| `statistics_user_activity.md` | 29, 30 | [Slot boundaries and counting](../behaviour/user_activity.md#21-slot-boundaries-and-counting), [bar counts](../user_interface/user_activity.md#2-statistics-window-controls), and the [range boundary review](#32-range-duration-through-clock-changes). |
| `statistics_user_activity.md` | 31 | [Histogram](../user_interface/user_activity.md#3-histogram) and [zero values](../behaviour/user_activity.md#21-slot-boundaries-and-counting). |
| `statistics_user_activity.md` | 32 | [Vertical axis calculation](../behaviour/user_activity.md#23-vertical-axis-calculation). |
| `statistics_user_activity.md` | 33 | [Axis labels](../user_interface/user_activity.md#31-axis-labels) and [shared step selection](../user_interface/statistics_window.md#21-time-label-spacing). |
| `statistics_user_activity.md` | 34 | [Slot counting](../behaviour/user_activity.md#21-slot-boundaries-and-counting) and the [total invariance question](#31-totals-when-slot-length-changes). |
| `statistics_user_activity.md` | 35 | [Statistics window snapshot](../behaviour/user_activity.md#2-statistics-window-snapshot). Current-time wording refers to the opening read, as shown in [Histogram implementation](#22-histogram-implementation). |
| `statistics_user_activity.md` | 36 | [Histogram](../user_interface/user_activity.md#3-histogram) and [theme implementation](#22-histogram-implementation). |
| `statistics_user_activity.md` | 40, 41 | Code pointers in [Histogram implementation](#22-histogram-implementation). |
| `statistics_user_activity.md` | 46, 47, 48 | Legacy test descriptions replaced by [Histogram test evidence](#23-histogram-test-evidence). |
| `statistics_user_activity_stacked_bars.md` | 10 | Navigation replaced by [Histogram](../user_interface/user_activity.md#3-histogram) and its links. |
| `statistics_user_activity_stacked_bars.md` | 14, 20 | [Histogram stack and legend](../user_interface/user_activity.md#3-histogram) and [zero values](../behaviour/user_activity.md#21-slot-boundaries-and-counting). |
| `statistics_user_activity_stacked_bars.md` | 15 | [Statistics colors](../styling/sidebars_status_and_settings.md#3-statistics-and-settings) already owns the palette. |
| `statistics_user_activity_stacked_bars.md` | 16 | [Workspace buttons](../user_interface/user_activity.md#2-statistics-window-controls) and [card rows](../user_interface/user_activity.md#32-chart-information-card). |
| `statistics_user_activity_stacked_bars.md` | 21, 22, 23 | [Chart information card](../user_interface/user_activity.md#32-chart-information-card). |
| `statistics_user_activity_stacked_bars.md` | 27, 28 | Code pointers in [Histogram implementation](#22-histogram-implementation). |
| `statistics_user_activity_stacked_bars.md` | 32, 33 | Legacy test descriptions replaced by [Histogram test evidence](#23-histogram-test-evidence). |
| `statistics_user_activity_vertical_axis.md` | 10 | Navigation replaced by [Axis labels](../user_interface/user_activity.md#31-axis-labels) and its scale link. |
| `statistics_user_activity_vertical_axis.md` | 14, 15, 16, 17, 18, 19, 20, 21, 29 | [Vertical axis calculation](../behaviour/user_activity.md#23-vertical-axis-calculation) and [axis implementation](#22-histogram-implementation). |
| `statistics_user_activity_vertical_axis.md` | 25 | [Axis labels](../user_interface/user_activity.md#31-axis-labels). |
| `statistics_user_activity_vertical_axis.md` | 33, 34 | Code pointers in [Histogram implementation](#22-histogram-implementation). |
| `statistics_user_activity_vertical_axis.md` | 38, 39 | Legacy test descriptions replaced by [Histogram test evidence](#23-histogram-test-evidence). |

## 2. Implementation and test evidence

### 2.1. Record storage

[UserActivity](../../../packages/apps/web_frontend/src/lib/user_activity.ts) applies the rules with supplied times. The [store](../../../packages/apps/web_frontend/src/stores/user_activity.ts) captures `keydown`, `mousedown`, `mousemove`, and `wheel`, manages the timer, and calls the desktop writer. The fields are `workspaceFolder`, `startedAt`, `lastActionAt`, `endedAt`, `keyboardActionCount`, `mouseActionCount`, and `endReason`. The reason values are `cool_down`, `window_behind`, `workspace_changed`, and `app_closed`. The timestamps use ISO 8601 text, for example `2026-10-14T19:52:03.412+02:00`. The [desktop record file](../../../packages/apps/desktop_tauri/src/user_activity.rs) appends lines and prunes invalid or expired lines on read. All eight desktop record file tests passed, including pruning and timestamp parsing.

The [activity rules tests](../../../packages/apps/web_frontend/src/lib/user_activity.test.ts) exercise focus, the cool down, ending reasons, and Workspace transitions. The [store tests](../../../packages/apps/web_frontend/src/stores/user_activity.test.ts) exercise captured input, timed saves, and the close path. The [sidebar tests](../../../packages/apps/web_frontend/src/components/UserActivityPanel.test.ts) check activity status, time and record fields, display order, and the record path. Placement after Past chats and the hover behavior come from the [right sidebar](../../../packages/apps/web_frontend/src/components/RightPanel.vue) and [activity panel](../../../packages/apps/web_frontend/src/components/UserActivityPanel.vue). The [menu bar status item](../../../packages/apps/desktop_tauri/src/status_item.rs) holds the setting and fade condition.

### 2.2. Histogram implementation

[UserActivityTab](../../../packages/apps/web_frontend/src/components/UserActivityTab.vue) captures the query time before synchronization, samples the running period when the read resolves, and keeps the loaded rows and query time for the lifetime of the tab. [UserActivitySlots](../../../packages/apps/web_frontend/src/lib/user_activity_slots.ts) takes a supplied time and owns the ranges and Slot calculations. [UserActivityWorkspaces](../../../packages/apps/web_frontend/src/lib/user_activity_workspaces.ts) owns the list, filters, palette assignment, and per-Workspace Slots.

[UserActivityHistogram](../../../packages/apps/web_frontend/src/components/UserActivityHistogram.vue) uses the shared [Plotly loader](../../../packages/apps/web_frontend/src/lib/plotly_loader.ts), which loads the basic Plotly.js build on demand and reuses it. [ChartTheme](../../../packages/apps/web_frontend/src/lib/chart_theme.ts) resolves theme colors through a probe and a canvas because Plotly.js needs plain color values. [UserActivityVerticalAxis](../../../packages/apps/web_frontend/src/lib/user_activity_vertical_axis.ts) calculates the explicit range and grid step from the Slot length and the highest stacked value. The chart turns automatic vertical scaling off.

### 2.3. Histogram test evidence

[Slot tests](../../../packages/apps/web_frontend/src/lib/user_activity_slots.test.ts) cover boundary clipping, running periods, the oldest query start, Slot counts, and label placement. Their equal-total examples use periods inside the compared windows. The same 37 tests passed with the `Asia/Kolkata` time zone. [Workspace tests](../../../packages/apps/web_frontend/src/lib/user_activity_workspaces.test.ts) cover the choices, labels, palette and per-Workspace records and Slots. [Axis tests](../../../packages/apps/web_frontend/src/lib/user_activity_vertical_axis.test.ts) cover the unit, bounds, headroom, steps and repeatability.

[User activity tab tests](../../../packages/apps/web_frontend/src/components/UserActivityTab.test.ts) cover controls, open and closed Workspaces, the opening snapshot’s running period, stack traces, card rows and placement, and scale changes. [Statistics window tests](../../../packages/apps/web_frontend/src/components/StatisticsModal.test.ts) cover the opening query and default histogram. The component tests passed with a replacement for Plotly.js. They check the chart inputs and events in a simulated page.

## 3. Product review

### 3.1. Totals when Slot length changes

The source at line 34 promises the same total for all Slot lengths in a range. A direct read of the [Slot calculation](../../../packages/apps/web_frontend/src/lib/user_activity_slots.ts) and a run with its exported methods show why this can differ. With the read at 13:10 on 28 November in Coordinated Universal Time, an Active period from 13:30 to 13:35 the previous day contributes zero with one-hour Slots (first start 14:00) and five minutes with 15-minute Slots (first start 13:15). The [Slot tests](../../../packages/apps/web_frontend/src/lib/user_activity_slots.test.ts) use equal-total examples away from that boundary. Recommend keeping the observed aligned Slot boundaries and describing totals as covering the displayed interval. An invariant total would require defining a common oldest boundary.

### 3.2. Range duration through clock changes

Line 30 describes the maximum duration in hours or days. [The Slot calculation](../../../packages/apps/web_frontend/src/lib/user_activity_slots.ts) uses elapsed time for minute and one-hour steps and the local calendar for six-hour and one-day steps, so a local clock change can alter elapsed duration. With the read at 23:59 on 25 October 2026 in Europe/Paris, the seven one-day Slots start at local midnight on 19 October. The current calculation gives 168 hours and 59 minutes through the read time. Recommend the nominal range and aligned-Slot wording in [Slot boundaries and counting](../behaviour/user_activity.md#21-slot-boundaries-and-counting). A strict elapsed-time cap would require a separate choice about calendar alignment.

### 3.3. Record path in the sidebar

Line 35 calls for showing the record file path, and line 21 allows an overridden data folder. The [sidebar](../../../packages/apps/web_frontend/src/components/UserActivityPanel.vue) always displays the default path, while the [desktop writer](../../../packages/apps/desktop_tauri/src/app_data.rs) uses the configured data folder. The sidebar test checks only the default path. Recommend showing the resolved record path when the data folder is overridden.
