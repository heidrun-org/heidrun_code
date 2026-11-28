# Git branch section of the Status bar

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1162](https://github.com/heidrun-org/heidrun_code/issues/1162)

## 0. Introduction

### 0.1. Branch and upstream controls

The branch picker, synchronization card, and background fetch setting work with [Git branch status and synchronization](../behaviour/git_branch_status.md). The [Window conversion record](../migration_reference/window_conversion.md) links the original requests and evidence.

## 1. Status bar controls

Three adjacent controls appear left to right. The branch control shows the Git icon, branch name, and a star when the working folder has uncommitted changes. The synchronization control shows turning arrows. The counts control shows commits to download and then commits to upload. Click the controls to open the branch picker, start synchronization, or show repository details respectively. Hover changes the background without opening a card. Each control uses the [Status bar appearance](../styling/sidebars_status_and_settings.md#2-status-bar). [Three controls request](https://github.com/heidrun-org/heidrun/issues/350).

## 2. Branch picker

The picker opens above the branch control and is 408 pixels wide. The control's tooltip is suppressed while the picker is open. The search field says **Select a branch to check out**. Below it, local branches appear in most recent commit order. Each row has the Git icon, branch name, a check mark on the current branch, and the last commit's abbreviated time. A second line shows the author, abbreviated commit identifier, and subject. The list scrolls within the smaller of 560 pixels and 60 percent of the window height.

The GitHub or GitLab icon on the right of the first line opens the branch in the web browser and keeps the picker open. The button is absent without a recognized hosting address and disabled for a branch known to exist only locally, with the explanation **This branch is only on your computer: push it to see its page**. Click a row to select the branch. Enter selects the first matching branch and Escape closes the picker. [Branch picker](../../../packages/apps/web_frontend/src/components/GitBranchPicker.vue).

## 3. Synchronization card

Clicking the synchronization control opens a 408 pixel Information card. Click the control again, click outside, or press Escape to close the card. Closing the card does not start a synchronization. An upstream branch name links to its page in the browser when the hosting address is known, and appears as plain text otherwise.

A spinner replaces the arrows while the card says **Synchronizing with** the upstream branch. When finished, the card reports **Merged** or **Already up to date**, and adds **Sent N commits** only when commits were sent. If the merge stops on conflicts, the card lists the count and names of the files and directs the developer to resolve them in the Source control sidebar section and commit. An error from Git appears in red. A push error appears after the merge result. With no upstream branch, the arrows have 35 percent opacity and the card says **This branch has no upstream branch. Push it first, so it has one.** [Synchronization request](https://github.com/heidrun-org/heidrun/issues/348) · [Synchronization card](../../../packages/apps/web_frontend/src/components/GitSynchronize.vue).

## 4. Background fetch setting

In **Sidebars** in the Settings window, under **Source control**, **Fetch the remote repository in the background** offers **Off**, **1 minute**, **5 minutes**, **10 minutes**, and **30 minutes** as one choice. The default is **5 minutes**. The option's help explains that fetching refreshes the two counts and that a failed fetch shows no notice. [Background fetch request](https://github.com/heidrun-org/heidrun/issues/432).
