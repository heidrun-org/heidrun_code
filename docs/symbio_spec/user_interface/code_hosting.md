# Code hosting sidebar section and merge controls

- Created: 28 November 2026
- Last updated: 3 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1158](https://github.com/heidrun-org/heidrun_code/issues/1158), [issue 1183](https://github.com/heidrun-org/heidrun_code/issues/1183), [issue 1186](https://github.com/heidrun-org/heidrun_code/issues/1186), [issue 1189](https://github.com/heidrun-org/heidrun_code/issues/1189), [issue 1216](https://github.com/heidrun-org/heidrun_code/issues/1216)

## 0. Introduction

### 0.1. Scope

The [Code hosting sidebar section](../glossary/sidebars.md#27-code-hosting-sidebar-section) shows issues and requests from the hosting service of the selected Workspace repository. Local Git changes are in the [Source control sidebar section](source_control.md). See [Code hosting behaviour](../behaviour/code_hosting.md) and the [code hosting migration record](../migration_reference/code_hosting_conversion.md).

## 1. Sidebar and list layout

The sidebar icon shows the GitHub or GitLab logo when the remote address identifies the hosting service, and a cloud otherwise. It has no count. The fixed header contains **Code hosting**. The title and list headers stay visible when the results scroll. Each unfolded list scrolls its results independently and keeps the search controls above the results.

**Issues** is above **Pull requests** on GitHub or **Merge requests** on GitLab. Each list header has a folding arrow, title, a smaller circled question mark, and a right-aligned item count followed by a circular refresh button. Clicking the header, including empty space or the count, folds or unfolds that list. The arrow and title share a button for keyboard use. The question mark and refresh button stay visible when folded. The refresh button preserves the folding state and is disabled while its own list loads or refreshes. The circular arrow rotates in place during the request when reduced motion is off. An unfolded list shows the search line, any saved searches, a separator, then the results. Folding hides these together.

A visible divider separates the two lists in every folding state. When both lists are folded, both headers sit at the top. One unfolded list takes the available height, with any folded header above or below it in list order. When both lists are unfolded, drag the horizontal separator or focus the separator and press Up or Down to redistribute the height. The separator uses the same full-width green highlight as the Needs you separator when hovered, dragged, or focused with the keyboard. Before manual resizing, a short list takes only the height its contents need where space allows. Folding gives space to the remaining list. Reopening restores the previous share where space allows. Folding and resizing preserve both searches and their results.

When a list reaches the result limit used to load the list, a line below the list shows that limit. A search shows **Loading…** below its own search line. Each list shows its own empty, error, or outdated results notice. Empty default results say **No open issue.**, **No open pull request.**, or **No open merge request.** A filtered list without results says that no issue, pull request, or merge request matches the search. A failed refresh that reuses old results shows the error and a line giving the age and time of the results above the rows. See [list and refresh behaviour](../behaviour/code_hosting.md#1-lists-and-refresh).

## 2. Rows and Information cards

Each full-width row is one control and has three lines of fixed height.

1. A grey number and the title. The number starts with `#` or, for a GitLab merge request, `!`. Long text ends in an ellipsis. Hovering scrolls a long title while the number stays in place.
2. In smaller grey text, the person who opened the item and how long ago, followed by **Draft** if applicable and the [approval state](#41-approval-and-merge-bar) when known.
3. In smaller grey text, the source and target branches separated by an arrow for a request, or the issue labels in their own colours. A label without a colour uses the neutral appearance. Labels fit within the line with their outlines visible. Long branch or author details end in an ellipsis. An issue with no labels says **No label**.

A click opens an [Information card](../glossary/information_cards_and_text_detection.md#11-information-card) to the right of the row. Another click closes the card. A small spinner at the right end of the bottom line appears for a slow lookup. The card opens with the completed result. See [lookup and cancellation](../behaviour/code_hosting.md#2-item-details-and-card-actions) and [shared sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars).

The card starts with the repository link and creation date. Three actions sit at the right of this line. **Open in GitHub** opens the item, **Copy the GitHub web address** copies the same address, and **Let's chat about this issue** or **Let's chat about this pull request** starts a chat about the item. The labels use **GitLab** and **merge request** where applicable. The card then shows the full title with its number, the state, a separator, the description excerpt with the labels or branch pair, another separator, and the person who opened the item. Labels in this card are [search controls](../behaviour/code_hosting.md#33-searching-by-label). Labels in a Past chats reference card are text labels.

## 3. Search controls and saved searches

### 3.1. Search line and help

Each list has its own search field and four icon buttons in order. **Search**, **Save this search**, **Edit the saved search**, and **Open search in GitHub** or **Open search in GitLab**. The last button shows the hosting service logo. The search buttons are 26 pixels wide and 28 pixels high, with a 2-pixel horizontal gap and 5 pixels of padding above and below each icon. Enter in the field runs the same search as the **Search** button. A repository without a usable remote has no search line.

The question mark next to each list title opens help by click, Enter, or Space. Escape closes the help. The icon button's accessible name includes the list name. Help says to combine filters with spaces, explains that Enter searches only that list, and identifies open items as the default. The GitHub card ends with a separator and a [GitHub Docs](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests) link to the full search documentation. The general instructions contain no example queries. The GitLab card explains the supported filters, `@me`, and unsupported expressions. Only the GitLab merge request help mentions `is:merged` and `review-requested:@me`. See [search behaviour](../behaviour/code_hosting.md#3-search).

### 3.2. Saved searches

When the list has visible saved searches, a line below its search field shows **All**, then User searches, then Workspace searches, in saved order within each group. A long name ends in an ellipsis. The current search button looks pressed. **All** is pressed for the default search. See [saved-search behaviour](../behaviour/code_hosting.md#4-saved-searches).

Rest the pointer on a saved search or leave keyboard focus on its button for 1.5 seconds to open an Information card tooltip below it. The tooltip closes when the pointer or focus leaves. The heading is the saved search name. **Search** gives the full query, **Level** explains the User or Workspace scope and names the Workspace for that level, and **List** gives the list title.

**Save this search** opens a modal window for the displayed list. The window shows **Level** with **User** and **Workspace** choices and an explanation, the focused **Name** field, the query, then **Save** and **Cancel**. **User** is selected initially. Without a Workspace folder, **Workspace** is disabled and its tooltip explains why. The window explains when saving will replace a search of the same name.

**Edit the saved search** opens a modal window for the active saved search. The window shows the list, the selected **Level** and its explanation, editable **Name** and **Search**, then **Save**, **Cancel**, and **Delete**. A message explains why **Save** is disabled for invalid input. The deletion confirmation, when enabled, names the saved search.

## 4. Merge controls

### 4.1. Approval and Merge bar

The request row adds **Approved**, **Changes requested**, or **Review required** to the second line when the list reports that state. A GitLab row can show missing approval or requested changes. The GitLab list does not supply approval for an **Approved** row.

The [Merge bar](../glossary/code_hosting.md#17-merge-bar) sits at the end of the open request's Information card when the request details are available. It shows the approval state when known, the names of approvers, and **Merge**. The Merge bar and [Merge window](../glossary/code_hosting.md#18-merge-window) use the same approval labels. The Merge window uses green for **Approved**, orange for **Changes requested** and **Review required**, and grey for **Not approved**. The legacy requirement for matching badge presentation is [open for review](../migration_reference/code_hosting_conversion.md#33-approval-badges-on-both-surfaces). GitLab can add a remaining count, for example **Review required · 1 approval left**. Closed and merged requests show no approval badge in the Merge bar. The disabled Merge button's tooltip gives the reason. See [approval and availability](../behaviour/code_hosting.md#51-approval-and-availability).

### 4.2. Merge window

The Merge window loads the current request state. It shows the source and target branches, approval and approvers, and a reason if the merge is blocked. When a commit identifier is available, the window identifies the commit to be merged. See the [missing commit review](../migration_reference/code_hosting_conversion.md#31-merge-without-a-known-source-commit).

On GitHub, the window lists the allowed methods in this order. **Create a merge commit**, **Squash and merge**, **Rebase and merge**. On GitLab, the project method appears as text and the window has a **Squash the commits** checkbox. The **Delete the source branch {branch} after the merge** checkbox reflects the repository or request settings and [permanent branch rules](../behaviour/code_hosting.md#53-permanent-branches).

The confirmation button names the request, for example **Merge #12**. **Cancel**, Escape, or a click outside dismisses the window unless the merge is running. Selecting Merge in the Merge bar only opens the window. The confirmation button starts the merge.

## 5. Settings

In **Settings**, open **Sidebars** and find **Code hosting**. **Maximum results per list** is a number field above **Permanent branches, never deleted by a merge**. The question mark explains the [result limit](../behaviour/code_hosting.md#1-lists-and-refresh).
