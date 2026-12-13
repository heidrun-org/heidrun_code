---
name: issue_batch_workflow
description: Fix a batch of related issues from one parent issue and its sub-issues. Group and order the sub-issues, run independent groups in parallel in their own worktrees with helper agents, and give the developer a chance to review and test each group. Get the developer's explicit approval before committing or merging any group. Use it when the developer gives a long description of several changes, or a parent issue with sub-issues, for example "fix #194" when issue 194 has sub-issues. The values of the repository (the target branch, the commands) are in the section "Issue Fix Workflow values" of the file AGENTS.md of the repository.
---

# Issue Batch Workflow

The Issue Batch Workflow fixes related issues together. Ask the initial questions together and let independent groups run in parallel. Give the developer a chance to review and test each group before asking for approval to complete the group. The steps use the receiving repository's configured branches, tools, and commands.

Use the [issue_fix_workflow](../issue_fix_workflow/SKILL.md) for one issue. Use the Issue Batch Workflow for one parent issue with two or more sub-issues.

## 1. The values of the repository

Read the same [Issue Fix Workflow values](../issue_fix_workflow/SKILL.md#the-values-of-the-repository), including the focused verification commands and full suite configuration, before step 2.1. Follow [When the values are missing](../issue_fix_workflow/SKILL.md#when-the-values-are-missing) for missing setup values or verification commands. The main session applies the [focused checks](../issue_fix_workflow/SKILL.md#required-verification) to every group and applies the [shared full suite policy](../issue_fix_workflow/SKILL.md#full-suite-after-merging) to the batch.

During setup, reuse the suggested worktree folder and creation command in the [Issue Fix Workflow](../issue_fix_workflow/SKILL.md#suggested-worktree-location-during-setup). Keep one configuration in "Issue Fix Workflow values"; do not create separate batch values. An explicit repository choice overrides the suggestion.

### 1.1. The pointer

Write this text in the file `AGENTS.md` of the repository, after the section "Issue Fix Workflow values". The file `AGENTS.md` always loads, but a skill loads only when the coding agent decides that it matches, so the pointer makes sure that the skill is read.

```markdown
## Issue Batch Workflow

A batch of related issues (one parent issue with two or more sub-issues) follows the skill [issue_batch_workflow](.agents/skills/issue_batch_workflow/SKILL.md), in place of the Issue Fix Workflow. Read the skill before you start, each time that the developer asks to fix such a batch. The skill uses the section "Issue Fix Workflow values" above.
```

## 2. The steps

### 2.1. Read or create the batch

1. When the developer gives an existing parent issue, read the parent issue, its sub-issues, and their comments, with the command "read an issue". Find the sub-issues in the parent issue (the links, and the sub-issues of the issue tracker).
2. When the developer gives a description in the chat, create one parent issue with the description, and one sub-issue for each change, with the command "create an issue" and the skill [issue_creation](../issue_creation/SKILL.md). Link each sub-issue to the parent issue.
3. Rename the chat, as the value "Chat rename" says.

### 2.2. Write the plan and ask every question at once

1. Investigate before you ask. Read the code, the tests, the specifications (for example Symbiospec, when the repository uses the skill [symbio_spec](../symbio_spec/SKILL.md)), and the comments that each sub-issue touches. Do not ask a question that an issue, a comment, or a specification already answers.
2. Group the sub-issues by area. A group is a set of sub-issues that change the same files, or that one person reviews together.
3. Order the groups by their dependencies. A group that changes a shape that another group uses goes first. Groups with no dependency between them run at the same time. Example: group A first, then the groups B and C at the same time.
4. Write the plan in one comment on the parent issue, with the command "comment on an issue": the groups, the sub-issues of each group, the order, and the open questions.
5. Ask every open question in one message to the developer. Give a recommended answer for each question. Then stop and wait.

### 2.3. Record the answers

1. Write the answers of the developer in one comment on the parent issue.
2. A request to start fixing the parent issue and the answers to the initial questions authorize implementation and checks. Completion requires explicit approval after the developer reviews the changes.
3. When a new implementation question comes during the work, take the recommended answer, write it in the parent issue, and report it in the final message.

### 2.4. Write one brief file for each group

Each helper agent starts empty. A brief file stops each helper agent from reading every rule file again. Write one brief file for each group, in the scratchpad directory, never in the repository. The brief file holds:

- The sub-issues of the group, with their links and the decisions of the developer.
- The worktree folder of the group, and the files and folders that the group may change.
- The rules that matter for the group, copied short from `AGENTS.md`, the nearest `CONTEXT.md` files, the agent rules, and the approved specifications that the group touches. Name the full file of each rule, so that the helper agent reads it only when the short rule is not enough.
- The test commands for the changed files. The main session checks all affected behavior and runs the configured focused verification commands.
- What the helper agent must not do: no commit, no pull request, no merge, no question to the developer.

### 2.5. Implement each group

1. For each group, create one temporary worktree with the value "Worktree creation command". Name the temporary branch after the group and the parent issue number, for example `settings-page-194`. Copy into the worktree the local files that the main checkout needs to run and that Git does not track, for example the file `.env`.
2. Start one helper agent for each group, with its brief file. Start the independent groups at the same time. Start a group only after each group it depends on is merged and passes verification on the target branch. Create its worktree from the target branch after that verification passes.
3. During the work, the helper agent runs tests added or modified by the group and the tests of affected behavior. The main session handles the full suite after merging.
4. The helper agent updates the documents, the tests, the `CONTEXT.md` files, and the specifications of its change, as for any change.

### 2.6. Check each group

When the helper agent of a group is done, the main session checks the group.

1. Follow [Before requesting review](../issue_fix_workflow/SKILL.md#before-requesting-review). Run and report the focused checks for the group. Follow the shared failure instructions for any failed or incomplete check.
2. Launch the application in the worktree with the value "Launch command", and check each change of the group yourself, for example by opening the changed pages in a browser.
3. When the checks pass, leave the changes uncommitted in the group's worktree and start developer review. When a check fails and you cannot fix it, stop the group, keep its worktree, and report the failure immediately and in the final message.

### 2.7. Review and approve groups

1. Follow the [Issue Fix Review](../issue_fix_workflow/SKILL.md#issue-fix-review) format for two separate messages. In the first message, name the parent issue and each group and its sub-issues. For each group, give the check results, the exact command to enter the worktree, what the developer can inspect or test there, and the expected results. Include the configured launch or review actions.
2. Present independent groups together when they are ready at the same time. Present any group that other groups depend on as soon as its checks pass. Continue implementing and checking independent groups while waiting for the developer.
3. After the developer confirms review, send the second message. Name the parent issue and the reviewed groups. Explain that approval authorizes committing the reviewed changes, opening and merging the pull requests, and closing the groups' sub-issues. Ask explicitly, for example, "Do you approve committing and merging the reviewed changes for groups A and B of parent issue #194?"
4. One response can approve several named groups. Complete only the reviewed groups the developer explicitly approves. Keep other groups and their worktrees available while review or approval is pending.
5. If the developer requests changes, or the reviewed changes are revised before merging, repeat the checks and review for each affected group. Show the full updated changes and obtain fresh approval before committing the revisions or merging the group.

### 2.8. Complete approved groups

Complete explicitly approved groups one at a time. Independent groups can still be implemented and reviewed in parallel.

1. Commit the reviewed changes with a message that names each sub-issue with `fixes #<number>`. Create the pull request with the command "create a pull request". If completion resumes after another round of review, commit the reviewed revisions and update the existing pull request.
2. Follow [Before merging](../issue_fix_workflow/SKILL.md#before-merging) to verify and merge into the value "Target branch".
3. Follow [After merging](../issue_fix_workflow/SKILL.md#after-merging). Record the exact landed revision of each group. With a positive interval, check whether the full suite is due after this merge. With a zero interval, apply the batch full run step in [2.9](#29-send-one-short-final-message) when all groups have merged or stopped. Wait for the required landed checks before merging another group, starting a dependent group, cleaning up, or closing the group's sub-issues. Follow the shared recovery instructions if verification fails.
4. Delete the temporary branch locally and on the remote repository, and remove the group's temporary worktrees. Never delete the target branch.
5. Close the group's sub-issues that are still open with the command "close an issue".

### 2.9. Send one short final message

When every group is merged or stopped:

1. With a zero interval and a configured full suite, apply the [full suite policy](../issue_fix_workflow/SKILL.md#full-suite-after-merging) to the exact revision from the last group that landed, if any. This also applies if a remaining group stopped after that merge. Reuse the saved result if the run has already finished. On failure or interruption, apply the shared recovery instructions and keep the parent and affected sub-issues open or reopen them. Close the parent issue when all its sub-issues are closed, the landed focused checks have passed for every merged group, and any required zero-interval full run has passed.
2. Rename the chat, as the value "Chat rename" says.
3. Send one short message to the developer:
   - What is merged, with the pull requests and the places to look at, for example the website addresses.
   - The answers that you took without the developer (step 2.3).
   - Anything that failed, or that needs a decision of the developer.
