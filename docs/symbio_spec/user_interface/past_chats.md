# Past chats sidebar section controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1159](https://github.com/heidrun-org/heidrun_code/issues/1159)

## 0. Introduction

### 0.1. Scope

The [Past chats sidebar section](../glossary/chats.md#14-past-chats-sidebar-section) belongs to the right sidebar. Its sidebar icon tooltip and fixed single-line title say **Past chats**. Its accessible section label says **Past chats of the selected workspace**. The title remains visible in every state, and the sidebar icon has no count. See [sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) and the [conversion record](../migration_reference/past_chats_conversion.md).

## 1. List header and views

The header stays at the top of the scrolling area, with the sidebar background. The **Claude** and **Codex** checkboxes sit at the left. At the right are the [topic timeline button](dynamic_topics.md#3-topic-timeline), when available, the Chats sort dropdown menu, and the icon buttons for the expanded and compact views. Each view button has an accessible name and tooltip. The compact view is the default. The expanded view adds space around each row and between its summary lines. See [Dynamic topic bar placement](dynamic_topics.md#1-chat-rows-and-dynamic-topic-bar).

Each unavailable coding agent has a disabled checkbox with a tooltip explaining that the selected Workspace has no Chats from that coding agent. With neither agent checked, the empty list prompts the developer to check Claude or Codex. When neither agent has any Chats, the controls are replaced by an empty-state message. The area below the fixed title also provides loading, error, and no-Workspace messages.

## 2. Chats sort dropdown menu

The [Chats sort dropdown menu](../glossary/chats.md#15-chats-sort-dropdown-menu) button shows the direction icon, the sort key text, and a downward caret. The direction symbol stays visible during sorting. The menu opens below and right-aligned with the button, within the window so that the sidebar cannot clip it. **Sort by** and **Order** are separated by a divider. The choices in each section are presented as radio items. Selected items show a check mark and the other items reserve the same space.

Selecting an item closes the menu. Escape, a click outside, or a second click on the button dismisses the menu without making a choice. Escape returns keyboard focus to the button. See [sort keys and ordering](../behaviour/past_chats.md#2-coding-agents-and-sort-order) and the [review of pending sort presentation](../migration_reference/past_chats_conversion.md#31-presentation-while-a-sort-is-pending).

## 3. Chat rows and list length

Each row shows the Chat title with two icon buttons on its right. **Open in the Claude app** or **Open in the Codex app** uses the coding agent's icon and identifies which agent made the Chat. **Open in Heidrun Code** uses the Heidrun Code goat icon. See [opening a Chat](../behaviour/past_chats.md#4-opening-a-chat).

Below the title and any [Dynamic topic labels](dynamic_topics.md#1-chat-rows-and-dynamic-topic-bar), the muted summary has up to four icon-led lines. A line begins at the same left edge as the title and appears only when it has information.

| Line | Summary |
| --- | --- |
| Dates | A clock, the available first and last dates, and the developer's message count. |
| References | The code hosting service icon, or the Git icon if the service is unknown, followed by issue numbers and then pull request numbers. Each group shows up to three numbers followed by a plus sign and the count of any remaining items. |
| Files | A file icon and up to two written file names, followed by a plus sign and the count of any remaining files. |
| Worktrees | A worktree icon and up to two worktree names, followed by a plus sign and the count of any remaining worktrees. |

See [Chat Information cards](chat_information_cards.md) for details and actions. The rows share the [sidebar list appearance](../styling/sidebars_status_and_settings.md#1-sidebars).

When the list controls are shown, **Show more** is below the list on the left and **Show less** is on the right. While **Show more** waits, a small spinner near the right edge of the button leaves both buttons and their centered labels in place. Both buttons are disabled during the wait. See [list limits and button availability](../behaviour/past_chats.md#3-list-limits).

## 4. Refresh setting

In the Settings window, **Sidebars** is immediately before **Dynamic topics**. **Past chats** follows **Needs you** and precedes **Source control** and **Code hosting**. Under **Past chats**, **Read the chats again every** offers **5 seconds**, **10 seconds**, **30 seconds**, and **1 minute** as a radio button group.

The circled question mark beside the setting opens an Information card about the refresh delay. The help explains that a shorter delay shows changes to running Chats sooner while the Past chats sidebar section is on screen. See [refresh timing and default](../behaviour/past_chats.md#5-reading-and-refreshing).
