# Desktop Voice input and word replacement

- Created: 28 November 2026
- Last updated: 11 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1164](https://github.com/heidrun-org/heidrun_code/issues/1164)

## 0. Introduction

### 0.1. Options, recording, and replacements

The effects of the [desktop Voice input controls](../user_interface/voice_input.md). See the [Voice conversion record](../migration_reference/voice_conversion.md) for the application data files, desktop commands, and verification evidence.

## 1. Options and model download

Voice input is off by default. While it is off the Push-to-talk button is hidden, no new download or recording starts, and turning it off discards an active recording. The default speech language is **Detect the language** and the default Whisper model is `base`. Models ending in `.en` use English regardless of the language setting. [Model and language options](../../../packages/auxiliary/voice_input/src/models.rs) · [Saved defaults](../../../packages/apps/web_frontend/src/stores/settings.ts).

**Maximum recording duration** accepts 2 through 15 whole minutes and defaults to 15. **Start flashing red after** accepts 1 minute through one minute below the maximum and defaults to 10. Lowering the maximum clamps the warning time to the highest allowed value when necessary. At the warning time the active Push-to-talk button shows the recording warning. At the maximum the recording stops automatically, Heidrun Code shows a notification, and the captured audio enters the normal transcription queue.

Enabling Voice input or choosing a model downloads the model when its complete file is missing. A partial download does not become available to Whisper, and an interrupted download removes the partial file. A failed download can be retried. Desktop Voice input uses the network to download the official whisper.cpp model files from Hugging Face. Speech is transcribed locally and stays on the computer. [Voice input request](https://github.com/heidrun-org/heidrun/issues/662) · [Recording duration request](https://github.com/heidrun-org/heidrun_code/issues/868) · [Model downloads](../../../packages/auxiliary/voice_input/src/download.rs).

## 2. Recording, transcription, and cancellation

All Panes share one microphone. Holding the Push-to-talk button for at least 0.3 second records until release. Letting go anywhere in the window, release of Space or Enter on the focused button, or loss of window focus ends a held recording. A shorter click keeps recording until the next press. Pointer release or focus loss after the click has started continuous recording leaves it running. A press that ends before the microphone opens preserves its hold or click outcome. No speech, a recording shorter than 0.3 second, or background noise alone produces no text or error.

Whisper transcribes recordings from the queue in recording order and off the main window thread. The result appends to the draft in the Composition bar that started the recording, separated from existing text by a space when needed. Changing focus leaves the recording and the result in that Composition bar.

**Send** or Enter in that Composition bar stops any recording, waits for its transcription, adds the result, and sends only after that explicit action. Escape and hiding the Composition bar discard an unfinished recording. The X control cancels recording, waiting, or transcription. It discards the audio and any late text or error, preserves the draft and attached images, keeps the Composition bar open, and allows another recording. Cancellation also cancels a pending Send. [Voice input controller](../../../packages/apps/web_frontend/src/lib/voice_input.ts) · [Composition bar tests](../../../packages/apps/web_frontend/src/components/CompositionBar.test.ts).

The first recording can trigger the macOS microphone permission prompt. Refusal or exact-zero microphone input reports a category that the Composition bar explains. Heidrun Code keeps the detailed diagnostic in the developer's terminal and writes Whisper's token logs to its separate log file. The desktop Whisper controls apply to macOS Heidrun Code and write to the Composition bar. Heidrun Code Mobile has its own [browser microphone flow](heidrun_code_mobile.md#2-coding-agent-prompts-and-macros). [Permission and logging evidence](../migration_reference/voice_conversion.md#21-recording-models-and-diagnostics).

## 3. Word replacement

When Voice input applies replacements to a transcription returned to the Composition bar, Heidrun Code shows one notification listing each original word or phrase alongside its replacement. A transcription with no applied replacements shows no replacement notification. [Issue 1261](https://github.com/heidrun-org/heidrun_code/issues/1261).

Heidrun Code applies the [Word replacement list](../glossary/voice_input.md#18-word-replacement-list) before returning the transcription to the Composition bar. A missing list leaves the text unchanged. An invalid list is left intact, reports the reason in the terminal, and returns the original Whisper text.

Matching ignores case. A letter or digit is part of a word. A pattern that starts or ends with a letter or digit cannot match within a longer word at that end. A pattern that starts or ends with a space or punctuation includes that character and needs no additional word boundary at that end. The longest pattern wins at each position. For equal lengths, the earlier entry wins.

A pass reads from left to right. Its replacements can match again in the next pass. For example, **hadron** → **Heidrun** and **heidrun card** → **Heidrun Code** change **hadron card** to **Heidrun Code** in successive passes. The result stops changing at a stable pass. If the text continues to change beyond the ten-pass limit, or a pass after the first would exceed ten times the original size plus 10,000 bytes, use the result of the first pass.

An empty or whitespace-only match is ignored by the replacement function and refused when saving. The editor and command line also refuse duplicate matches regardless of case. Replacement text may be empty. Both interfaces edit individual entries of the same list. While the Voice input section is open the editor reads the file every second so command-line edits appear there. Closing the section stops that polling. [Replacement implementation](../../../packages/auxiliary/voice_input/src/word_replacement.rs) · [Editor polling tests](../../../packages/apps/web_frontend/src/lib/voice_words.test.ts).
