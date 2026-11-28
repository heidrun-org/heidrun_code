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
| Which group should go first? | **Workspaces, Tabs, and commands** is a candidate because Workspace opening is a bounded flow with recent issues and tests. **Window, Settings, and terminal references** has a smaller Text detection option with substantial glossary overlap. **Panes** provides the strongest links to the existing Styling work but touches more controls and requires more shared decisions. Choose the first group together. [Workspace opening](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/workspaces_tabs_and_panes/workspace_opening.md#L12-L28) · [File explorer tests](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/packages/apps/web_frontend/src/components/FilesPanel.test.ts#L466-L512) · [Text detection settings](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/window/settings_text_detection.md#L10-L18) |
| What is editable in a File view pane? | The folder overview calls the File view pane read-only. The focused editing rule and the editor test show that code and Markdown in Raw can be edited. Treat the overview wording as stale and retain the current distinction between editing and preview. [Source overview](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/workspaces_tabs_and_panes/README.md#L16) · [Editing rules](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/workspaces_tabs_and_panes/file_view_pane_editing.md#L12-L19) · [Editor test](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/packages/apps/web_frontend/src/components/FileView.test.ts#L185-L197) |
| How should Pane header visibility be stated? | The source says every Pane has a Zen Mode button and separately says Pane header controls appear on hover. Preserve the distinction between a control being available and being visible. Link to the existing [Pane header styling](../styling/panes_and_composition_bar.md#2-pane-headers) for tint and spacing. Verify the precise Zen Mode and inactive Pane cases during conversion. [Pane header rules](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/workspaces_tabs_and_panes/pane_headers.md#L12-L28) |
| Which Text detection wording should carry over? | Use the pinned three-switch wording and the [existing Text detection definition](../glossary/information_cards_and_text_detection.md#12-text-detection). The pinned source explicitly lists older detections that have no actions. Keep settings placement in User Interface and the switches’ effects and saved choices in Behaviour. [Current source](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/window/settings_text_detection.md#L10-L18) · [Removed actions and image previews](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/window/terminal_text_detection_other_families.md#L10-L16) · [Settings tests](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/packages/apps/web_frontend/src/components/settings/SettingsTextDetectionSection.test.ts) |
| Which chart rules already have a home? | The [Slot and Average per day definitions](../glossary/statistics.md) are already in Glossary. Keep selector placement, chart labels, and Information card layout in User Interface. Slot calculations and defaults belong in Behaviour. The pinned source and implementation tests list four time ranges, so older 7- and 30-day-only wording needs care. [Slot rules](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/window/statistics_person_work_slots.md#L12-L33) · [Range and average tests](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/packages/apps/web_frontend/src/components/PersonWorkTab.test.ts#L443-L499) |
| How should the migration preserve platform and engineering requirements? | Keep local network and renderer scope visible for the Heidrun Code Dashboard and Heidrun Code Mobile. Link to existing [platform appearance rules](../platform_support/appearance.md). Keep collectors, storage, test wiring, and application-development boundaries with their engineering owners. Review approval before converting a platform promise. [Dashboard network rules](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/heidrun_code_dashboard/heidrun_code_dashboard_local_network.md) · [Mobile screens](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/heidrun_code_mobile/screens.md) · [Window startup rules](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/window/window_state_and_start.md) |

## 2. Groups and passage counts

| Source group | Files | Passages | Review scope |
| --- | --- | --- | --- |
| [Scope and navigation](../migration_reference/user_interface_inventory/scope.md) | 2 | 9 | Source overview and index. |
| [Workspaces, Tabs, and commands](../migration_reference/user_interface_inventory/workspaces.md) | 6 | 75 | Workspace creation, selection, refresh, and the Tab bar. |
| [Panes, file views, and the Composition bar](../migration_reference/user_interface_inventory/panes.md) | 12 | 280 | Pane controls, moving and focusing Panes, file views, Composition bar, and recording across Panes. |
| [Sidebars, Launchers, and User activity](../migration_reference/user_interface_inventory/sidebar_navigation.md) | 6 | 105 | Sidebar layout, Clipboard, Needs you, Launchers, and User activity. |
| [Source control, Code hosting, and files](../migration_reference/user_interface_inventory/source_and_files.md) | 8 | 116 | Source control, Code hosting, File explorer, Search in files, and their actions. |
| [Past chats and Dynamic topics](../migration_reference/user_interface_inventory/past_chats.md) | 19 | 126 | Past chats controls, list, topic extraction, and Information cards. |
| [Window, Settings, and terminal references](../migration_reference/user_interface_inventory/window_and_settings.md) | 17 | 306 | Window layout and startup, settings, skill search, Status bar, and terminal links. |
| [Statistics](../migration_reference/user_interface_inventory/statistics.md) | 15 | 270 | Work of one person, User activity, chart interactions, and data read and synchronization. |
| [Heidrun Code Dashboard](../migration_reference/user_interface_inventory/dashboard.md) | 8 | 163 | Display modes, model, graph, live observation, and local network access. |
| [Heidrun Code Mobile](../migration_reference/user_interface_inventory/mobile.md) | 3 | 33 | Phone screens, navigation, pairing, available actions, and restrictions. |

## 3. Handoff

Review the suggested boundaries, decide which group goes first, and open the conversion issue for that group. Keep the existing source documentation and approved Symbiospec wording in place during the inventory. Record unresolved wording and approval evidence with the affected passage.
