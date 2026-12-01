# Desktop Voice input controls

- Created: 28 November 2026
- Last updated: 1 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1164](https://github.com/heidrun-org/heidrun_code/issues/1164)

## 0. Introduction

### 0.1. Settings and Composition bar

The desktop controls for [Voice input](../glossary/voice_input.md), [recording and transcription](../behaviour/voice_input.md), and the Word replacement list. See the [Voice conversion record](../migration_reference/voice_conversion.md) for source and test evidence.

## 1. Voice input section

**Voice input** is last in the Settings window and has a microphone icon. Show **Enable voice input**, **Language of the speech**, **Whisper model**, **Maximum recording duration**, **Start flashing red after**, and the [Word replacement list](#3-word-replacement-list). Each option has a [bilingual Information card](settings_window.md#1-information-cards-for-options).

When **Enable voice input** is off, dim and disable the language, model, and recording duration fields. Keep the Word replacement list available. The language choice offers **Detect the language** and 20 languages, named in the current interface language. The model choice shows 12 models and the file size beside each name in decimal megabytes or gigabytes, using **MB** and **GB** in English and **Mo** and **Go** in French. Mark English-only models. The duration fields accept whole minutes. [Voice input request](https://github.com/heidrun-org/heidrun/issues/662) · [Recording duration request](https://github.com/heidrun-org/heidrun_code/issues/868) · [Defaults and ranges](../behaviour/voice_input.md#1-options-and-model-download).

While a model downloads, show the percentage and a progress bar and disable the model choice. After a failed download, show **The download failed. Check the network.** and **Try again**. When the model is missing and no download is in progress or has just failed, show **Download the model**.

## 2. Composition bar

With Voice input enabled, the Push-to-talk button is the last control on the last line of the Composition bar, after **Send**. Open the Composition bar with its switch in the Pane header to reach the button. The button is dimmed while the selected model is unavailable. It shows a microphone during a hold, a square and a title explaining how to stop after a short click, and a spinner for a recording that is waiting for Whisper or being transcribed. The active button flashes red after the recording warning time. With reduced motion on, it shows a steady red outline. See the [recording appearance rules](../behaviour/appearance_states.md#2-pane-and-recording-states) and [Pane styling](../styling/panes_and_composition_bar.md).

The Level bars appear inside the right end of the text input with elapsed minutes and seconds to their right, for example **0:07**. Forty bars represent the last two seconds at 50 milliseconds per bar, newest on the right. Silence is a 4 pixel dot and the loudest levels reach 36 pixels. The bars and time use muted text color. The accessible label is **Level of the voice**. The display reserves up to 40 percent of the input width with a maximum of 340 pixels, clipping the oldest bars first so the draft stays readable.

While the microphone is active the input placeholder says **Listening…**. While queued it says **Waiting for Whisper…** and during transcription it says **Changing the speech into text…**. The bars and recording duration remain visible during the wait and transcription. A small X button 4 pixels to the left of the bars and time cancels the current Voice input activity. The Composition bar shows errors for its own Pane. Microphone permission and missing signal messages direct the developer to **System Settings → Privacy & Security → Microphone**. A no-signal message also asks the developer to try again if macOS just requested permission. [Recording and cancellation](../behaviour/voice_input.md#2-recording-transcription-and-cancellation) · [Composition bar implementation](../../../packages/apps/web_frontend/src/components/CompositionBar.vue).

## 3. Word replacement list

The final option in the Voice input section is **Word replacement list**, with a bilingual Information card. Above the rows, show the column names **Whisper writes** and **Heidrun Code writes instead** and use those names as the accessible names of the inputs. Each row has the two inputs and a trash button with a title containing **Delete the word** and the text Whisper writes.

**Add a word** at the right end of the heading adds an empty row at the bottom and changes to **Cancel**. The new row has a check button, and Enter in either input also submits the row. Disable the check button if **Whisper writes** is blank or only whitespace. Edit an existing row by changing an input and leaving it. The previous text returns if the change is rejected. Show the reason in a red alert for a refusal from the desktop application.

An empty list says **No word in the list.** as plain text. Preserve spaces at the start and end of either input. For example, the Information card illustrates replacing ` at sign ` with `@`. An invalid saved list shows a red alert with the reason and disables the inputs and buttons that alter the list. [Word replacement behaviour](../behaviour/voice_input.md#3-word-replacement) · [Word replacement request](https://github.com/heidrun-org/heidrun_code/issues/836).

### 3.1. Word replacement copy

**Word replacement copy** appears directly above **Word replacement list** and contains **Copy audit prompt** beside **Copy data**. Both buttons have bilingual question-mark Information cards and briefly confirm a successful copy. [Word replacement copy request](https://github.com/heidrun-org/heidrun_code/issues/1206).

**Copy audit prompt** copies instructions for reviewing Voice input transcriptions. The question-mark Information card explains the **Intended words** and **Conversations** filters. The latter includes any date range. The developer can edit, combine, or remove the two filter bullets in the prompt.

The audit checks the existing list and presents proposed replacements with examples. Apply and verify approved entries through the controller after the developer approves each replacement. See [the audit procedure](../../voice_input/improving_word_replacements.md).

**Copy data** copies Markdown with a **Word replacement list** heading and every saved entry in list order. Each entry shows **Whisper writes** and **Heidrun Code writes instead** as quoted values. An empty list copies the heading and the empty-list message. The button is disabled until the list is read and while the saved list is invalid.
