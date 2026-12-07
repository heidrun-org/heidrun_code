# Source control sidebar section behaviour

- Created: 28 November 2026
- Last updated: 7 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1158](https://github.com/heidrun-org/heidrun_code/issues/1158)

## 0. Introduction

### 0.1. Scope

The [Source control sidebar section](../glossary/sidebars.md#12-source-control-sidebar-section) operates on the local Git repository. Hosted issues and requests are in the [Code hosting sidebar section](code_hosting.md). See [Source control controls](../user_interface/source_control.md) and the [code hosting migration record](../migration_reference/code_hosting_conversion.md).

## 1. Status and opening files

**Staged Changes** shows what is ready for the next commit. **Changes** shows unstaged, new, and conflicted files. When a developer stages a file and then changes it again, the file appears in both groups.

The **View changes** preference persists across application restarts, with **List** as the default. Selecting a changed file or using **Open diff** follows the [Diff pane opening rules](diff_pane.md#1-opening-and-restoration). Opening the file itself uses a [File view pane](../glossary/workspaces_tabs_and_panes.md#14-file-view-pane).

## 2. Actions on changes

The stage and unstage actions operate on the selected file or the corresponding group. **Stash the changes** sets changes aside using Git, with staged changes only when started from **Staged Changes**, and with all changes including untracked files when started from **Changes**. **Pull**, **Push**, and **Fetch** are local Git commands for the selected repository. The action results and refresh use that repository.

**Discard** asks for confirmation because the changes cannot be recovered from the application. Discarding unstaged changes in a tracked file restores the version in the staging area. Discarding an untracked file deletes the file.

## 3. Writing and committing a message

The sparkle action asks Codex to draft a commit message, with Claude as the fallback. It uses the staged diff when there are staged changes and the available working changes otherwise. The result goes into the starting Workspace's message box.

A commit requires a message. **Commit** and **Commit and push** commit the staged files when there are any. With no staged files, they stage all changes without a separate confirmation. With no changes they report that there is nothing to commit. **Commit (amend the last commit)** passes the amend operation to Git without automatically staging unstaged files.

A commit stays with its starting Workspace, including staging, pushing when requested, and reading status again. The commit controls stay disabled until that status refresh completes. A successful commit clears the message used for the commit. A failed commit preserves the message and refreshes Git status. If pushing fails after the commit succeeds, the notification reports both results and the commit remains local.
