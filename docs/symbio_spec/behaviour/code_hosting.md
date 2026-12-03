# Code hosting searches, requests, and merge behaviour

- Created: 28 November 2026
- Last updated: 3 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1158](https://github.com/heidrun-org/heidrun_code/issues/1158), [issue 1183](https://github.com/heidrun-org/heidrun_code/issues/1183), [issue 1189](https://github.com/heidrun-org/heidrun_code/issues/1189), [issue 1216](https://github.com/heidrun-org/heidrun_code/issues/1216)

## 0. Introduction

### 0.1. Scope

This page describes reading and searching the [Code hosting sidebar section](../glossary/sidebars.md#27-code-hosting-sidebar-section), managing saved searches, and confirming a hosted merge. See [Code hosting controls](../user_interface/code_hosting.md) and the [code hosting migration record](../migration_reference/code_hosting_conversion.md).

## 1. Lists and refresh

Heidrun Code reads the two lists when the sidebar section opens or the selected repository or its remote address changes. The remote address alone identifies the hosting service for the sidebar icon. GitHub uses the GitHub lists. Another recognized hosting address uses the GitLab lists. When there is no selected Workspace, no Git repository, or no usable remote, the section explains the state and shows no list. A failure to read the remote shows the first line of the error. **Retry** reads the remote again after a failure or when there is no usable remote.

**Maximum results per list** sets how many items each list can fetch from GitHub or GitLab. The setting accepts whole numbers from 1 to 100, defaults to 30 and is saved across application restarts. Each list uses the saved limit the next time the list loads, is searched, or is refreshed. Before the next load, the current rows and any limit notice reflect the previous load. See [Code hosting settings](../user_interface/code_hosting.md#5-settings).

The default is open items. [State filters](#32-github-and-gitlab-search-syntax) can change which items are included. A list reuses a saved response for the same repository, remote, list, query and result limit regardless of age until refreshed. Each refresh button requests fresh results for its own list using its active search. The current rows and count stay visible while the request runs. Both lists can refresh independently, and successful responses are saved. A manual refresh shows a notification in the bottom right naming the list and counting results added, modified, and removed since the previous load. Changes to list order do not count as modifications. Under the title, a bulleted list shows added, modified, and removed results on separate lines, including zero counts. A failed refresh shows an error. The Close notification button sits to the right of the title and dismisses the notification immediately. When there is no previous result to compare, the notification confirms the update.

After a failed refresh, a saved response up to seven days old can replace the failure. The list reports the age and time of the saved response and the first line of the failure, or a rate limit message. Ages below 48 hours use hours once the response is at least an hour old. A rate limit message gives the reset time if available, or tells the developer to try again in a few minutes. If there is no eligible saved response, the failure appears under the affected search line and that list shows no rows. The other list can still load independently.

## 2. Item details and card actions

The sidebar Information card waits for the item details and, for a request, the merge details before opening. An available saved reply can make opening immediate. Item detail replies are fresh for ten minutes. The row shows a spinner if opening is still pending after 300 milliseconds. A second click, Escape, a press outside, or loss of keyboard focus cancels pending opening. A failed detail read displays a message in the card.

The repository link opens the repository page. The item's open and copy actions use the item's own address. The chat action starts a new coding agent tab in the Workspace with a message about the item. See [label filtering](#33-searching-by-label) for the card's label actions.

## 3. Search

### 3.1. Independent lists

Each list keeps its own search and matching count. Submitting a query reloads only that list. The other list keeps its rows, search, and count. The search remains when the repository changes and when the developer refreshes. An empty query shows the default list. Opening search help leaves both lists and their queries as they were.

The browser button opens the current text from that list's search field in the default browser, including text that has not been submitted. The page is scoped to the selected repository and item type. Empty text opens the default open list. GitHub uses the query syntax directly. GitLab opens filtered Work items for issues or the Merge requests list, and the button is disabled when the query has no matching GitLab search.

### 3.2. GitHub and GitLab search syntax

GitHub receives the original search syntax, including author, assignee, mentions, involvement, review requests, labels, absence filters, a leading minus sign, `OR`, parentheses, sorting, and dates. The Issues and Pull requests lists keep their own item types. A review-request filter finds no issue. A query with `is:open`, `is:closed`, `is:merged`, or `state:` lets the query choose the state. A query without a state filter starts from open items.

Heidrun Code translates supported GitLab expressions to filters. Supported expressions include `author:`, `assignee:`, `milestone:`, and `label:` with one label per word and an optional leading minus sign. Absence filters include `no:label`, `no:assignee`, and `no:milestone`. Searches also support `is:open`, `is:closed`, `is:merged`, `review-requested:`, `AND`, and unquoted free words. The Issues list is empty for merged or review-requested searches. `@me` uses the signed-in GitLab account.

Unsupported expressions stop the query before the account lookup and leave the list with no rows. The error identifies the expression as **GitLab cannot do this search: <word>**. Unsupported examples include `mentions:`, `involves:`, `OR`, `NOT`, parentheses, a comma in a label, sorting and date qualifiers, a quoted free phrase, and a leading minus sign on a free word.

### 3.3. Searching by label

Selecting an issue label in the sidebar Information card adds `label:<name>` to the end of the Issues query, with double quotes around a name containing spaces. Selecting a label already in the query removes it. A match ignores letter case and leaves other clauses, including a negated form such as `-label:bug`, in place. The label button exposes its pressed state and has a tooltip explaining that it adds or removes the label. The action runs that list's search immediately. Reloading the list closes the Information card.

## 4. Saved searches

A User saved search appears in every Workspace. A Workspace saved search is tied to the Workspace folder and returns if that folder is reopened. A Workspace without a folder shows the User searches only. A saved search belongs to a single list and appears only in that list.

Selecting a saved search fills the field and runs it in that list. **All** restores the default search and uses the default empty-list wording. On GitHub, **All** writes `is:issue` for Issues and `is:pr` for Pull requests. On GitLab, **All** clears the field.

**Save this search** is disabled for an empty query or a query already saved among the searches visible in that list. Saving requires a name and runs the new saved search. Reusing a name in the same list and level replaces that search. A name in a different list or level is independent. Enter saves when valid. Escape closes the window without saving.

**Edit the saved search** is enabled only while a saved search is active. Saving requires a name and a query. The name must be unique in its destination list and level, excluding the search being edited. Moving between levels puts the search at the end of the new level. Saving keeps the edited search active with its updated query. **Delete** asks for confirmation by default. The developer can turn this off in **Confirmations** in Settings with **Ask before deleting a saved search**.

## 5. Merging a request

### 5.1. Approval and availability

GitHub uses the reported review decision. If no decision is reported, the latest reviews determine the display. A request for changes takes precedence over an approval. **Not approved** covers an open item with no approval required and no approver. GitLab shows requested changes when reported, or the approval result and any remaining approvals when the approval response is available. Without that response, the GitLab approval state remains unknown unless the request itself reports changes requested.

A non-open request has no Merge bar. A reported draft, conflict, branch update requirement, missing approval, or a target branch rule can block a merge. GitHub groups required checks under target branch rules when the service provides that status. GitLab can report failed or running checks and unresolved discussions explicitly. Other blocking GitLab statuses are shown by name. A status the hosting service is still computing does not by itself disable **Merge**.

### 5.2. Confirmation and result

Opening the [Merge window](../glossary/code_hosting.md#18-merge-window) requests the current merge details again. Confirming in the window is the only action in the Code hosting sidebar section that can write to the hosting service. When a valid source commit identifier is available, the request asks the service to merge that commit and to refuse the merge if the branch has moved. The [conversion record](../migration_reference/code_hosting_conversion.md#3-product-review) records the open questions about freshness and a missing commit identifier.

For GitHub, a merge method is available unless the repository explicitly disallows it. The default is the developer's last successful choice for that repository if still allowed, or the first available method. For GitLab, the project sets the merge method. Its squash setting supplies the initial checkbox state. `default_on` starts on, `default_off` starts off, `always` locks it on, and `never` locks it off.

On GitHub the repository's automatic deletion setting controls the initial checkbox and locks it when the repository handles deletion. On GitLab the request's deletion setting, when present, takes precedence over the project's setting. The [permanent branch rules](#53-permanent-branches) override deletion. When GitHub deletion is requested separately, only the remote branch is deleted. GitLab clears the request's forced removal option before attempting a merge that keeps the branch, and passes the chosen squash and branch removal values to the merge call.

A successful merge closes the window, shows a notification such as **#12 merged into main**, and requests both lists again. The merged item leaves the default open list. If a separate GitHub branch deletion fails after the merge, the notification reports the failure without describing the merge itself as failed. A failed merge leaves the window open and shows the first line of the failure.

### 5.3. Permanent branches

**Permanent branches, never deleted by a merge** is in **Sidebars**, under **Code hosting**, in Settings. The defaults are `main`, `master`, `dev`, and `dev_*`. A name ending in an asterisk matches all branch names starting with the preceding text.

For a permanent source branch, the branch deletion checkbox is off and disabled. Heidrun Code also refuses an explicit deletion request for that branch in the merge command. If a GitHub repository automatically deletes the source branch, Heidrun Code disables merging a permanent source branch in the application and points to the web page.
