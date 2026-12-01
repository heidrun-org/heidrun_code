# Composition bar and Voice input behaviour

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1154](https://github.com/heidrun-org/heidrun_code/issues/1154)

## 0. Introduction

### 0.1. Scope

See the [Composition bar and Voice input controls](../user_interface/composition_bar.md), [Voice input terms](../glossary/voice_input.md), and the [conversion record](../migration_reference/composition_conversion.md).

## 1. Opening, closing, and keeping a draft

Each terminal Pane keeps its own Composition bar visibility, text, and images. Several Composition bars may be open at once. Changing focus leaves the visibility and draft of each bar in place, including when a Pane is shown in Zen Mode. The header toggle opens an empty bar after the previous draft was cleared. Hiding the bar with the toggle or Escape closes that bar, clears its draft and images, and cancels any Voice input owned by that bar. Sending keeps the bar open. [Composition bar state](../../../packages/apps/web_frontend/src/stores/composition_bar.ts) · [Close and toggle implementation](../../../packages/apps/web_frontend/src/lib/image_drop.ts).

**Show the composition bar when starting a coding agent** is off by default and persists across restarts. With the switch on, a new Pane that starts directly with a coding agent opens its Composition bar. This applies to a new Tab, split Pane, first Pane of a new Workspace when it starts the default coding agent, resumed Chat, or new Launcher Pane for a **Coding agent** or a command whose first word is `claude`, `codex`, or `agy`. Returning to or rerunning an existing Launcher Pane preserves its visibility. Changing the switch leaves existing Composition bars as they are. With the switch off, new coding agent Panes start with the bar closed. A plain terminal starts with the bar closed. [Coding agent launch](../../../packages/apps/web_frontend/src/stores/agents.ts) · [Launcher tests](../../../packages/apps/web_frontend/src/stores/project_composition_bar.test.ts) · [Settings tests](../../../packages/apps/web_frontend/src/components/settings/SettingsAgentsSection.test.ts).

The visibility of individual Composition bars is kept in memory. During startup with the switch on, Heidrun Code opens the Composition bars of Panes already running Claude Code, Codex, or Antigravity in the first list from Herdr. Plain terminals and coding agents first discovered in a later list are outside this startup rule. [Startup rule](https://github.com/heidrun-org/heidrun_code/issues/865) · [Startup tests](../../../packages/apps/web_frontend/src/stores/session_composition_bar_at_start.test.ts).

## 2. Adding and sending images and text

Files chosen in the system picker go to the Composition bar that opened the picker even if focus changes. A file drop goes only to the open Composition bar under the pointer, regardless of focus. A drop elsewhere leaves focus and all Composition bars as they were. Adding images puts them in the draft and gives the text input of that bar the keyboard. No image is pasted until send. Each path is added at most once per Composition bar. Files without a supported image extension are ignored. When none of the dropped files is an image, Heidrun Code shows **This file is not an image**. [File drop rule](https://github.com/heidrun-org/heidrun/issues/785) · [Drop tests](../../../packages/apps/web_frontend/src/app_image_drop.test.ts) · [Image handling](../../../packages/apps/web_frontend/src/lib/image_drop.ts).

**Send** or Enter in the text input sends to the terminal of the Pane that owns the Composition bar. Images paste one at a time, half a second apart. Heidrun Code then writes any non-empty text and presses Enter in that terminal, allowing another half-second after the final image. A draft with only images or with whitespace-only text pastes the images without submitting a line. On success, the draft clears, the bar stays open, and the keyboard returns to that terminal. Changing the selected Pane does not redirect the send. If an image cannot be pasted, the images already pasted are removed, the unpasted images and text stay, and Heidrun Code shows the error. [Send implementation](../../../packages/apps/web_frontend/src/components/CompositionBar.vue) · [Composition bar tests](../../../packages/apps/web_frontend/src/components/CompositionBar.test.ts).

## 3. Recording, transcription, and cancellation

All Panes share one microphone. A press in another Composition bar with a ready model can still be made while the microphone is in use. The press keeps the current recording going and shows a notification that names the recording Tab and Workspace, including when the recording Workspace is already selected. For example, **You cannot record: the tab “build” of the workspace “heidrun” is recording.** The developer can return to that Tab to stop the recording. [Cross-Pane recording rules](https://github.com/heidrun-org/heidrun_code/issues/762) · [Voice input tests](../../../packages/apps/web_frontend/src/lib/voice_input.test.ts).

Once a recording stops, Whisper changes the recordings into text one at a time in recording order. A bar waits when another recording is ahead of the bar in the queue. Another eligible Composition bar can record while a recording is waiting or being transcribed. Switching Panes, Tabs, or Workspaces keeps the recording and its eventual text with the bar that started it. The transcribed text is added to the end of that bar's draft, with a space when needed. Errors are shown only in the bar that owns the failed operation. [Transcription queue](https://github.com/heidrun-org/heidrun_code/issues/868) · [Queue and draft tests](../../../packages/apps/web_frontend/src/lib/voice_input.test.ts).

The X button cancels recording, waiting, or transcription for its Composition bar and preserves the bar and draft. Cancelling a waiting recording removes the recording from the queue and discards the audio. Cancelling an active transcription drops any late result and the queue continues when the current transcription call returns. [Cancellation implementation](../../../packages/apps/web_frontend/src/lib/voice_input.ts).

When the bar is recording, **Send** and Enter in the text input first stop the recording. When the bar is waiting or transcribing, the send waits for that bar's own result in queue order. Heidrun Code appends the text before sending any images and the entire draft. If Voice input fails during the send, nothing is sent and the bar stays open with the error. Cancelling Voice input during the wait also aborts the send. [Send and Voice input tests](../../../packages/apps/web_frontend/src/components/CompositionBar.test.ts) · [Queue tests](../../../packages/apps/web_frontend/src/lib/voice_input.test.ts).

## 4. Recording icon priority

A Tab or Workspace with several active Panes shows recording first, then transcription, then waiting. The Recording icon disappears when the last applicable Voice input activity ends, including on error or cancellation. [Recording icon priority](https://github.com/heidrun-org/heidrun_code/issues/1064) · [State selection](../../../packages/apps/web_frontend/src/lib/voice_input.ts).
