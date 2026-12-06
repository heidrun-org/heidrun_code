# Past chats sidebar section behaviour

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1159](https://github.com/heidrun-org/heidrun_code/issues/1159)

## 0. Introduction

### 0.1. Scope

This page describes which [Chats](../glossary/chats.md#11-chat) appear, what opening one does, and when the list changes. See the [controls](../user_interface/past_chats.md) and [technical evidence](../migration_reference/past_chats_conversion.md#2-storage-and-implementation-evidence).

## 1. Chats in the list

Heidrun Code resolves the selected Workspace folder to the root of its repository and lists the Chats saved for that root. Chats saved for another folder, including a worktree or subfolder of that repository, are outside the list. The **AI cost** statistics source can also count usage from Chats in worktrees and subfolders.

Compressed Codex Chat files are eligible like other Codex Chat files. Codex Guardian review Chats are excluded from the list and from stored Chat sessions. Heidrun Code uses the last saved title for Claude Code, and the Codex title index for Codex when available. The first developer message supplies a missing title. A Chat with neither a title nor a developer message is omitted.

## 2. Coding agents and sort order

The developer can check both coding agents, one, or neither. Heidrun Code combines the selected agents' Chats into one list with a shared limit, sort key, and direction. Both agents are checked by default. The agent selection, view, sort key, and direction are kept for the next start.

| Sort key | Value |
| --- | --- |
| Created on | Date of the first dated record, or the Chat file modification date when no record has a date. |
| Last updated | Chat file modification date. This is the default. |
| Messages from you | Number of messages from the developer. |
| Issues | Number of issues mentioned in the Chat. |
| Pull requests | Number of pull requests mentioned in the Chat. |
| Files written | Number of distinct written files. A file in a recognized worktree and the same file at the repository root count once. |

**Ascending** puts smaller values first. **Descending**, the default, puts larger values first. Ties place the most recently updated Chat first, then use the Chat identifier for a stable order. A sort change reads the stored list again at the same limit. See the [sort presentation review](../migration_reference/past_chats_conversion.md#31-presentation-while-a-sort-is-pending).

## 3. List limits

The starting limit is five Chats. **Show more** raises the limit to 10, 20, then 50, and adds 50 at each further step. **Show less** returns to the preceding limit, down to five, and cuts the visible list immediately. The increased list is read from saved summaries.

**Show more** is available when the checked agents have more Chats. **Show less** is available when the loaded list exceeds the next lower limit. The limit returns to five when the selected Workspace changes to a different folder.

## 4. Opening a Chat

**Open in Heidrun Code** opens a new tab named after the Chat in the selected Workspace, starts in the Workspace folder, and resumes the Chat with the agent that saved it. Heidrun Code rejects a session identifier containing characters outside letters, digits, and dashes before passing it to the shell.

When automatic Tab naming is on, the reopened Tab uses a matching saved short name and follows later Chat renames. Renaming the Tab itself takes precedence over automatic naming.

The coding agent's app button asks the operating system to open the Chat in that app. See the [desktop opening evidence](../migration_reference/past_chats_conversion.md#23-opening-and-settings-evidence) for the limit of the Claude desktop evidence.

## 5. Reading and refreshing

The Past chats sidebar section refreshes on opening, when the selected Workspace folder changes, and periodically while on screen. The default delay is 10 seconds. An unsupported saved delay uses the default. Changing the delay restarts the timer immediately.

Where available, stored Chats can appear before synchronization finishes. Refresh copies new and changed Chat records into the data store and then queries the stored list again. A folder change clears the previous list before loading the next one. The data layer scans the recorded Chat files. The sidebar reads stored results. See [storage and synchronization](../migration_reference/past_chats_conversion.md#21-list-queries-and-synchronization).
