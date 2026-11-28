# Behaviour associated with appearance

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

State changes from the styling source, with links to their visual treatments.

The [migration inventory](../migration_reference/web_styling_migration_inventory.md) and [source material](../migration_reference/web_styling_sources.md) record the original passages, decisions, and test evidence.

## 1. Control states

A disabled control has disabled semantics and cannot be invoked. A busy action can retain its opacity to communicate work in progress. A selected control exposes selection through the appropriate pressed, checked, or selected state. Focus, hover, press, and selection use the [shared control appearance](../styling/shared_appearance.md#3-buttons-and-controls).

Choosing a Color theme applies the selected palette immediately and saves the choice on the current device. The palette works with the current dark or light appearance.

## 2. Pane and recording states

The selected Pane is highlighted when several Panes are visible. With one visible Pane, the selection tint is absent. A blocked Pane keeps its blocked appearance. The drag preview allows pointer events to reach the underlying target, and highlighting the Tab bar plus button does not shift the layout. See [Pane appearance](../styling/panes_and_composition_bar.md).

The Push-to-talk button distinguishes recording, waiting for transcription, and transcription. While Whisper works, the button keeps an active transcription indicator. At startup, Heidrun Code reports the terminal theme’s background and text color to Codex. Implementation and coverage references are in the [migration inventory](../migration_reference/web_styling_migration_inventory.md).

## 3. Sidebar and chart states

File explorer applies the ignored appearance to ignored files, ignored folders, and rows inside them. A new or tracked file keeps the normal appearance. In User activity, a Workspace’s chart color persists when the time range, Slot length, or selected Workspaces change. The exact chart colors and the tests that cover them are listed in [Statistics and Settings styling](../styling/sidebars_status_and_settings.md#3-statistics-and-settings).

Status meaning, priority, and updates follow the [status dot architecture](../../architecture/status_dot.md).
