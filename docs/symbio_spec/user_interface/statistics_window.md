# Statistics window and charts

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1166](https://github.com/heidrun-org/heidrun_code/issues/1166)

## 0. Introduction

### 0.1. Scope

The Statistics window contains [User activity](user_activity.md) and [Work of one person](../glossary/person_work.md#11-work-of-one-person-tab). This page owns the window, shared chart interaction, and Work of one person controls. See [chart behaviour](../behaviour/statistics_charts.md), [statistics data](../behaviour/statistics_data.md), and the [conversion record](../migration_reference/statistics_charts_conversion.md).

## 1. Opening, layout, and help

Place **Statistics** after **Dashboard** in the first group of the More menu, with a bar chart icon and a tooltip. Choosing **Statistics** closes the menu and opens the Statistics window.

Fill the application window with a flat dialog. Use a thin title bar with **Statistics** on the left and small outline tab buttons and a small close button on the right, all vertically centered. Leave 84 pixels on the left for the macOS window controls. **Escape** and the close button close the dialog. Pointer presses outside the dialog do not close the Statistics window.

Keep the tabs in the title bar in this order: **User activity**, **Work of one person**. Open on **User activity**. Expose the tab list, selected tab, and associated panels to assistive technology. Put the controls at the top of the selected panel and let the chart fill the remaining height with a minimum of 240 pixels. Use the shared [Styling](../styling/sidebars_status_and_settings.md#3-statistics-and-settings).

Each tab button has a Settings-style [Information card tooltip](../glossary/status_bar.md#14-information-card-tooltip) below the button. Use the question mark icon and tab name in the heading, followed by titled plain-text blocks. **User activity** has **What it is** and **How it works**. **Work of one person** has **What it is**, **Git history**, and **AI cost**. Open the card after 1.5 seconds of pointer hover or keyboard focus, cancel a pending opening on departure, and close when the pointer or focus leaves. The card does not intercept the pointer. While visible, associate the card with its tab button for assistive technology.

Show **Reading the user activity…** with a small progress spinner while the User activity records are loading. Show an error alert in place of the chart when the records cannot be read. Use translated labels, help, and status messages throughout.

## 2. Shared chart interaction

Every Statistics chart provides a [Chart legend and Chart information card](../glossary/statistics_charts.md). Put the legend in one row above the bars, aligned left, in the order of the stacked series. Hide the legend when there are no series. The Work of one person [legend filter](#33-legend-filter) is the only legend click action.

Show the Chart information card while the pointer is over a bar. The card does not intercept the pointer. Close the card when the pointer leaves the bar or the data, range, theme, or language changes. Place the card at the right of a bar in the chart’s left half and at the left of a bar in the right half. Center the card at the pointer height where space permits, keep the card within the chart, and point the arrow to the bar at pointer height.

Title the card with the Slot or day. Show **Total** only for additive series. For each visible, positive series, show a row with its color dot, name, value, and unit. Omit the row when a single series already supplies the total. Render names and titles as plain text. Redraw the charts for data, light or dark theme, and language changes, and resize them with the Statistics window.

### 2.1. Time label spacing

Choose the shortest step that is a whole number of nominal Slots and gives at most 13 labels. For the available Slot lengths, the eligible steps in minutes are 15, 30, 60, 120, 180, 360, 720, 1440, and 4320. For a step of up to a day, label Slot starts on multiples of the step since local midnight. For a three-day step, count back every third midnight from the last day. Each tab specifies its date and clock wording.

## 3. Work of one person

### 3.1. Controls and results

Put the controls in two columns that wrap on a narrow window. On the left, put **Source of the chart** and the Person chooser on the first line, then **Metric of the Git history** or **Unit of the AI cost** on the second. On the right, align **Slot length** followed by **Time range** on the first line and **Workspaces** on the second. Use visible labels, small buttons and a small Person chooser, with tooltips on the radio choices.

- **Source of the chart** offers **Git history** and **AI cost**. Show the Person chooser only for Git history and when a Person is available.
- **Metric of the Git history** offers **Commits and pull requests** and **Lines added and deleted**. **Unit of the AI cost** offers **US dollars** and **Tokens**.
- **Slot length** offers **1 hour**, **6 hours**, and **1 day** for both sources. **Time range** offers **3 days**, **7 days**, **14 days**, and **30 days**. Use the word “last” in the range tooltips.
- **Workspaces** offers small **All** and **None** radio buttons followed by small checkbox buttons in Workspace list order, one per open Workspace with a known folder. Include the folder in each tooltip. **All** is selected when all are chosen, **None** when none are chosen, and neither is selected for a partial choice. With no eligible Workspaces, show the no-open-Workspace message without a selector. With an empty selection, show **No workspace is chosen. Choose a workspace to see its work.** without totals or a chart.

Place the totals below the controls, with Average per day below each total. Git history shows commits, pull requests, issues, lines added, then lines deleted. AI cost shows Claude Code, Codex, then the combined total. Place the chart below the totals and the AI cost completeness and freshness messages below the chart. See [empty and error states](../behaviour/statistics_data.md#4-loading-and-empty-results).

### 3.2. Bars, axes, and cards

Draw one stacked bar per Slot. Git history places commits below pull requests or lines added below lines deleted. Issues contribute to the totals only. AI cost places Claude Code below Codex. Use the [Statistics colors](../styling/sidebars_status_and_settings.md#3-statistics-and-settings).

Title the chart with the Person, metric, and Slot length for Git history, and the selected unit and Slot length by coding agent for AI cost. Include the Slot length in the description for screen readers. Use **Day** for the horizontal title with one-day Slots and **Start of the slot** otherwise. Use a one-day label step for seven days and for three days with one-day Slots, a six-hour step for three days with shorter Slots, and a three-day step for 14 and 30 days. At midnight show weekday and date for three and seven days, and date only for 14 and 30 days. At other times use the selected clock format.

Start the vertical axis at zero. For Git history show whole numbers and step by one when the highest visible bar is eight or less. For AI cost use dollar signs or [one token unit across the axis](../behaviour/statistics_data.md#33-pricing-and-display-units).

Use the day as the Chart information card title for a one-day Slot. For shorter Slots include the day, start and end times. Show the end of the day as midnight in the selected clock format. Git history has no card total. AI cost shows the Slot total and rows in the selected unit when the chart is unfiltered. Format line counts according to the interface language.

### 3.3. Legend filter

Clicking a series name displays only that series and fades the other names in the legend. Clicking the same name again restores every series. While filtered, the card shows only the positive value of the displayed series and no total. The totals above the chart remain unchanged. Follow the [saved legend filter rules](../behaviour/statistics_charts.md#43-legend-filters).

### 3.4. Git history progress

While a chosen folder is being read, show a large central spinner, **Reading the commits, the pull requests, and the issues…**, the current stage, and six stages for each folder being read. In order, read commits, write commits to SQLite, read issues, write issues to SQLite, read pull requests, and write pull requests to SQLite. Name the repository without its owner. Before a progress report arrives, use the last part of the folder path.

Show waiting stages with an empty circle and muted text, running stages with a small spinner and bold text, and completed stages with a green check mark. For a running stage with a known total show the count, percentage, and a thin progress line at the foot of the row. With an unknown total, omit the percentage and progress line and show the count read once it is positive. Keep the stage and each row one line high. Shorten overflowing text with an ellipsis. Slide the current stage text in from below unless reduced motion is requested.
