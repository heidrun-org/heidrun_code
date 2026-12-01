# Composition bar and Voice input controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1154](https://github.com/heidrun-org/heidrun_code/issues/1154)

## 0. Introduction

### 0.1. Scope

See the [Composition bar definition](../glossary/workspaces_tabs_and_panes.md#211-composition-bar), [Voice input terms](../glossary/voice_input.md), [Composition bar behaviour](../behaviour/composition_bar.md), and the [conversion record](../migration_reference/composition_conversion.md).

## 1. Pane header and Settings window

The first button in a terminal Pane header after any Usage wheel is the Composition bar toggle, before the Macro menu. The button has a text-cursor icon, a screen reader label, and a tooltip. The button is available with Voice input on or off. When the bar is open, the button has the orange pressed appearance used by the pin button. Click the toggle again or press Escape in the bar to close the bar. The Composition bar has no separate **Close** button. [Pane header](../../../packages/apps/web_frontend/src/components/PaneCard.vue).

In **Coding agents** in the Settings window, **Show the composition bar when starting a coding agent** has a circled question mark that opens an Information card. See [automatic opening](../behaviour/composition_bar.md#1-opening-closing-and-keeping-a-draft). [Settings control](../../../packages/apps/web_frontend/src/components/settings/SettingsAgentsSection.vue).

## 2. Layout, images, and Big view

The bar sits below its terminal inside the Pane, in the same place in Zen Mode. A closed bar takes no height. When open, the bar takes space from its own terminal. See [Composition bar appearance](../styling/panes_and_composition_bar.md#4-composition-bar) for shared spacing, sizes, and control styling.

When there are images, the upper area shows only thumbnails, one per image, without an image count. A thumbnail is 144 by 96 pixels and shows an image icon while its preview is loading. Each thumbnail has a rounded, 30 pixel remove button at the upper right. Removing the last image removes the thumbnail area and keeps the Composition bar open.

The final line contains the plus button, multiline text input, **Send**, and the [Push-to-talk button](../glossary/voice_input.md#12-push-to-talk-button) at the right when **Enable voice input** is on. The plus button stays on that line as images come and go. The buttons use icons with screen reader labels. The plus button opens the system picker for multiple image files. The **Send** tooltip identifies Enter as the shortcut. The text input has a screen reader label and a placeholder. An empty input stays one line high, even with a long placeholder. The input grows with the text to 160 pixels, then scrolls. Enter in the input sends and Shift+Enter adds a line. [Composition bar component](../../../packages/apps/web_frontend/src/components/CompositionBar.vue).

Click a thumbnail to open the [Big view](../glossary/workspaces_tabs_and_panes.md#212-big-view). A solid rounded label directly below the large image shows the file name and the position, such as **2 of 3**. With several images, the two side buttons and the Left and Right keys select the previous or next image, wrapping around at either end. Escape, the close button, or a click beside the image closes the Big view. The Big view handles these keys before the terminal and the Composition bar. [Big view design](https://github.com/heidrun-org/heidrun/issues/712) · [Big view component](../../../packages/apps/web_frontend/src/components/ImageViewer.vue).

## 3. File drop feedback

While files are dragged over an open Composition bar, a layer covers the whole bar under the pointer. The layer moves or clears as the pointer leaves the bar and clears when the drag leaves the window or on drop. See [Drop previews](../styling/panes_and_composition_bar.md#3-drop-previews) for its appearance.

On macOS, the system draws the dragged image and cursor above the application page. The historical native-window observation found that the cursor can show a green plus sign over the whole window, including a terminal or a closed Composition bar. The layer over a Composition bar is the application's drop cue. See [drop behaviour](../behaviour/composition_bar.md#2-adding-and-sending-images-and-text) and the [native-window evidence](../migration_reference/composition_conversion.md#22-native-file-drops). [Image drop design](https://github.com/heidrun-org/heidrun/issues/785).

## 4. Voice input in the Composition bar

During recording, waiting for transcription, and transcription, the [Level bars](../glossary/voice_input.md#13-level-bars) and elapsed recording time sit at the right end of the text input. A small X button to the left of the Level bars cancels Voice input while keeping the draft and bar. An error appears on a line beneath the text input of the owning bar. **Send** is dimmed while the bar is waiting to send its own Voice input. [Voice input controls](https://github.com/heidrun-org/heidrun/issues/662) · [Composition bar component](../../../packages/apps/web_frontend/src/components/CompositionBar.vue).

While waiting, an empty input shows **Waiting for Whisper…** and the Push-to-talk button has the tooltip **Waiting for Whisper, which changes the speech of another composition bar into text…**. The Level bars and button indicator are orange while waiting and green during transcription, and the elapsed time stays at the recording length. The Push-to-talk button is disabled for that bar in both states. See [Composition bar appearance](../styling/panes_and_composition_bar.md#4-composition-bar) and the [wave timing and colors](../migration_reference/composition_conversion.md#23-voice-input-and-indicators). With **Reduce motion**, the waiting and transcription dots change color without moving. [Transcription animation](https://github.com/heidrun-org/heidrun/issues/820) · [Waiting and transcription](https://github.com/heidrun-org/heidrun_code/issues/868).

## 5. Recording icon on Tabs and Workspaces

The [Recording icon](../glossary/voice_input.md#15-recording-icon) is a filled microphone after the name on the Tab button and on the Workspace buttons in the Needs you sidebar section and the Workspace status bar Information card. The icon is red during recording, orange while waiting, and green during transcription. Its tooltip and screen reader label describe the current state, including **Voice input is recording** during recording. See [Recording icon priority](../behaviour/composition_bar.md#4-recording-icon-priority). [Recording icon states](https://github.com/heidrun-org/heidrun_code/issues/1064) · [Recording icon component](../../../packages/apps/web_frontend/src/components/VoiceRecordingIcon.vue).
