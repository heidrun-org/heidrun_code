# Pane and Composition bar appearance

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Styling](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

Window frames, Pane edges and headers, drop previews, the Composition bar, and File view pane appearance.

The [migration inventory](../migration_reference/web_styling_migration_inventory.md) and [source material](../migration_reference/web_styling_sources.md) record the original passages, decisions, and test evidence.

## 1. Window frames and Pane edges

The left sidebar, Viewport, and right sidebar use matching borders and rounded outer corners. A Pane reaches the Viewport border without an inset. Adjacent Panes share a single thin line, including vertically stacked Panes and Pinned panes. At the Viewport edge, the frame clips the outer Pane border. Selection and blocked outlines stay visible inside the Pane. The line above the Panes belongs to the Tab bar.

## 2. Pane headers

When several Panes are visible, the selected Pane header uses a tint and other Pane titles and folders use the secondary text color. The tint is distinct in the dark and light appearances. With one visible Pane, the selection tint is absent. A blocked Pane retains its status appearance. The Pane header separator remains visible against the Pane background with contrast of at least **1.1:1** as a decorative separator. The Usage wheel and adjacent Pane header buttons use the same 2 pixel spacing as the buttons within the group. See the [selected Pane decision](https://github.com/heidrun-org/heidrun_code/issues/345).

## 3. Drop previews

The Pane move preview, the highlight of the Tab bar plus button, and the image drop layer share the source appearance of a 3 pixel accent border and a background at 12 percent strength. The highlight fits within the existing Tab bar control bounds. The image drop layer has no added label. [Placement](../user_interface/web_styling_layout.md#1-viewport-and-pane-controls) and [drag Behaviour](../behaviour/appearance_states.md#2-pane-and-recording-states) describe how each appears.

## 4. Composition bar

The source records 14 pixels above and below, 16 pixels at the sides and between lines, and 4 pixels between the controls of the final line. The final line uses an 8 pixel inset on both sides. Its controls are 46 pixels high and its text input text is 20 percent larger than the standard window text. The controls use the shared icon-button appearance at their feature-specific dimensions.

Recording uses the danger color. Waiting for transcription uses the waiting color and transcription uses the success color. The waiting and transcription indicators stay at full opacity. [Open visual checks](../proposals/web_styling_follow_up.md) retain questions about exact spacing, colors, and verification.

## 5. File view pane

A Front matter card has rounded corners and its own background. The Markdown preview uses the Pane surface, while the code view uses the code theme surface. The reviewed coverage of the preview test is limited to its preview class. [File view test](../../../packages/apps/web_frontend/src/components/FileView.test.ts)
