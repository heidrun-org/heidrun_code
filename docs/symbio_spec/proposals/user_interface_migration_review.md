# User Interface migration review

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Proposal for joint review
- Related framing: [User Interface migration inventory](../migration_reference/user_interface_inventory/README.md)
- Related issue: [issue 1142](https://github.com/heidrun-org/heidrun_code/issues/1142)

## 0. Introduction

### 0.1. Scope

All 96 Markdown files and 1,483 review passages in /docs/agents_rules/user_interface are mapped at the [pinned dev_jerome revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7). Use the [inventory index](../migration_reference/user_interface_inventory/index.md) to inspect a source passage and its proposed destination. The inventory links to 78 existing test files where the source names them. Related issue links are evidence leads. Passage links and initial routing were generated from the source structure and wording. The examples below were cross-checked against the related documentation and tests. Review the proposed routes before using them as specification wording.

### 0.2. How to apply the map

Put screens, controls, placement, navigation, and interaction cues in User Interface. Put conditions, inputs, actions, and results in Behaviour. Reuse the Glossary for names and Styling for shared and feature-specific visual treatment already specified there. Document platform constraints or engineering obligations in their own area. Split mixed passages when converting. Preserve the approval source when it is known and flag the wording where the implementation or evidence differs.

## 1. Questions for the joint review

| Question | Evidence and proposed treatment |
| --- | --- |
| Which File view pane restrictions should be kept? | The source and code leave three points for review. Remove the outside-file setting if no current action uses the setting. Confirm whether Git metadata files should be refused on the editing read as well as on write. Confirm how HTML Preview should handle symbolic links inside a project and response cache headers. [File view pane review](../migration_reference/file_view_conversion.md#4-review) |
| Which Pane controls need a product decision? | Keep the current restriction on moving Pinned panes until the intended scope is confirmed. Check a live Codex startup before revising the terminal theme color claim. Confirm whether a focused file editor should take priority over Pane focus history for the Command with bracket shortcuts. [Pane controls review](../migration_reference/pane_controls_conversion.md#3-review-questions) |
| Where should the Information card arrow point for a Terminal reference that wraps across several rows? | The source describes the midpoint of the reference. The current implementation uses the midpoint of the terminal for wrapped references. Decide whether the card should keep the centered placement or point to a specific part of the wrapped reference. [Text detection conversion record](../migration_reference/text_detection_conversion.md#3-verification-and-review-notes) |
| Which Statistics results and defaults need a decision? | Decide whether the User activity total uses the displayed Slot interval or a common time boundary. Show the actual record path when the data folder is overridden. Make AI cost scope and the empty-state range explicit. Confirm the selected-Workspace-first fallback. [User activity review](../migration_reference/activity_conversion.md#3-product-review) · [Data review](../migration_reference/statistics_data_conversion.md#3-product-review) · [Chart review](../migration_reference/statistics_charts_conversion.md#3-conversion-review) |
| How should the migration preserve platform and engineering requirements? | Keep local network and renderer scope visible for the Heidrun Code Dashboard and Heidrun Code Mobile. Link to existing [platform appearance rules](../platform_support/appearance.md). Keep collectors, storage, test wiring, and application-development boundaries with their engineering owners. Review approval before converting a platform promise. [Dashboard network rules](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/heidrun_code_dashboard/heidrun_code_dashboard_local_network.md) · [Mobile screens](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/heidrun_code_mobile/screens.md) · [Window startup rules](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/window/window_state_and_start.md) |
| How should Launcher lists handle invalid data? | Preserve the documented hide-on-error and unique identifier rules. The current list can keep the last valid user-level entries after an error and can show an identifier collision across levels. Report a collision before choosing an action for the identifier. [Launcher review](../migration_reference/sidebar_conversion.md#3-review) |
| Which Merge window checks and states need to agree with the source? | Require a known source commit before merging, block confirmation when fresh details or settings are unavailable, and keep approval badge appearance consistent across the Merge bar and Merge window. [Code hosting review](../migration_reference/code_hosting_conversion.md#3-product-review) |
| How should Past chats and Dynamic topics handle pending or external work? | Describe the visible list during a pending sort. State whether Keyword extraction can read reference titles from a hosting service. Require Dynamic topics to be on before rebuilding clusters and use the loaded Chat count for common topics. [Past chats review](../migration_reference/past_chats_conversion.md#3-review) · [Dynamic topics review](../migration_reference/dynamic_topics_conversion.md#3-review) |
| Which Heidrun Code Dashboard rules need a decision? | Keep independent saved ports and report a listen error when a port is occupied. Confirm whether successful paired reads should reset the bad-key count, whether the sidebar should show the raw Claude Code status, and where the blocked-sector glow applies. [Dashboard network and data review](../migration_reference/dashboard_data_conversion.md#4-review) · [Dashboard rendering review](../migration_reference/dashboard_view_conversion.md#4-review) |

## 2. Groups and passage counts

| Source group | Files | Passages | Review scope |
| --- | --- | --- | --- |
| [Scope and navigation](../migration_reference/user_interface_inventory/scope.md) | 2 | 9 | Source overview and index. |
| [Workspaces, Tabs, and commands](../migration_reference/user_interface_inventory/workspaces.md) | 6 | 75 | Workspace creation, selection, refresh, and the Tab bar. The five Workspace opening passages have a [conversion record](../migration_reference/workspace_opening_conversion.md). |
| [Panes, file views, and the Composition bar](../migration_reference/user_interface_inventory/panes.md) | 12 | 280 | Pane controls, moving and focusing Panes, file views, Composition bar, and recording across Panes. |
| [Sidebars, Launchers, and User activity](../migration_reference/user_interface_inventory/sidebar_navigation.md) | 6 | 105 | Sidebar layout, Clipboard, Needs you, Launchers, and User activity. |
| [Source control, Code hosting, and files](../migration_reference/user_interface_inventory/source_and_files.md) | 8 | 116 | Source control, Code hosting, File explorer, Search in files, and their actions. |
| [Past chats and Dynamic topics](../migration_reference/user_interface_inventory/past_chats.md) | 19 | 126 | Past chats controls, list, topic extraction, and Information cards. |
| [Window, Settings, and terminal references](../migration_reference/user_interface_inventory/window_and_settings.md) | 17 | 306 | Window layout and startup, settings, skill search, Status bar, and terminal links. The 21 Text detection passages have a [conversion record](../migration_reference/text_detection_conversion.md). |
| [Statistics](../migration_reference/user_interface_inventory/statistics.md) | 15 | 270 | Work of one person, User activity, chart interactions, and data read and synchronization. |
| [Heidrun Code Dashboard](../migration_reference/user_interface_inventory/dashboard.md) | 8 | 163 | Display modes, model, graph, live observation, and local network access. |
| [Heidrun Code Mobile](../migration_reference/user_interface_inventory/mobile.md) | 3 | 33 | Phone screens, navigation, pairing, available actions, and restrictions. |

## 3. Handoff

Review the suggested boundaries for the remaining groups before converting their source passages. Record unresolved wording and approval evidence with the affected passage.
