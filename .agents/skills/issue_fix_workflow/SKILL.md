---
name: issue_fix_workflow
description: Fix one issue of a repository in four parts, the Issue Fix Setup, the Issue Fix Implementation, the Issue Fix Review, and the Issue Fix Completion, in a temporary worktree. Use it when the developer asks to fix an issue, for example "fix the issue 35", and when the developer asks for a change or for more work during an issue fix. The values of the repository (the target branch, the commands) are in the section "Issue Fix Workflow values" of the file AGENTS.md of the repository.
---

# Issue Fix Workflow

This file gives the steps of the Issue Fix Workflow. The Issue Fix Workflow is the way that every issue fix is made. The steps are general: they name no branch, no tool, and no command of one repository. The values of one repository are in the section "Issue Fix Workflow values" of the file `AGENTS.md` of that repository. To use this skill in another repository, copy the folder of this skill, and write that section in the file `AGENTS.md` of the other repository, from the template in the section "The template" below. Without that section, the skill does not start an issue fix: it warns the developer, as the section "When the values are missing" says. Do not change this file for one repository.

## The values of the repository

Read the section "Issue Fix Workflow values" of the file `AGENTS.md` before step 1 of the Issue Fix Setup. The section gives these values:

- Target branch: the repository’s main development branch, where issue fixes merge. Use the repository’s configured branch name, such as `main` or `dev`.
- Worktree creation command: the command that creates a temporary worktree.
- Worktree folder: the folder where the temporary worktree is.
- Launch command: the command that launches the application in the temporary worktree.
- Required verification commands: the focused checks that must pass, where to run them, and the preparation they need in each worktree. Include how to select and run the focused tests. Both workflows use this list at every verification step.
- Full test command: the complete suite command, its working directory relative to the tested checkout, and its preparation. Write “none” explicitly if the repository has no full suite.
- Full test interval in hours: a finite, nonnegative number. Omission means zero. Both workflows check this interval after merging into the target branch.
- Issue tracker commands: the commands that read an issue, comment on an issue, create an issue, create a pull request, merge a pull request, and close an issue. Configure how to reopen an issue if the tracker can close it on merge.
- Chat rename: whether the chat can be renamed, and how.

### Suggested worktree location during setup

During setup, suggest `.agents/worktree/<branch>` as the worktree folder, relative to the receiving repository root, with this creation command run from that root:

```bash
git fetch origin <target-branch>
git worktree add -b <branch> .agents/worktree/<branch> origin/<target-branch>
```

Replace `<target-branch>` with the repository's target branch and `<branch>` with the temporary branch name. Propose the folder and command for human approval before writing the configuration. An explicit repository choice overrides this suggestion; preserve an existing configured location. This suggestion does not supply missing values automatically or allow the Issue Fix Setup to start without configuration. The Issue Batch Workflow reuses these same configured values.

### When the values are missing

A copied skill first checks configuration when used. Check for the section and setup values before starting the Issue Fix Setup. If any are missing, report that the Issue Fix Workflow is not configured and list the missing values. If only verification settings are missing, the workflow may prepare the fix, but must resolve the settings before requesting review or merging.

Show the relevant part of the template and propose missing values from the receiving repository. Write repository configuration only after the developer agrees. If the existing list includes the full suite, propose moving that command, directory, and preparation to the full test command. Keep the existing focused checks. An omitted interval takes the zero default.

### The template

Write this text in the file `AGENTS.md` of the repository. The first two lines are the pointer: the file `AGENTS.md` always loads, but a skill loads only when the coding agent decides that it matches, so the pointer makes sure that the skill is read.

```markdown
## Issue Fix Workflow

Every issue fix in this repository follows the skill [issue_fix_workflow](.agents/skills/issue_fix_workflow/SKILL.md). Read the skill before you start an issue fix, each time that the developer asks to fix an issue.
The skill names no detail of this repository: it reads the values of this repository in the section "Issue Fix Workflow values" below.

### Issue Fix Workflow values

- Target branch: <the name of the main development branch that receives the merge>
- Worktree creation command: <the command that creates a temporary worktree>
- Worktree folder: <the folder where the temporary worktree is>
- Launch command: <the command that launches the application in the temporary worktree>
- Required verification commands: <focused checks, working directory, and worktree preparation>
- Full test command: <complete suite command, working directory, and preparation, or “none”>
- Full test interval in hours: <zero by default. With a positive interval, check the last completion time after merging>
- Issue tracker commands: <the commands that read, comment on, create, close, and reopen an issue, create a pull request, and merge a pull request>
- Chat rename: <how to rename the chat, or "not available">
```

