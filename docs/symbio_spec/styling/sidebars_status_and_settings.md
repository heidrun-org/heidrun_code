# Sidebar, Status bar, and Settings appearance

- Created: 28 November 2026
- Last updated: 3 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Styling](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

Sidebar row states, Status bar controls, and chart and Settings styling.

The [migration inventory](../migration_reference/web_styling_migration_inventory.md) and [source material](../migration_reference/web_styling_sources.md) record the original passages, decisions, and test evidence.

## 1. Sidebars

Sidebar section titles use semibold text and ordinary capitalization. The Past chats, Clipboard, and Needs you titles share a 12 pixel top inset. Clipboard and Needs you use the same 14 pixel left inset as Past chats. The selected sidebar icon has a background.

- **Folding headers.** The list headers in Code hosting, Workspace Explorer, Needs you, and Clipboard use one soft hover background across the full width. The arrow and title share that background. Separate action buttons retain their own hover background.
- **Past chats.** Rows have edge-to-edge separators and the same 14 pixel horizontal insets as the selector. Rows use the soft list hover appearance. Pressing a list row keeps that appearance. The files line and its buttons use a stronger background on hover within a row. The files line background follows the summary text width. Dynamic topic controls use the small button and shared selected appearance. Topic labels use the topic badge colors and invert the selected label. The Extraction method Information card uses medium-weight titles and muted text.
- **Code hosting.** Rows have square corners and subtle separators. A row uses its active background on hover, while waiting for the Information card, and while the card is open. The card’s labels use compact pill shapes. The Past chats references line uses green for open, purple for merged or a closed issue, and red for a closed pull request, with readable light text. [Shared contrast rules](shared_appearance.md#2-contrast) apply.
- **File explorer.** File and folder icons are grey. Ignored items and items inside ignored folders use muted text. Tracked and new files use the normal appearance. File explorer and Tab Explorer follow the [shared selectable list row appearance](shared_appearance.md#6-selectable-list-rows).
- **Needs you.** The selected Workspace row uses the selected appearance. The row highlights have square corners and the rows touch each other and the list edges. The sidebar title and Workspace row status dot align with the message text at the 14 pixel left inset.

The [styling migration inventory](../migration_reference/web_styling_migration_inventory.md) records which tests check the associated classes, states, or dimensions and which details need separate visual verification.

## 2. Status bar

Hovered Status bar sections and sections with an open Information card use a background with 6 pixel corner radius. The source records a light translucent highlight in the dark appearance and a dark translucent highlight in the light appearance. Both leave 6 pixels above and below. The usage rings use the same faint track as the Usage wheel. The separator after the Workspace status bar section has 6 extra pixels of space on each side. The associated Information card uses the normal cursor, with a pointer on enabled actions.

The branch picker groups its three controls with square internal corners and 6 pixel rounded outer corners. Its text stays in place across states. The picker list and its scrollbar touch the card edges, and the search field has separate padding. The host icon button uses a borderless outline appearance. The inventory retains the original segment spacing and row padding for visual review.

## 3. Statistics and Settings

User activity gives each Workspace a consistent chart color. The source uses the named chart colors in alphabetical Workspace order and repeats the palette when needed. Work of one person uses the main and success colors for commits and pull requests, and success and danger for added and deleted lines. The AI cost series use distinct colors for Claude Code and Codex. The exact AI cost color roles remain an [open verification question](../proposals/web_styling_follow_up.md).

Work of one person uses the small control appearance for its button groups and person chooser. The Settings Information card uses the list group’s spacing. The selected color-theme row uses the action colors described in [Contrast](shared_appearance.md#2-contrast).
