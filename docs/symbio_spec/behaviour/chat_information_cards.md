# Chat Information card behaviour

- Created: 28 November 2026
- Last updated: 6 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1160](https://github.com/heidrun-org/heidrun_code/issues/1160), [issue 1237](https://github.com/heidrun-org/heidrun_code/issues/1237)

## 0. Introduction

### 0.1. Scope

This page describes the facts and actions of the [Chat Information cards](../user_interface/chat_information_cards.md). The [Past chats sidebar section](past_chats.md) owns list selection, refresh, and resuming a saved Chat.

## 1. Dates and token cost

The dates come from the first and last available Chat record times. Duration requires both times. The first messages and the message count come from the developer's messages.

The [Estimated cost of a chat](../glossary/chats.md#13-estimated-cost-of-a-chat) sums the cost for each model used, using the public prices for input, cache reads, cache writes, and output. If a model is unknown or has no price, the card can still show token counts and omits the cost. See [how usage and prices are collected](../migration_reference/past_chats_conversion.md#22-chat-summaries-usage-and-pricing).

## 2. File paths and opening

File paths are relative to the repository root when possible. Paths under `.agents/worktrees/<name>/` or `.claude/worktrees/<name>/` inside the repository use the corresponding path at the root. The root and worktree versions count as one file. For a file outside the repository, both actions are unavailable wherever shown.

**Open in VS Code** validates the path against the selected Workspace before opening the file at the repository root. The web action opens the file in the repository's default branch view. A failed opening action shows an error.

Each opening of the card checks which files exist locally and on the locally known default branch. If a file is absent from the local checkout or that branch, the corresponding action is disabled. If the check fails, the otherwise available actions stay enabled. See the [offline check](../migration_reference/chat_cards_conversion.md#21-file-and-worktree-checks).

## 3. Reference lookup and actions

Opening the references card loads each listed item, up to four at a time. GitHub reads stored issues and pull requests, including available stored items when a network refresh fails. GitLab looks up issues and merge requests through its command-line tool and can use a saved answer when live lookup fails. The card can show that details are unavailable. See [synchronization and caching](../migration_reference/chat_cards_conversion.md#22-reference-storage-and-synchronization).

The open action opens the item's web page. The copy action writes the same address to the computer's clipboard. The chat action opens a new tab in the selected Workspace, and starts the coding agent selected by **New tab**, or Claude Code when **New tab** is set to a terminal. The first message is `Let's chat about <web address>`.

An issue chat opens with the default Tab name and follows the [automatic Tab naming rules](tabs.md#5-names-from-coding-chats). A pull request (GitHub) or merge request (GitLab) chat opens with the item number as its Tab name.

### 3.1. Dashboard tracking for the chat action

The chat action requires preparation for the [Heidrun Code Dashboard](../glossary/heidrun_code_dashboard.md). For Codex, Heidrun Code retries failed preparation once, starts the prepared Chat, and explicitly reports its identifier to Herdr. For Claude Code, Heidrun Code loads the dashboard observer for this action even when global Claude Code observation is off. The saved preference keeps its value.

If preparation fails, Heidrun Code explains the failure before sending a coding agent command or first message. If the Codex identifier report fails after launch, Heidrun Code reports the failure before sending the first message. A prepared Chat can report **Finished** before its first prompt. Heidrun Code waits for **Idle** or **Finished** with input readiness before sending the prompt. This requirement applies to GitHub issues and pull requests and GitLab issues and merge requests.

## 4. Worktree discovery and actions

Heidrun Code finds worktrees from the folders in which the coding agent ran and the paths of files it wrote. It recognizes `.agents/worktrees/`, `.claude/worktrees/`, and `.codex/worktrees/`. A Chat confined to the main checkout has no worktrees line. Recorded names remain useful after a worktree has been removed. See [worktree discovery and branch reading](../migration_reference/chat_cards_conversion.md#21-file-and-worktree-checks).

Heidrun Code checks existence when the summary line appears. Each time the card opens, it asks for current branches of all recorded worktrees. When the answer leaves out a worktree, all three actions are disabled. When the check fails, the actions remain available for an attempt.

**Open as Workspace** opens and selects a Workspace named after the worktree, selects its first tab and first pane, and closes the card. **Open in VS Code** requires an existing recognized worktree folder. **Show in Finder** reveals the folder. A failure of either of the last two actions shows an error.
