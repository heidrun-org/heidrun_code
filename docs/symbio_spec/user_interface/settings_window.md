# Settings Information cards, Guards, and Notifications

- Created: 28 November 2026
- Last updated: 6 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1163](https://github.com/heidrun-org/heidrun_code/issues/1163)

## 0. Introduction

### 0.1. Option help and section controls

The shared Information card pattern and the Guards and Notifications sections. See [Text detection](text_detection.md#1-settings-window) for the three detection switches and the [Settings conversion record](../migration_reference/settings_conversion.md) for sources and evidence.

## 1. Information cards for options

Every Settings option has an [Information card](../glossary/information_cards_and_text_detection.md#11-information-card) opened by clicking a circled question mark. A switch, group of choices, choice list, field, or button that changes a setting is one option. The three font size buttons together form one option. Each coding agent in **Coding agents**, the Project guards as a group, and each Built-in guard also have their own cards.

Keep the full help in the card, including the option's purpose, operation, and applicable effects. Examples, instructions tied to a current choice such as how to install **Inconsolata for Powerline**, and current errors may stay on the page. Put the question mark after the option's heading or label, or after the last font size button or immediately to the right of **Rebuild the clusters**.

Open the card below the mark with the card and arrow centered on the mark. If an edge would leave the window, move the card just far enough to fit and keep its arrow pointing at the mark. The heading shows a circled question mark and the option name. Below it, use one block per subject with a medium-weight title followed by its text. Use the [shared Settings card spacing](../styling/sidebars_status_and_settings.md#3-statistics-and-settings).

Use **What it is**, **When the option is on**, and **When the option is off** for a switch. Use **What it is** and **How it works** for a choice or field. When the choices have different effects, add a block titled with each choice's label. Add another block such as **Keyboard shortcuts** when needed. Supply the help in English and French.

A coding agent row is the label of its switch. Clicking its question mark or inside the card leaves the switch alone. Keep an open card above neighboring controls. The [Guards section](#21-guards-section) places its cards beside the project and each Built-in guard's view button. [Option help request](https://github.com/heidrun-org/heidrun/issues/608) · [Card placement request](https://github.com/heidrun-org/heidrun/issues/646).

## 2. Guards

### 2.1. Guards section

**Guards**, with a shield and exclamation mark, follows **Confirmations**. The section shows the root folder of the selected Workspace's project and **Add a guard** on the same line. The line has the question mark for Project guards. With no selected or loaded project, show only **No project is open**. With a project and no Project guards, show **This project has no guard of its own yet.** as plain text.

A single list shows Project guards in file order followed by [Built-in guards](../../architecture/guards.md#the-built-in-guards) in their defined order. Rows show the name, the **Ask to confirm** or **Forbid** action label, the description, and one entry for each condition with its type and text. Use warning colors for **Ask to confirm**, danger colors for **Forbid**, and monospace for condition text and fragments of description marked as code. A Built-in guard adds the secondary label **Hardcoded** and shows the regular expression as its condition.

Project guards have edit and remove controls. Built-in guards have a view control with an eye icon and a switch. The question mark is immediately before the eye and stays readable when the off state dims the row. Enabled switches indicate active Built-in guards. An invalid configuration shows an error and disables all controls that would alter it. See [Guard settings behaviour](../behaviour/settings_controls.md#1-guard-settings).

### 2.2. Guard window and Confirmation window

The Guard window opens over Settings. Escape closes the Guard window alone. Show **Name**, **Description**, radio options **Ask to confirm** and **Forbid** with one line of help each, the condition lines, and **Try a command**, in that order. Give fields visible labels, with screen-reader labels permitted for the type and text of a condition line. Each line has a type choice, a text field, and a remove button. The types are **Contains**, **Starts with**, **Ends with**, and **Regular expression**. Keep at least one line. **Add a line** adds a **Contains** condition. A check mark shows beside each condition matched by **Try a command**. Invalid syntax in a regular expression appears under its line immediately. Other draft validation errors appear after the first **Save guard** attempt.

A Built-in guard uses the same window, titled **Hardcoded guard**, with read-only fields, its regular expression, and a note explaining that the guard cannot be edited. **Try a command** still works and **Close** is the only button.

When a single Guard interrupts a command, **Change this guard** is at the left of the Confirmation window buttons. A Project guard's description appears below the reason. Clicking the button cancels the command and opens Guards, scrolls to the affected row, and highlights the row in the warning color until the section closes. An unreadable project configuration supplies no single matching Guard and the button is absent. [Guards settings request](https://github.com/heidrun-org/heidrun/issues/596).

## 3. Notifications

**System notification and sound for each kind** sits after quiet hours and before the status item setting. In one bordered list with rounded corners and the shared soft hover appearance, show each [notification kind](../behaviour/settings_controls.md#2-notification-delivery) in order. Each row places the kind's name and bilingual Information card control on the first line, with **Test** at the right. Put **System notification** on the second line and **Sound** and the sound choice on the third.

When **System notification** is off, disable **Sound**, the sound choice, and **Test** for that row. With only **Sound** off, disable the sound choice. **Test** uses the current row settings with fixed example text. [Notification channel request](https://github.com/heidrun-org/heidrun_code/issues/857) · [Test and delivery behaviour](../behaviour/settings_controls.md#2-notification-delivery).

## 4. Restore defaults

Place a button to restore the section defaults below the last option in each section that contains restorable application preferences. Put a thin line above the button with a small gap between the line and the button and use the section name where space allows, as in **Restore Notifications defaults**. In **General**, place **Restore all settings defaults** on a separate row below **Restore general defaults**.

Place a circled question mark to the right of each restore button. Its Information card explains what the action restores and what it preserves. Before applying either action, ask for confirmation. Name the affected section for a section restore. For an all-settings restore, describe the application preferences affected and explain that Mobile access and Dashboard network sharing turn off. Both actions preserve user-created content, including custom voice replacements, saved searches and Project guards. They also preserve project settings and pairing keys. [Restore defaults request](https://github.com/heidrun-org/heidrun_code/issues/1232).
