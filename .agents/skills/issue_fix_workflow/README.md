# issue_fix_workflow

## Purpose

The Issue Fix Workflow takes one existing issue through Issue Fix Setup, Issue Fix Implementation, Issue Fix Review and Issue Fix Completion. A temporary worktree keeps the change separate from the main checkout, and uncommitted changes remain visible for developer review.

## When to use

Use for a request such as “Fix issue 35,” or further changes during that issue fix. An issue number is required; creating the initial issue is a separate task. Use [issue_batch_workflow](../issue_batch_workflow/README.md) for a parent issue with two or more sub-issues.

## Requirements

The receiving project needs Git worktrees, access to the issue and comments, configured issue tracker commands, and the capabilities needed to check and launch the project. The skill uses [issue_creation](../issue_creation/README.md) when writing issue comments; install that skill for those operations. Project rules and specifications still apply.

## Install

```bash
npx skills add jeromeetienne/coding_agent_plugin --skill issue_fix_workflow --skill issue_creation
```

See [shared installation options](../../README.md#install-the-skills). Installation does not supply receiving-project commands or authorize completion before review.

## Configuration

Add the pointer and complete “Issue Fix Workflow values” section from [the instruction template](SKILL.md#the-template) to the receiving project's `AGENTS.md`. Missing setup values stop the workflow before reading the issue or creating a worktree. Missing focused checks or a missing full test command choice blocks requests for review and merges. The coding agent reports missing values and offers to propose them for approval.

This example uses a GitHub project with local tests and type checks. Replace the example values with approved commands for the receiving project.

```markdown
### Issue Fix Workflow values

- Target branch: `main`.
- Worktree creation command: from the main checkout, run `git fetch origin main`, then `git worktree add -b <branch-name> .agents/worktrees/<branch-name> origin/main`.
- Worktree folder: `.agents/worktrees/<branch-name>` in the main checkout.
- Launch command: from the temporary worktree, run `pnpm dev`.
- Required verification commands: in each initialized worktree, run `pnpm run typecheck` from the repository root and use the test runner to check affected test files.
- Full test command: in the initialized checkout of the revision to test, run `pnpm test` from the repository root.
- Full test interval in hours: 0.
- Issue tracker commands: use `--repo example/project` for each command below. Write multiline bodies to temporary files.
  - Read an issue: `gh issue view <number> --json title,body,comments,state,url`.
  - Comment on an issue: `gh issue comment <number> --body-file <file>`.
  - Create an issue: `gh issue create --title <title> --body-file <file>`.
  - Create a pull request: push with `git push -u origin <branch-name>`, then `gh pr create --base main --head <branch-name> --title <title> --body-file <file>`.
  - Merge a pull request: `gh pr merge <number> --merge`.
  - Close an issue: `gh issue close <number>`.
  - Reopen an issue: `gh issue reopen <number>`.
- Chat rename: not available.
```

Keep the values in the receiving project, outside the reusable skill folder. See [Required verification](SKILL.md#required-verification) for the checks both workflows require. See [Full suite after merging](SKILL.md#full-suite-after-merging) for how the issue conversation checks when the suite is due.

## Concrete example

Illustrative issue 35 says that opening an empty project shows an error and requires the empty project to open normally. Request:

> Fix issue 35 using the Issue Fix Workflow.

1. **Issue Fix Setup:** read issue 35 and its comments, attempt the configured chat rename, and create `.agents/worktrees/open-empty-project-35` using the configured command.
2. **Issue Fix Implementation:** correct the empty-project behaviour and update relevant documents and tests in that worktree. Leave the change uncommitted.
3. **Issue Fix Review.** Once all required verification commands pass, send the numbered review procedure shown below and wait for the developer to review the result. Once the developer reports reviewing the result, explain the completion actions in a separate message and ask “Do you approve the reviewed issue fix for completion?” Requested corrections return to Issue Fix Implementation and restart Issue Fix Review.
4. **Issue Fix Completion.** After approval, commit with `fixes #35` and create the pull request. Verify the approved changes combined with the latest remote target branch before merging. Run the focused checks and the example’s zero-interval full suite on the exact revision that landed on the target branch before completion. Whoever started each process for the issue fix stops that process. The coding agent verifies that the processes have exited before removing the temporary worktree, then deletes the temporary branch and closes the issue. See [Issue Fix Completion](SKILL.md#issue-fix-completion) if a process is still running or its exit cannot be verified.

### First Issue Fix Review message

In this example, the application runs in the same terminal as the launch command and exits when the command ends.

The check for opening an empty project passed.

1. Enter the temporary worktree.

   ```bash
   cd /path/to/project/.agents/worktrees/open-empty-project-35
   ```

2. **The application is already running.** If you need to restart the application, run the optional command below.

   ```bash
   pnpm dev
   ```

   If you run the command, keep track of the terminal you used. To stop the application you started, press **Ctrl+C** in that terminal and confirm that the command prompt returns.

3. Open an empty project and confirm that no error appears.

If the application needs to be started, step 2 is required. Write “The application is stopped. Start the application.” and include the same launch command and shutdown instructions.

## Results and added requests

The result progresses from an uncommitted, reviewable fix to a merged pull request and closed issue after acceptance. The target branch is retained.

Related added requests stay in the same worktree, with one issue comment per request recording the developer's words, the change and linked files. The pull request repeats that record. An unrelated request needs permission to create a new issue and receives its own workflow and worktree; cross-link the issues. Uncertain requests are treated as unrelated.

## Approval boundaries

Do not commit during Issue Fix Implementation. Developer acceptance of Issue Fix Review precedes Issue Fix Completion. A request for further changes restarts implementation and review. The Issue Batch Workflow also requires explicit approval after developer review.

## Related skills and guides

- [issue_creation](../issue_creation/README.md): required when writing issue comments or new issues.
- [issue_batch_workflow](../issue_batch_workflow/README.md): related alternative for a parent issue with multiple sub-issues.
- [rules_of_the_repo](../rules_of_the_repo/README.md): applies when the receiving project uses that rule system.

## Instructions and references

- [SKILL.md](SKILL.md): exact configuration template, four parts, review messages and added-request rules.
