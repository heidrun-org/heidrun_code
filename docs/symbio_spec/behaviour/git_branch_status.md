# Git branch status and synchronization

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1162](https://github.com/heidrun-org/heidrun_code/issues/1162)

## 0. Introduction

### 0.1. Branch selection, synchronization, and fetch

The outcomes of the [Git branch controls](../user_interface/git_branch_status.md). The [Window conversion record](../migration_reference/window_conversion.md) preserves the commands and storage details.

## 1. Branch selection and hosting links

Every word in the branch search must occur in the branch name, author, abbreviated commit identifier, or subject. Selecting another branch switches to it, closes the picker, and refreshes Git status. Selecting the current branch only closes the picker. If Git refuses the switch, the current branch stays selected and Heidrun Code shows Git's error.

The hosting button opens the branch page without switching branches. A branch is known to be local only when there is neither a remote-tracking branch nor a matching branch in the remote branch list. Heidrun Code keeps the remote list for one day. If refreshing fails, it uses the older list. When there is no list and no local tracking evidence, the button stays enabled if there is a recognized hosting address. GitHub uses `<repository>/tree/<branch>` and GitLab uses `<repository>/-/tree/<branch>`. [Remote branch lookup](../../../packages/apps/web_frontend/src/stores/git_remote_branches.ts) · [Branch selection](../../../packages/apps/web_frontend/src/stores/git_branches.ts).

## 2. Synchronization

Opening the card starts synchronization when the current branch has an upstream branch and no synchronization is already running. Heidrun Code fetches, merges the upstream branch into the current branch, then pushes commits the upstream branch does not have to that branch on its remote. It refreshes Git status afterward.

A merge conflict leaves the merge open for resolution and prevents the push. An earlier refusal, such as Git protecting an uncommitted change from being overwritten, stops synchronization and reports the error. A push refusal leaves the completed merge in place and reports the push error. Without an upstream branch, the card opens for the explanation and no operation starts. [Git implementation](../../../packages/apps/desktop_tauri/src/git_source_control.rs) · [Synchronization card](../user_interface/git_branch_status.md#3-synchronization-card).

## 3. Background fetch and status counts

Counts come from local Git status. Heidrun Code rereads the selected Workspace's status every 10 seconds and other Workspaces' status every 60 seconds. The download count changes after Git learns of remote changes through a fetch.

The background interval applies to the selected Workspace's repository. Changing the interval restarts the timer without starting a fetch immediately. When a Workspace is selected or its first Git status arrives, fetch immediately if there is no last fetch for the repository or the previous fetch is older than the interval. Fetch is skipped when off, when the selected Workspace has no Git repository, when the branch has no upstream, or while another fetch, synchronization, pull, or push runs. A successful fetch refreshes status. A failed fetch shows neither a message nor a toast and the timer tries again. The background command does not prompt for a password and times out after 90 seconds. [Fetch scheduler](../../../packages/apps/web_frontend/src/stores/git_background_fetch.ts) · [Git implementation](../../../packages/apps/desktop_tauri/src/git_source_control.rs).
