# Chat Information cards

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1160](https://github.com/heidrun-org/heidrun_code/issues/1160)

## 0. Introduction

### 0.1. Scope

The [Information cards](../glossary/information_cards_and_text_detection.md#11-information-card) in the [Past chats sidebar section](past_chats.md#3-chat-rows-and-list-length) extend its dates, references, files, and worktrees lines. See [sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) and the [conversion record](../migration_reference/chat_cards_conversion.md).

## 1. Opening and placement

The summary line highlights under the pointer and while the card is open. Click the line, or press Enter or Space while the line has keyboard focus, to open its Information card at the left of the line. Pointer movement by itself leaves the card closed. A second click, Escape, clicking outside, or moving keyboard focus outside closes the card.

The card is 34 rem wide where space allows and narrows to fit the window. Heidrun Code repositions the card when its content height or the window size changes. A list taller than half the window scrolls within the card.

File and worktree rows, and reference headings, keep long text on one line with an ellipsis. If the line overflows, resting the pointer on the row scrolls to the end after a short delay. Leaving the row returns the text to its beginning.

## 2. Dates and messages

The clock and **Dates and messages** title are followed by facts with their names on the left and values on the right. Fact names stay on one line. Available facts appear in this order.

| Fact | Display |
| --- | --- |
| Started and Last activity | Time ago in one unit, with **Just now** under one minute. A circled question mark gives the full date with weekday and time. The relative wording updates each time the card opens. |
| Duration | One unit rounded to the nearest value, or **Less than a minute**. |
| Messages from you | Number of messages from the developer. |
| Input tokens, Cached input tokens, and Output tokens | Aligned numbers in a fixed-width font. Cached input is part of input and has its own row only when present. |
| Estimated cost | A dollar amount or **Less than $0.01**, when the estimate is available. |

A token count under 1,000 appears in full. Larger counts use two decimal digits and the displayed units **KT**, **MT**, **BT**, and **TT**, for thousands, millions, billions, and trillions. Rounding to 1,000 of one unit advances to the next available unit. A circled question mark gives the full localized count with the word **tokens**. When a cost appears, a note explains that the amount uses public token prices and that a fixed subscription is billed separately. See [cost availability](../behaviour/chat_information_cards.md#1-dates-and-token-cost).

**Your first messages** follows the available facts. Up to three developer messages appear in their original order, each with a chat icon. Dates and messages stay in this card, and files have their own card. Each preview is prepared as a single line of text limited to 300 characters.

## 3. Files written

The card title gives the number of files written. Each row shows an icon for its file type, the file name, and its folder on separate lines. The folder uses muted text and shows `./` for a repository-root file. A file outside the repository is shown by its absolute path.

The icon buttons **Open in VS Code** and **Open in GitHub** or **Open in GitLab** sit at the right. The web button appears when a repository web address is available. An unavailable action gives its reason in the tooltip. See [file paths and checks](../behaviour/chat_information_cards.md#2-file-paths-and-opening).

## 4. Issues and pull requests

Without a recognized code hosting service, the references line is plain text. Otherwise its Information card has the service icon, the **Issues and pull requests** title, and one row per issue followed by one row per pull request or merge request. Each row shows a type icon, a title, the item name and state, and a chevron. The item name stands in for the title during loading or when details are unavailable.

Only one row can be expanded at a time. Click the row again to collapse it. In the details, the first line shows the repository and creation date. The repository name links to the repository when a web address is available. The same line holds the open, copy, and chat buttons. This card's row already displays the title. In views where the details supply the title, the whole title wraps and the item number follows it in muted text.

The details then show a state pill, a divider, up to five lines of plain description text, and the issue labels or the receiving and source branches, in that order with an arrow between them. Issue labels use their supplied colors when available and appear as plain labels. A divider precedes the opener's login and picture. A generic person icon stands in for a missing or failed picture and for automated accounts. The opener line uses the account login. While details are loading or unavailable, the details show the heading, the optional title, a divider, and the corresponding message.

The buttons offer **Open in GitHub** or **Open in GitLab**, **Copy the GitHub web address** or **Copy the GitLab web address**, and **Let's chat about this issue** or **Let's chat about this pull request**. The pull request action also applies to GitLab merge requests. All three need the item web address. The copy button shows success or failure for two seconds with a check mark or a cross and a matching tooltip. See [lookup and actions](../behaviour/chat_information_cards.md#3-reference-lookup-and-actions).

## 5. Worktrees

A removed worktree has a slashed circle after its name on the summary line, with an explanatory tooltip. An unknown or pending existence check shows just the name. The names on the summary line are plain text.

The card title gives the total worktree count and the card lists every recorded worktree. Each row shows a worktree or removed-worktree icon, the name, the branch status, and the folder. The branch status shows **Branch** with the current branch, **Detached head**, or **No longer exists on this Mac**, as applicable. The three icon buttons open the folder as a Workspace, open the folder in VS Code, or show the folder in Finder, in that order. Disabled buttons have explanatory tooltips. See [worktree discovery and actions](../behaviour/chat_information_cards.md#4-worktree-discovery-and-actions).