## Required verification

Use these steps for one issue or for each group in an Issue Batch Workflow. Run the focused checks locally in the appropriate worktree. Follow the [full suite after merging](#full-suite-after-merging) for the full test command. Use a setup that needs no paid issue tracker checks or separate monitoring service. Keep the command results and log locations available through completion.

### Before requesting review

Run the configured focused checks, the tests added or changed by the fix, and the existing tests covering affected behavior in the implementation worktree. Report what passed, what failed, and what could not run, with log locations for failed or incomplete checks. If no tests apply, report how you determined that. Request review only after the required checks pass. Run the applicable checks again after revisions and repeat developer review. If the approved changes are revised, show the complete updated changes, including changes already committed on the temporary branch, and obtain fresh approval.

### Before merging

1. Confirm that the pull request revision contains the approved changes. Fetch the latest remote target branch and record its revision and the approved pull request revision.
2. In an isolated worktree, prepare the result of combining exactly those two revisions using the configured merge method. Set up that worktree as required by the receiving repository. Run the same focused checks against the combined result.
3. After all commands pass, check immediately before merging that the remote pull request and target branch revisions still match the tested revisions. If either revision has changed, verify the new combination first. If the approved changes are revised, including during conflict resolution, obtain fresh review and approval.
4. When both revisions match, merge with the receiving repository’s configured command. Another change can land after the final check. Run the focused checks on the exact revision that lands, as described below.

### After merging

1. In the same session, identify the exact revision the merge put on the target branch from the merge result or issue tracker. Fetch and check out that revision in an isolated worktree, then run the same focused checks there. The current tip can already contain another merge. Apply [Full suite after merging](#full-suite-after-merging) before completing the fix or batch group.
2. Continue completion only after all commands pass. If this verification fails or cannot finish, report the landed revision, failing or incomplete commands, and log locations immediately in the active conversation. Keep the worktree and logs. Keep affected issues open and reopen any affected issue that the issue tracker closed automatically.
3. If verification fails after merging, pause unrelated merges. An approved corrective change can merge after it passes the same steps before merging. Resume unrelated merges only after the required commands pass on the target branch.

### Handling a failed check

At each verification step, a failed or incomplete required command blocks that step. Report the failing or incomplete commands and log locations immediately in the active conversation. A failure reproduced on the target branch helps diagnose the problem and still blocks progress. Fix the behavior or the verification environment, or obtain review for a correction to an incorrect test expectation, then rerun the required commands. After a merge, also follow the recovery instructions above.

## Full suite after merging

Both workflows read the full test command and interval from the same “Issue Fix Workflow values” section. A merge into the configured target branch starts the check. If the full test command is “none”, skip the full suite.

- **Positive interval.** After a single fix or each batch group lands, read the last completed run. Run the full suite if there is no valid record or its completion time is at least the configured interval ago. Otherwise, report when the previous run completed and skip the full suite. A completed failure counts when deciding when the next run is due.
- **Zero interval.** Run the full suite once for a single fix. For a batch, wait until all groups have merged or stopped, then test the exact revision from the last group that landed. A batch that lands no groups runs no full suite.

When due, run the full suite in the same issue conversation on the exact revision reported by the merge. Use an isolated checkout of that revision, the configured working directory, and any required preparation. Wait for the result and report it with the log path before completing the fix or group. Apply the [landed recovery steps](#after-merging) if the run fails or is interrupted. Retry an interrupted run on the same revision. After correcting the test environment, retry on the same revision. If a corrective change is needed, run the full suite on the exact revision where the correction lands before resuming unrelated merges.

### Full test record

Use `.agents/issue_workflow_last_full_test.yaml` in the main checkout. Use the same local lock at `.agents/issue_workflow_full_test.lock` from the time you read the record until you finish saving the result. If another issue thread holds the lock, wait and then check the record again. Keep the record, lock, and logs out of Git.

Save a separate log for each attempt outside the isolated checkout. Record a completed pass or failure. If the run cannot start or is interrupted, report the attempt and keep the previous record. Report an unreadable record as a verification problem.

Record the completion time in Coordinated Universal Time (UTC), the exact revision, whether the run passed or failed, and the absolute log path. Write the new record beside the old one and replace it in a single rename. Report a write failure as incomplete verification. Include the comments and source links below every time. Keep a copy of the result with the fix or batch progress so resuming the same landed verification can reuse it.

```yaml
# Last completed full test run for the shared issue workflows.
# Used to decide when the next run is due. Interrupted runs leave this file intact.
# Issue Fix Workflow: https://github.com/jeromeetienne/coding_agent_plugins/blob/main/skills/issue_fix_workflow/SKILL.md
# Issue Batch Workflow: https://github.com/jeromeetienne/coding_agent_plugins/blob/main/skills/issue_batch_workflow/SKILL.md
completed_at_utc: "2026-01-01T12:00:00Z"
commit: "<full Git commit identifier>"
result: "pass"
log: "<absolute path to the saved log>"
```

## The four parts

Every issue fix has four parts: the Issue Fix Setup, the Issue Fix Implementation, the Issue Fix Review, then the Issue Fix Completion. In the Issue Fix Setup, you prepare the work. In the Issue Fix Implementation, you make the change. In the Issue Fix Review, the developer tests the change. In the Issue Fix Completion, you commit, merge, and close the issue. Each time that the developer asks for a change in the Issue Fix Review, the work goes back to the Issue Fix Implementation. Every issue fix is made in a temporary worktree, always, and never in the main checkout. Write the name of each part in full, for example "Issue Fix Implementation", and never in a shorter form.

The Issue Fix Setup starts when the developer asks you to fix an issue, for example "fix the issue 35". The developer gives the number of the issue. If the developer does not give the number, ask for it. Creating an issue is not a step of the Issue Fix Workflow.

### Issue Fix Setup

1. Read the issue and its comments, with the command "read an issue" of the value "Issue tracker commands".
2. Rename the chat according to its content, as the value "Chat rename" says. When the value says that the rename is not available, skip this step and say so in one line. Never tell the developer that the rename is not possible before you tried the way that the value gives.
3. Create a temporary worktree for the fix, with the value "Worktree creation command". Always create it. Never make the change in the main checkout, and never create only a temporary branch without a worktree. Never create the worktree with another command. Name the temporary branch after the fix and the issue number, for example `remove-unused-folder-35`.
4. Implement and review the fix in the temporary worktree, the value "Worktree folder". Use separate isolated worktrees for the checks before and after merging, as described in [Required verification](#required-verification). Keep all implementation and verification outside the main checkout.

### Processes started for the issue fix

Whoever starts a process for an issue fix is responsible for stopping it. When you start a process, record how to identify it, how to stop it, and how to verify that it has exited. Use the repository's shutdown instructions when they are available. Keep enough information to distinguish these processes from processes in the main checkout and other worktrees.

### Issue Fix Implementation

The Issue Fix Implementation starts when the Issue Fix Setup is done. It starts again each time that the developer asks for a change in the Issue Fix Review.

1. Make the change in the temporary worktree. Update the documents and the tests of the change, as for any change.
2. Do not make a commit. Leave the changes uncommitted until the Issue Fix Completion, so that the developer reads them with the status and the difference of Git. A commit before the Issue Fix Review hides the difference from the developer. When a commit is needed for another reason, its message mentions the issue number.
3. When the developer asks for more work that the issue does not describe, this work is an added request. Follow the section "The added requests" below.
4. When the change is done, follow [Before requesting review](#before-requesting-review). Start the Issue Fix Review after every required verification command passes.

### Issue Fix Review

The Issue Fix Review starts when the Issue Fix Implementation is done. The developer follows the review instructions to inspect the result and confirm that the change works. The Issue Fix Review has two separate messages. Never put the two messages in one message.

The first message asks the developer to review. Put any summary of the checks already performed above a separate, numbered review procedure.

1. Start the procedure with a standalone step to enter the temporary worktree. Put the exact `cd` command with the absolute worktree path, quoted if needed, directly below the instruction in its own fenced `bash` code block. Later commands use that directory.
2. Give each review action a short, numbered instruction. Put each shell command in its own fenced `bash` code block directly below the instruction. Label prerequisites and optional actions explicitly. If sign-in requires approval in a browser, give the browser approval its own numbered instruction.
3. At the step that uses the application or review sample, state whether the application is running or the sample is ready. When the application is already running, label the configured launch command as optional and say to use the launch command only for a restart. When the application needs to be started, give the configured launch command as a required step. Beside any start or restart command, tell the developer how to identify the process the command starts, how to stop the process, and how to confirm that the process has exited. Use the repository's shutdown instructions when they are available. When the project has no application to launch, give the configured review actions after the worktree step.
4. Tell the developer what to inspect and what result to expect. Stop after the procedure. The first message has no question and no button, and it says nothing about the pull request (on GitLab, the merge request) or about the merge.

The developer follows the review procedure, then says that the result is reviewed. The second message comes only after that. Explain that Issue Fix Completion includes committing the reviewed changes, creating and merging the pull request, and closing the issue. Then ask exactly: "Do you approve the reviewed issue fix for completion?"

- Each time that the developer asks for a change, go back to the Issue Fix Implementation. Then send the numbered review procedure again with the current application or sample availability.
- Never start the Issue Fix Completion (the commit, the pull request, the merge, and the closing of the issue) before the developer approves the reviewed issue fix for completion.

### Issue Fix Completion

The Issue Fix Completion starts when the developer approves the reviewed issue fix for completion.

1. Make the commit. Its message mentions the issue number and uses `fixes #<issue number>`. If completion resumes after another round of review, commit only the reviewed revisions that are still uncommitted.
2. Create a pull request (on GitLab, a merge request) from the temporary branch, or update the existing pull request if completion resumes after another round of review. Its description lists each added request, as the section "The pull request" below says.
3. Follow [Before merging](#before-merging) to verify and merge the pull request into the value "Target branch".
4. Follow [After merging](#after-merging). Wait for verification to pass before cleanup or issue closure.
5. Stop the processes you started for this issue fix. If the developer started a process for the issue fix, ask the developer to stop it and confirm that it has exited. Verify that every process started for the issue fix has exited before removing the temporary worktree. Leave processes for the main checkout and other worktrees running. If a process cannot be stopped or its exit cannot be verified, keep the temporary worktree and report which process still needs attention.
6. Remove the temporary worktrees created for the issue fix. Delete the temporary branch locally and on the remote repository. Delete only the temporary branch, never the target branch.
7. Close the issue if it is still open.
8. Rename the chat according to its content, as the value "Chat rename" says.

## The added requests

An added request is more work that the developer asks for after the issue was written, during the Issue Fix Implementation or the Issue Fix Review, and that the issue does not describe. When the developer asks for such work, the issue, the pull request, and the real change do not agree. These rules keep the three in agreement.

The agent decides which kind an added request is, and says it in one line, for example "This is a related added request of issue 607."

- A related added request is in the same part of the application as the issue, and the developer reviews it together with the fix, and it is not larger than the original fix.
- An unrelated added request is any added request that is in a different part of the application, or that could ship alone, or that is larger than the original fix.
- When the agent is not sure, the added request is unrelated.

### A related added request

1. Do the work in the same temporary worktree.
2. Update the documents and the tests of the added work, as for any change.
3. When the work is done, and before the next first message of the Issue Fix Review, add one comment to the issue for this added request, with the command "comment on an issue" of the value "Issue tracker commands". Never edit the first text of the issue: the comments keep the history.
4. Write the comment as the section "The comment" below says.

### An unrelated added request

1. Do not do the work in this temporary worktree.
2. Ask the developer one question: whether to create a new issue for this work. Do not create the new issue before the developer says yes.
3. When the developer says yes, create the new issue with the command "create an issue" of the value "Issue tracker commands". The new issue gets its own Issue Fix Workflow, with its own temporary worktree.
4. Add a line to the new issue with the plain address of the original issue as its own bullet. Add a comment to the original issue with the plain address of the new issue as its own bullet.

### The comment

One comment for each related added request. The comment has these three parts, in this order, each as a bullet:

- What the developer asked, in the words of the developer, in one or two lines.
- What changed, in one or two lines.
- Which files changed. Write each file name as a link to the file.

When the file `AGENTS.md` of the repository has rules for the text of an issue, follow them for the comment and for every other text that you write in an issue.

### The pull request

In the Issue Fix Completion, the description of the pull request lists each related added request, in the same three parts as the comment, and each new issue of an unrelated added request as its own bullet with the plain address of the issue.
