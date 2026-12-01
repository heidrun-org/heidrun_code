# Heidrun Code Mobile behaviour

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1169](https://github.com/heidrun-org/heidrun_code/issues/1169)

## 0. Introduction

### 0.1. Scope

These rules cover the outcome of using [Heidrun Code Mobile controls](../user_interface/heidrun_code_mobile.md). The [Mobile access architecture](../../mobile_access/mobile_access.md) explains pairing and connections between the phone and computer. See [browser support](../platform_support/heidrun_code_mobile.md) and the [conversion record](../migration_reference/mobile_conversion.md).

## 1. Navigation and refresh

The page address includes the current screen after the number sign. Reloading the page and using browser Back or Forward restores the screen in the address. With refreshed data, the current reading position and typed or dictated prompt text stay in place. The Welcome screen works without data from the computer. Opening the application requires pairing with the computer to use connected screens.

## 2. Coding agent prompts and Macros

The Dashboard counts coding agents, and Needs you lists only coding agents needing attention. Plain terminals remain available in Panes. The Microphone button appends the recognized speech to the prompt field. The phone sends the resulting prompt when the developer taps **Send**.

The Macro button requests Macros for the current Pane. Personal Macros come before Project Macros. Heidrun Code replaces Macro variables for that Pane. Selecting a Macro appends the text to the current prompt. Tapping **Send** submits the text for the same guard checks as a typed prompt.

## 3. Plain terminal typing

**Allow typing in terminals from the phone** in desktop **Mobile access** Settings is off by default. With the setting on, the developer confirms before a command field is available. Confirmation is required each time the terminal screen is opened. The computer checks the saved setting for each submitted command and applies the guard checks to the whole command.

## 4. Launchers and guard checks

**Run** opens the Launcher in its own Tab on the computer. **Stop** sends Control-C to a running Launcher’s Tab. A phone prompt, Macro, answer, terminal command, or Launcher uses the same [Guards](../../architecture/guards.md) as on the desktop. When a Guard requires confirmation, the computer runs the specific command after confirmation. A command blocked by the project cannot run.

## 5. Notifications

Tapping **Enable notifications** requests browser permission and subscribes the phone to push notifications when permission is granted. The Dashboard settings sheet can also turn push notifications on or off or show a test notification. See the [Mobile access notification design](../../mobile_access/mobile_access.md#notifications) for the service worker, quiet hours, and notification delivery.
