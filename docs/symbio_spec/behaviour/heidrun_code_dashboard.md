# Heidrun Code Dashboard model and statuses

- Created: 28 November 2026
- Last updated: 6 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1168](https://github.com/heidrun-org/heidrun_code/issues/1168)

## 0. Introduction

### 0.1. Scope

The [Heidrun Code Dashboard model](../glossary/heidrun_code_dashboard.md#14-heidrun-code-dashboard-model) is shared by the Dashboard over the main window, the Separate Heidrun Code Dashboard window, and the local network page. The rules below cover the hierarchy and identity, the link to live observations, status and coverage, and message and task text. See the [Dashboard controls](../user_interface/heidrun_code_dashboard.md), [local network access](../platform_support/heidrun_code_dashboard.md), and [conversion record](../migration_reference/dashboard_data_conversion.md).

## 1. Hierarchy and identity

A Workspace appears when its first coding agent is attached and stays visible while any coding agent is attached, including an idle coding agent. The Workspace disappears when its last coding agent closes or detaches. [Issue 1231](https://github.com/heidrun-org/heidrun_code/issues/1231).

Heidrun contains Workspaces in Workspace number order. Each Workspace contains its Tabs in Tab number order. A Tab has one coding agent for each Pane in which Herdr detects a coding agent. A Tab can have several coding agents or none. The Workspace keeps its saved folder even if a Pane changes its working folder. The live hierarchy uses observed Subagents. The data layer table for Subagent configuration describes a different concept.

A Codex child Chat sits under its observed parent. If the parent is missing, the child appears under the coding agent with a notice that the parent was not observed.

The model keeps the Herdr session and the Workspace, Tab, Pane, terminal, Chat, and Subagent identifiers distinct. A coding agent's graph identity uses the terminal identifier and the kind of coding agent. The node follows a Pane move to the current Workspace or Tab as the terminal identifier stays the same. It disappears when the terminal no longer runs a coding agent. Another kind of coding agent in that terminal gets a different node. A Claude Code Subagent's identity combines its session and Subagent identifiers. A Codex child Chat uses its Chat identifier. Names, titles, descriptions, nicknames, and folders are labels. Equal labels leave items separate. [Model builder](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_model_builder.ts), [Workspace, Tab, and Pane glossary](../glossary/workspaces_tabs_and_panes.md), [data and statuses request](https://github.com/heidrun-org/heidrun_code/issues/970).

## 2. Matching panes to observations

A Claude Code session matches a Pane through the Pane's `hd_sid` token. A Pane without the token matches only when the observer recorded both the same Pane identifier and the same Herdr socket. When several such snapshots match, the most recent wins. Without a matching session the Pane is **not observed**. This can happen when observation is off or the observer was not loaded in the session.

A Codex root Chat matches only through the Pane's `agent_session`. A Pane without this Chat identifier is **unmatched**. A Pane with the identifier but without the root Chat observation is **unmatched** when the shared Codex server is connected and **not observed** otherwise. A root Chat that still has a Pane reference but is reported as `notLoaded` gives a **stale** Chat reference and no descendants under the Pane. An unclaimed observation stays available as unclaimed information without a drawn link to a Pane. [Model tests](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_model_builder.test.ts), [collection architecture](../../architecture/heidrun_code_dashboard_live_information.md#code-and-next-integration-work).

## 3. Runtime facts and pending attention

Each coding agent and Subagent keeps four separate facts.

1. The runtime status from Herdr, the Claude Code observation passed through the collector, or the shared Codex server, including active flags where Codex supplies them. The model keeps this status separately from the Visible status. The Claude Code collector maps pending, waiting, and running Subagents to the recorded runtime status `running`.
2. The last turn or run outcome when available, such as completed, failed, killed, interrupted, in progress, or unknown.
3. Pending questions or approvals and their requesters. A Subagent request includes its parent and requester role where available.
4. Freshness, recorded as fresh, stale, not observed, or unmatched.

A typed Claude Code question or approval asks the developer to answer. A Codex `waitingOnUserInput` flag also asks the developer to answer. A Codex `waitingOnApproval` flag leaves the reviewer unknown because an automatic reviewer can answer. A Blocked status alone does not identify a request that the developer must answer. [Runtime and attention tests](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_model_builder.test.ts).

## 4. Visible status and coverage

### 4.1. Status of each item

The visible statuses are Working, Blocked, Finished, and Idle. The Dashboard shows unknown when there is no known status.

| Item | Visible status |
| --- | --- |
| Coding agent | Herdr supplies the status. Its `working`, `blocked`, `done`, `idle`, and `unknown` are shown as Working, Blocked, Finished, Idle, and unknown respectively. Live observations add details without replacing the visible status from Herdr. |
| Claude Code Subagent | A running Subagent is Working or, with a pending request of its own, Blocked. Completed, failed, and killed runs are Finished and retain their distinct outcomes. A status without a known mapping is unknown. |
| Codex child Chat | An active child Chat is Working or, with a `waitingOnApproval` or `waitingOnUserInput` flag, Blocked. An idle or `notLoaded` child following a completed or failed turn is Finished and retains the outcome. Other idle or `notLoaded` child Chats are Idle, including when there is no turn or the last turn was interrupted. A system error or unknown native status gives unknown. |

A stale Subagent observation shows unknown while keeping the native status as a fact. The model marks observations stale when the collector reports them as stale or the shared observation is older than ten seconds. Notices preserve failures, killed and interrupted runs, system errors, unknown statuses, stale observations and stale Chat references, unobserved or unmatched items, truncated children, and unobserved parents. The collector aims to read every two seconds while a view is registered. [Status tests](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_status.test.ts), [collector and freshness notes](../migration_reference/dashboard_data_conversion.md#2-implementation-notes).

### 4.2. Status of a group

A Tab, Workspace, or Heidrun takes the first status present among its coding agents and Subagents in this order: Blocked, Working, Finished, Idle. A group with items and no known status shows unknown. An empty group is Idle. [Status aggregation](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_status.ts).

### 4.3. Coverage and counters

Each group keeps a total count and counts of unknown, stale, unmatched, and unobserved items. Workspace and Tab details show their coverage with status. Shared coverage notices keep incomplete observation apparent across selections. Status counters count coding agents and Subagents separately, once per node identifier, and use the whole model regardless of filtering.

Codex coverage is pending before the first collection. When Herdr supplies the Panes and none has a Codex Chat, the server is not needed and the collector skips the request. When the collector cannot read the Panes, it reports Codex coverage as unavailable because the set of Chats is unknown. The pending and not-needed states are treated as disconnected for matching and do not raise a Codex server notice. An unavailable server reason appears in its own notice instead of also counting as a source error. [Coverage request](https://github.com/heidrun-org/heidrun_code/issues/1016), [collector](../../../packages/apps/desktop_tauri/src/heidrun_code_dashboard/collector.rs).

## 5. Messages and task texts

### 5.1. Message records

A message record keeps its identifier, both endpoints, the time, delivery (queued, received, failed, or unknown), and text availability. Queued delivery gives no evidence that the recipient read the message. The source and session or Chat identify the scope of a message identifier. Duplicate observations in that scope become one record. A received or failed report takes precedence over a queued report, which takes precedence over unknown delivery. Equal-priority reports keep the first record.

An endpoint links only through an explicit session, Codex Chat, or same-session Subagent identifier. Missing or ambiguous identifiers stay unmatched. For Codex messages the current source provides no readable text, so the record stores no text and the view says **Content not exposed by Codex**.

New messages are records with previously unseen identifiers. The first set of observations sets the baseline without showing old messages as new. Losing all observations resets the baseline, so returning observations also produce no initial message replay. [Message tests](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_messages.test.ts), [historical observation evidence](../../architecture/heidrun_code_dashboard_live_information_evidence.md).

### 5.2. Task texts

A Subagent's starting text is **Initial instructions**. The most recent readable message addressed to an item is **Last prompt**. Both labels describe what was observed and give no conclusion about the task now under way. [Task text control](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/HeidrunCodeDashboardTaskTexts.vue), [model builder](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_model_builder.ts).
