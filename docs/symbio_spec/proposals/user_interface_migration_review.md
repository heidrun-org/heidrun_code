# User Interface migration review

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Proposal for joint review
- Related framing: [User Interface migration inventory](../migration_reference/user_interface_inventory/README.md)
- Related issue: [issue 1142](https://github.com/heidrun-org/heidrun_code/issues/1142)

## 0. Introduction

### 0.1. Scope

These questions are still open after the User Interface migration. The [retirement record](../migration_reference/retirement.md) describes the transferred source and its current destinations. The [previous review draft](https://github.com/heidrun-org/heidrun_code/blob/7b1a2738cb154e0067263d3c8373db60feb56ea4/docs/symbio_spec/proposals/user_interface_migration_review.md) preserves the original routing questions.

## 1. Questions for the joint review

| Question | Evidence and proposed treatment |
| --- | --- |
| Which File view pane restrictions should be kept? | The source and code leave three points for review. Remove the outside-file setting if no current action uses the setting. Confirm whether Git metadata files should be refused on the editing read as well as on write. Confirm how HTML Preview should handle symbolic links inside a project and response cache headers. [File view pane review](../migration_reference/file_view_conversion.md#4-review) |
| Which Pane controls need a product decision? | Keep the current restriction on moving Pinned panes until the intended scope is confirmed. Check a live Codex startup before revising the terminal theme color claim. Confirm whether a focused file editor should take priority over Pane focus history for the Command with bracket shortcuts. [Pane controls review](../migration_reference/pane_controls_conversion.md#3-review-questions) |
| Where should the Information card arrow point for a Terminal reference that wraps across several rows? | The source describes the midpoint of the reference. The current implementation uses the midpoint of the terminal for wrapped references. Decide whether the card should keep the centered placement or point to a specific part of the wrapped reference. [Text detection conversion record](../migration_reference/text_detection_conversion.md#3-verification-and-review-notes) |
| Which Statistics results and defaults need a decision? | Decide whether the User activity total uses the displayed Slot interval or a common time boundary. Show the actual record path when the data folder is overridden. Make AI cost scope and the empty-state range explicit. Confirm the selected-Workspace-first fallback. [User activity review](../migration_reference/activity_conversion.md#3-product-review) · [Data review](../migration_reference/statistics_data_conversion.md#3-product-review) · [Chart review](../migration_reference/statistics_charts_conversion.md#3-conversion-review) |
| How should Launcher lists handle invalid data? | Preserve the documented hide-on-error and unique identifier rules. The current list can keep the last valid user-level entries after an error and can show an identifier collision across levels. Report a collision before choosing an action for the identifier. [Launcher review](../migration_reference/sidebar_conversion.md#3-review) |
| Which Merge window checks and states need to agree with the source? | Require a known source commit before merging, block confirmation when fresh details or settings are unavailable, and keep approval badge appearance consistent across the Merge bar and Merge window. [Code hosting review](../migration_reference/code_hosting_conversion.md#3-product-review) |
| How should Past chats and Dynamic topics handle pending or external work? | Describe the visible list during a pending sort. State whether Keyword extraction can read reference titles from a hosting service. Require Dynamic topics to be on before rebuilding clusters and use the loaded Chat count for common topics. [Past chats review](../migration_reference/past_chats_conversion.md#3-review) · [Dynamic topics review](../migration_reference/dynamic_topics_conversion.md#3-review) |
| Which Heidrun Code Dashboard rules need a decision? | Keep independent saved ports and report a listen error when a port is occupied. Confirm whether successful paired reads should reset the bad-key count, whether the sidebar should show the raw Claude Code status, and where the blocked-sector glow applies. [Dashboard network and data review](../migration_reference/dashboard_data_conversion.md#4-review) · [Dashboard rendering review](../migration_reference/dashboard_view_conversion.md#4-review) |
