# Heidrun Code Mobile screens and controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1169](https://github.com/heidrun-org/heidrun_code/issues/1169)

## 0. Introduction

### 0.1. Scope

These controls belong to [Heidrun Code Mobile](../glossary/heidrun_code_mobile.md#11-heidrun-code-mobile). See [Heidrun Code Mobile behaviour](../behaviour/heidrun_code_mobile.md) and the [conversion record](../migration_reference/mobile_conversion.md).

## 1. Shared navigation and Welcome

A screen reached from the [Bottom bar](../glossary/heidrun_code_mobile.md#14-bottom-bar) has a top bar with the Heidrun Code goat icon before the title and a computer connection dot. The square icon takes the text color, measures 24 by 24 pixels, and keeps that size beside a long title. The accessible name is **Heidrun Code**. A connected computer has a static green dot. Coding agent indicators follow the [status dot architecture](../../architecture/status_dot.md).

The Welcome screen displays the baby goat in a large circle, the Heidrun Code name and motto, and **Go to the app** near the bottom. The screens use English and name a coding agent in full.

## 2. Dashboard, Needs you, and Panes

The Dashboard shows how many coding agents need attention, how many are working, and the available usage limits. Tapping a count opens its detail screen. The Dashboard gear opens a settings sheet with **Close** and a **Notifications** section. The section displays the address, browser support, service worker, permission, push status, and any error text. When available, the notification controls include **Enable notifications**, **Turn on the push**, **Turn off the push**, and **Send a test notification**.

**Needs you** shows coding agents waiting for the developer. Blocked coding agents appear first, with their choice menus. **Panes** groups Panes by Workspace and Tab. Each Pane shows a status dot, and a plain terminal carries the **Terminal** label. Tapping the Pane opens its screen.

## 3. Screen of one Pane

A Pane running a coding agent shows the end of its output in terminal colors. A blocked coding agent shows its choice menu and **Refuse**. The top bar holds the [Macro button](../glossary/heidrun_code_mobile.md#16-macro-button). The prompt field has **Send**, **Interrupt** while the coding agent is working, and a [Microphone button](../glossary/heidrun_code_mobile.md#17-microphone-button) when the browser supports speech recognition.

A [plain terminal on the phone](../glossary/heidrun_code_mobile.md#15-plain-terminal-on-the-phone) shows terminal output and a line explaining whether typing is available. The plain terminal has neither a Macro button nor an Interrupt button. With typing enabled, **Type in this terminal…** opens a warning sheet. **Yes, let me type** reveals the command field.

## 4. Launchers and guard confirmation

The Launchers screen groups Launchers by Workspace. Personal Launchers precede project Launchers. Each row shows **Not started**, **Running**, or **Finished**, and its description or command. **Run** starts the Launcher, and **Stop** appears for a running Launcher.

The guard confirmation sheet shows the command and the reason for asking. See [command checks on the computer](../behaviour/heidrun_code_mobile.md#4-launchers-and-guard-checks).
