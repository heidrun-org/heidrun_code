# Statistics data and source behaviour

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1165](https://github.com/heidrun-org/heidrun_code/issues/1165)

## 0. Introduction

### 0.1. Scope

This page covers the data boundary and the two sources of the [Work of one person tab](../glossary/person_work.md). See the [controls and charts](../user_interface/statistics_window.md#3-work-of-one-person), the separate [User activity snapshot](user_activity.md#2-statistics-window-snapshot), and the [conversion record](../migration_reference/statistics_data_conversion.md).

## 1. Data layer boundary

Read stored Statistics data through the desktop application’s data layer commands. A synchronization command refreshes stored rows before a separate read-only command retrieves them. The data layer owns reading the original sources and querying SQLite. The desktop commands and charts consume its typed results. See the [four data layers](../../statistics/the_four_data_layers.md#the-four-data-layers) and the [desktop statistics module](../../../packages/apps/desktop_tauri/src/statistics/CONTEXT.md#rules).

Work of one person starts reading only when first shown. Only the chosen source reads the selected Workspace folders. For both sources, request 30 local calendar days through the start of tomorrow, then reuse the results for the available [chart ranges and Slots](statistics_charts.md#3-work-of-one-person-slots-and-totals).

## 2. Git history

### 2.1. Attribution

Count non-merge commits for the author at the commit date. Count pull requests and issues for the author’s login at the creation date. Items whose author account was deleted count for nobody. The [Git history totals and metrics](../user_interface/statistics_window.md#3-work-of-one-person) determine which of these values appear in the chart.

Match a Git author and code-hosting login by the login in a GitHub no-reply address or by normalized name and login, ignoring case, accents, spaces, and punctuation. Keep distinct identities when the normalized identifiers differ. In the Person chooser, show the most frequent commit author name, or the login when no commit name is available. Order the people by item count over the loaded data.

### 2.2. Reading Git history

Resolve each chosen Workspace folder to the repository identified by its Git remote `origin`. Synchronize commits, issues, and pull requests before reading their stored rows. Read each distinct folder on first use and retain its result, including a failed result, until the Statistics window closes. Reselecting a folder in the same window reuses its result. Count a repository once when multiple folders resolve to the same repository.

A first code-hosting refresh reads the history. Later refreshes read changed items. If the code-hosting refresh fails, keep the commits and previously stored pull requests and issues, and warn that the code-hosting data can be out of date. Show the error of a failed folder and retain results from successful folders. Show the [Git history progress](../user_interface/statistics_window.md#34-git-history-progress) while a chosen folder is being read.

## 3. AI cost

### 3.1. What counts

Use stored Claude Code and Codex token usage for Chats on this computer. Include Chats from each chosen Workspace’s resolved project root and descendant folders, including worktrees. Exclude sibling folders outside those roots. Count a Chat once when roots overlap. The [conversion review](../migration_reference/statistics_data_conversion.md#31-folder-or-project-root) records the difference between the source’s folder wording and project root resolution.

Include Codex chat files in plain and compressed form and include Claude Code subagent and workflow usage under the parent Chat. Count a Chat held in multiple files once. Exclude Codex review Chats and token requests without timestamps. Use input tokens, including cache reads and writes, and output tokens. The data layer stores usage by Chat, model, and minute in Coordinated Universal Time and groups minutes into hours in the computer’s time zone. The chart groups the hours into its chosen Slots, using the real length of local days when clocks change. See [token usage and cost storage](../../../submodules/heidrun_data/packages/apps/heidrun_data/skills/heidrun-data/references/token_usage_and_cost.md).

### 3.2. Import and refresh

Start the first full import only when the developer chooses **Import the history**. The import opens all eligible chat files for the pending Workspaces and can take a few minutes. While an import is in progress, replace the normal reading message with import progress text. Show how many chosen Workspaces have never been imported. Exclude those Workspaces from the chart and withhold totals and the chart until at least one chosen Workspace is imported.

When AI cost is selected or the chosen folders change, update imported Workspaces from changed chat files and read all chosen folders together. A rebuilt Workspace list with the same chosen folders does not trigger another read. Ignore results from a read superseded by a newer one. Display a small spinner while reading, with no separate stage for incremental updates.

Show the oldest update time among chosen imported Workspaces and the price version and check time, or the no-prices message when no price list is stored. If the price refresh fails, show a warning and use the last known prices. Report errors per Workspace and keep results from other Workspaces.

### 3.3. Pricing and display units

Use the latest known prices for all history. An unpriced model contributes to the token count and has no estimated cost. The US dollar view adds known costs and reports the number of unpriced tokens when that makes the estimate incomplete. The Tokens view includes those tokens and omits the incomplete cost message.

Changing **US dollars** or **Tokens** updates the chart, card, totals and averages from the same loaded data. Show token counts below one thousand as whole numbers, and use two decimal places with KT for thousands, MT for millions, BT for billions, and TT for trillions for larger counts. Show zero tokens as **0**. Use the largest of these units that the highest visible bar reaches for the entire token axis, or individual tokens below one thousand. The Chart information card uses the series value in the selected display format.

## 4. Loading and empty results

A source-level read error shows an error alert without a chart for that source. The other source keeps its own state. When Git history has no eligible Person in the loaded 30 days, show the empty history message and no chart. When an imported AI cost selection has no tokens in the selected range, show the empty usage message and zero totals with no chart. The [conversion review](../migration_reference/statistics_data_conversion.md#32-ai-cost-empty-range-message) records the current fixed 30-day message.
