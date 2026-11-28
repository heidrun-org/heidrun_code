# Desktop layout and control placement

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

Placement and visible cues from the web styling migration.

The [migration inventory](../migration_reference/web_styling_migration_inventory.md) and [source material](../migration_reference/web_styling_sources.md) record the original passages, decisions, and test evidence.

## 1. Viewport and Pane controls

The Viewport contains the Panes below the Tab bar. The Tab bar occupies the top corners. Pane edges touch the Viewport or an adjacent Pane, with a shared handle at a resizable join. The selected Pane and blocked Pane have the visual treatments described in [Pane styling](../styling/panes_and_composition_bar.md).

The move preview appears on the applicable half of the destination Pane. The Tab bar plus button highlights when it is the drop target. The Composition bar image drop layer appears over the Composition bar beneath the pointer. These placements use the [shared drop appearance](../styling/panes_and_composition_bar.md#3-drop-previews).

The Pane header holds the title, Usage wheel, and Pane controls. The final line of the Composition bar contains the controls that add content or send it, the text input, and the Push-to-talk button when available. Its start aligns the add icon with the thumbnails above.

## 2. Sidebar and Status bar controls

A sidebar icon marks the selected sidebar section. The Past chats dynamic topic bar uses small controls, and a selected topic also has a distinct visible label. In Code hosting, a row retains its active cue while its Information card is opening or open. The Needs you list keeps the selected Workspace visible through its row highlight. See [sidebar appearances](../styling/sidebars_status_and_settings.md#1-sidebars).

In the branch picker, the search field sits above the list. Git branch controls share a button group, and the host button is part of the relevant branch row. The Workspace Information card indicates which actions are available. See [Status bar appearance](../styling/sidebars_status_and_settings.md#2-status-bar).

## 3. Settings and accessibility

The Color themes section lists Amber, Ocean, Forest, Violet, and Rose with a description beside each name. The selected row has a state cue. The [shared button rules](../styling/shared_appearance.md#3-buttons-and-controls) define focus appearance and labels for icon-only controls. Coding agent statuses have a readable label or accessible name, including with reduced motion.
