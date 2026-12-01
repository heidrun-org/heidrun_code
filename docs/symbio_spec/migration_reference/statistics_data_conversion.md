# Statistics data conversion record

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1165](https://github.com/heidrun-org/heidrun_code/issues/1165)

## 0. Introduction

### 0.1. Scope

This record follows 61 passages in four files from the [pinned inventory revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7). The [Statistics inventory](user_interface_inventory/statistics.md) preserves the source navigation and issue references. The [Work of one person request](https://github.com/heidrun-org/heidrun/issues/482), [AI cost request](https://github.com/heidrun-org/heidrun/issues/523), [data layer request](https://github.com/heidrun-org/heidrun/issues/616), [controls request](https://github.com/heidrun-org/heidrun/issues/629), and [progress request](https://github.com/heidrun-org/heidrun_code/issues/874) supply the original source context.

## 1. Passage destinations

| Source file | Original lines | Destination and disposition |
| --- | --- | --- |
| `statistics_ai_cost.md` | 10 | Navigation replaced by [statistics data scope](../behaviour/statistics_data.md#01-scope) and the maintained [token usage and cost reference](#22-ai-cost-implementation-and-tests). |
| `statistics_ai_cost.md` | 14 | [What counts](../behaviour/statistics_data.md#31-what-counts) and the [folder scope review](#31-folder-or-project-root). The Past chats comparison stays in [AI cost implementation](#22-ai-cost-implementation-and-tests). |
| `statistics_ai_cost.md` | 15, 16, 17, 18 | [What counts](../behaviour/statistics_data.md#31-what-counts) and [Calendar boundaries](../behaviour/statistics_charts.md#31-calendar-boundaries). |
| `statistics_ai_cost.md` | 19, 31, 32 | [What counts](../behaviour/statistics_data.md#31-what-counts) and [Pricing and display units](../behaviour/statistics_data.md#33-pricing-and-display-units). |
| `statistics_ai_cost.md` | 23, 24, 25, 26 | [Import and refresh](../behaviour/statistics_data.md#32-import-and-refresh) and the [implementation details](#22-ai-cost-implementation-and-tests). |
| `statistics_ai_cost.md` | 30 | [Work of one person controls](../user_interface/statistics_window.md#31-controls-and-results), [initial choices](../behaviour/statistics_charts.md#1-work-of-one-person-choices), [saved unit](../behaviour/statistics_charts.md#42-work-of-one-person), and [unit changes](../behaviour/statistics_data.md#33-pricing-and-display-units). |
| `statistics_ai_cost.md` | 33, 35 | [Pricing and display units](../behaviour/statistics_data.md#33-pricing-and-display-units) and the [axis and formatting implementation](#22-ai-cost-implementation-and-tests). |
| `statistics_ai_cost.md` | 34 | [Bars, axes, and cards](../user_interface/statistics_window.md#32-bars-axes-and-cards) and [Work of one person totals](../behaviour/statistics_charts.md#32-totals-and-average-per-day). The title’s reference to a day is superseded by the chosen Slot length. |
| `statistics_ai_cost.md` | 39 | [Work of one person totals](../behaviour/statistics_charts.md#32-totals-and-average-per-day) and [Average per day](../glossary/statistics.md#14-average-per-day). The four ranges replace the old 7-or-30-day wording. |
| `statistics_ai_cost.md` | 43, 44, 45 | [AI cost implementation](#22-ai-cost-implementation-and-tests), [data boundary](../behaviour/statistics_data.md#1-data-layer-boundary), [deduplication](../behaviour/statistics_data.md#31-what-counts), and [import and refresh](../behaviour/statistics_data.md#32-import-and-refresh). |
| `statistics_ai_cost.md` | 49, 50, 51, 52, 53 | Legacy test descriptions replaced by [AI cost evidence](#22-ai-cost-implementation-and-tests). |
| `statistics_git_history.md` | 10, 33 | Navigation replaced by [Git history](../behaviour/statistics_data.md#2-git-history), [AI cost](../behaviour/statistics_data.md#3-ai-cost), and the [Work of one person glossary](../glossary/person_work.md). |
| `statistics_git_history.md` | 14, 15, 16, 17 | [Attribution](../behaviour/statistics_data.md#21-attribution). The reference to a possible future identity mapping stays historical. |
| `statistics_git_history.md` | 21 | [Work of one person choices](../behaviour/statistics_charts.md#1-work-of-one-person-choices) and [saved selections](../behaviour/statistics_charts.md#42-work-of-one-person). |
| `statistics_git_history.md` | 22, 23, 24 | [Bars, axes, and cards](../user_interface/statistics_window.md#32-bars-axes-and-cards), [totals](../behaviour/statistics_charts.md#32-totals-and-average-per-day), and [Git history implementation](#21-git-history-implementation-and-tests). |
| `statistics_git_history.md` | 28 | [Reading Git history](../behaviour/statistics_data.md#22-reading-git-history), [four-range data boundary](../behaviour/statistics_data.md#1-data-layer-boundary), and [Git history commands](#21-git-history-implementation-and-tests). |
| `statistics_git_history.md` | 29, 30 | [Reading Git history](../behaviour/statistics_data.md#22-reading-git-history) and [historical timings](#21-git-history-implementation-and-tests). |
| `statistics_git_history.md` | 31 | [Database locking](#23-update-progress-and-locking). The review distinguishes synchronization from the read-only User activity command. |
| `statistics_git_history.md` | 32 | [Calendar boundaries](../behaviour/statistics_charts.md#31-calendar-boundaries) and [Git history implementation](#21-git-history-implementation-and-tests). |
| `statistics_person_work_inputs.md` | 10 | Navigation replaced by [Work of one person](../user_interface/statistics_window.md#3-work-of-one-person) and the [Glossary](../glossary/person_work.md). |
| `statistics_person_work_inputs.md` | 14 | [Work of one person controls](../user_interface/statistics_window.md#31-controls-and-results), [Styling](../styling/sidebars_status_and_settings.md#3-statistics-and-settings), and [saved selections](../behaviour/statistics_charts.md#4-remembered-selections). |
| `statistics_person_work_inputs.md` | 18, 19, 20, 21 | [Work of one person controls](../user_interface/statistics_window.md#31-controls-and-results) and [initial and changed choices](../behaviour/statistics_charts.md#1-work-of-one-person-choices). |
| `statistics_person_work_inputs.md` | 25 | Legacy test description replaced by [control tests](#24-input-and-progress-evidence). |
| `statistics_update_stages.md` | 10 | Navigation replaced by [Git history progress](../user_interface/statistics_window.md#34-git-history-progress). |
| `statistics_update_stages.md` | 14, 15, 16, 17, 18, 19 | [Git history progress](../user_interface/statistics_window.md#34-git-history-progress) and [progress implementation](#23-update-progress-and-locking). |
| `statistics_update_stages.md` | 23, 24, 25 | [Progress channel and counts](#23-update-progress-and-locking). |
| `statistics_update_stages.md` | 29, 30, 31 | Legacy test descriptions replaced by [input and progress evidence](#24-input-and-progress-evidence). |

## 2. Implementation and test evidence

### 2.1. Git history implementation and tests

The [desktop module](../../../packages/apps/desktop_tauri/src/statistics/person_work.rs) exposes `person_work_synchronize` and `person_work_in_range`. The source control layer resolves `origin` and refreshes commits. The code-hosting layer refreshes issues and pull requests. The read-only command retrieves stored rows using `find_commits`, `find_pull_requests_opened_between`, and `find_issues_opened_between`. The loaded interval includes its start and excludes its end. Commit rows provide `insertions` and `deletions`. [PersonWork](../../../packages/apps/web_frontend/src/lib/person_work.ts) merges the data by repository and computes both counts and line totals with a supplied clock and the shared [CalendarSlots](../../../packages/apps/web_frontend/src/lib/calendar_slots.ts). [PersonWorkTab](../../../packages/apps/web_frontend/src/components/PersonWorkTab.vue) supplies the clock and passes chart data to [StackedBarChart](../../../packages/apps/web_frontend/src/components/StackedBarChart.vue).

The pinned source cites about 20 seconds for an initial collection and 5 seconds for an update of this repository. These are historical observations. [Data layer access timings](../../statistics/data_layer_access_timing.md#the-collection) record the measurement context. The [PersonWork tests](../../../packages/apps/web_frontend/src/lib/person_work.test.ts) cover attribution, repository merging, Slots and counts. The desktop module’s tests use a temporary Git repository and database and a replacement for GitHub, including the unavailable source case.

### 2.2. AI cost implementation and tests

The [desktop module](../../../packages/apps/desktop_tauri/src/statistics/ai_cost.rs) exposes `ai_cost_synchronize` and `ai_cost_in_range`. The first locks SQLite, refreshes the price list when a day old, and updates or imports token usage. The first import requires `isImportAllowed`. The read accepts the chosen folders, time range, and time zone. It returns Workspace states, price information and occupied hourly rows by coding agent with `startedAt`, `day`, `codingAgent`, `tokens`, `costUsd`, and `unpricedTokens`. [AiCost](../../../packages/apps/web_frontend/src/lib/ai_cost.ts) groups these rows into Slots using the supplied time and [CalendarSlots](../../../packages/apps/web_frontend/src/lib/calendar_slots.ts).

The [maintained token usage reference](../../../submodules/heidrun_data/packages/apps/heidrun_data/skills/heidrun-data/references/token_usage_and_cost.md) covers tables, price versions, estimates, and measurements. The [coding agent reader](../../../submodules/heidrun_data/packages/data_layers/data_layer_coding_agents/src/coding_agents/token_usage_reader.rs) owns file scanning and review Chat exclusion. The [data layer overview](../../statistics/the_four_data_layers.md#open-points) explains the distinction between the Past chats root listing and AI cost’s descendant-inclusive usage. The [tab implementation](../../../packages/apps/web_frontend/src/components/PersonWorkTab.vue) uses `statistics-person-import` for the import button and the shared [token formatting](../../../packages/apps/web_frontend/src/lib/chat_usage.ts). The [chart](../../../packages/apps/web_frontend/src/components/StackedBarChart.vue) scales heights to the chosen token unit.

[AI cost calculation tests](../../../packages/apps/web_frontend/src/lib/ai_cost.test.ts) cover grouping, totals, unknown prices, freshness, and time zones. [PersonWorkTab tests](../../../packages/apps/web_frontend/src/components/PersonWorkTab.test.ts) cover command order, deliberate import, units, totals, chart and card values, partial costs, warnings, empty results, and continued use of other Workspaces after a failure. [Mock command tests](../../../packages/apps/web_frontend/src/dev/tauri_mock.test.ts) exercise development responses. [Token formatting tests](../../../packages/apps/web_frontend/src/lib/chat_usage.test.ts) exercise the common axis unit.

The [desktop tests](../../../packages/apps/desktop_tauri/src/statistics/ai_cost.rs) cover the import gate, stored reads, invalid arguments, and shared project roots. The [data layer AI cost tests](../../../submodules/heidrun_data/packages/data_layers/data_layer_coding_agents/src/ai_cost_tests.rs) cover incremental reads, overlapping roots, prices and unpriced models, hourly rows, and Workspace errors. The [grouping tests](../../../submodules/heidrun_data/packages/data_layers/data_layer_coding_agents/src/storage/usage_grouping.rs) exercise half-hour offsets and days with 23 or 25 hours. The 16 AI cost data layer tests and 17 grouping tests passed. They supply the time zone and overlap evidence separately from the desktop command tests. The filtered desktop Statistics run passed 16 tests. Two AI cost synchronization tests were excluded because they try to fetch the public model price list from GitHub. The local data layer tests exercise the import gate and stored reads.

### 2.3. Update progress and locking

[PersonWorkUpdateStages](../../../packages/apps/web_frontend/src/components/PersonWorkUpdateStages.vue) renders the stages with a 3-rem spinner. The [stage helper](../../../packages/apps/web_frontend/src/lib/person_work_update_stages.ts) keeps the last report per stage and calculates status and percentage. The [desktop synchronization command](../../../packages/apps/desktop_tauri/src/statistics/person_work.rs) forwards `PersonWorkProgress` on its `onProgress` channel, with `repository`, `stage`, `doneCount`, `totalCount`, and `isFinished`. The [Git reader](../../../submodules/heidrun_data/packages/data_layers/data_layer_source_control/src/git/git_reader.rs) reports progress by 500-commit batches. The [GitHub reader](../../../submodules/heidrun_data/packages/data_layers/data_layer_code_hosting/src/github/github_reader.rs) uses pages of up to 100 and a total from `totalCount` only for reads from the beginning. Refresh functions report stage starts and completions, including the write stages.

The [database lock](../../../submodules/heidrun_data/packages/apps/heidrun_data/src/database_lock.rs) serializes writes from the desktop synchronization commands and `heidrun_data update`. The old sentence naming `user_activity_records_in_range` as a lock holder is superseded by the [desktop User activity code](../../../packages/apps/desktop_tauri/src/statistics/user_activity_records.rs). `user_activity_synchronize` takes the record file lock and the database write lock. The read command is read-only.

### 2.4. Input and progress evidence

[PersonWorkTab tests](../../../packages/apps/web_frontend/src/components/PersonWorkTab.test.ts) cover the labels, compact controls, left and right placement, source-dependent controls, and the progress rows and unknown-total state. The placement tests check markup and classes in a simulated page. [Stage helper tests](../../../packages/apps/web_frontend/src/lib/person_work_update_stages.test.ts) cover waiting, reporting, completion, percentage and zero or unknown totals. The [desktop progress test](../../../packages/apps/desktop_tauri/src/statistics/person_work.rs) and the [source control](../../../submodules/heidrun_data/packages/data_layers/data_layer_source_control/src/refresh.rs) and [code hosting](../../../submodules/heidrun_data/packages/data_layers/data_layer_code_hosting/src/refresh.rs) refresh tests exercise the reported stage order and counts. The focused refresh runs passed three tests in each data layer.

## 3. Product review

### 3.1. Folder or project root

AI cost line 14 refers to the chosen Workspace folder. The [desktop command](../../../packages/apps/desktop_tauri/src/statistics/ai_cost.rs) resolves each folder to its [nearest project root](../../../packages/apps/desktop_tauri/src/project.rs) before reading. Choosing a Workspace below a project root can therefore include Chats from a sibling of that Workspace inside the same project. The desktop test checks that two folders resolving to one root count once. Recommend retaining project-root scope and making the scope explicit in the Workspace tooltip if the developer expects folder-level selection. Exact folder scope would change the totals and the import key.

### 3.2. AI cost empty range message

Work of one person source line 17 describes the empty condition as no usage in 30 days. [PersonWorkTab](../../../packages/apps/web_frontend/src/components/PersonWorkTab.vue) checks the selected range, but the [English message](../../../packages/apps/web_frontend/src/i18n/locales/en/statisticsModal.json) always says “No coding agent used tokens in the last 30 days.” The existing empty-range tests cover no tokens and no chart with empty fixtures. They do not assert that the message agrees with a shorter range containing no tokens while an older Slot has usage. Recommend keeping the selected-range calculation and making the message name the selected range.
