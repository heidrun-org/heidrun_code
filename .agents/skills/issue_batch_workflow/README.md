# issue_batch_workflow

## Purpose

The Issue Batch Workflow completes related issues through one parent issue. Helper agents implement independent groups in separate temporary worktrees. The developer can review and test each group's changes before approving completion.

## When to use

Use for a parent issue with two or more sub-issues, or a long request containing several related changes. The workflow can create a parent issue and sub-issues from the description. A single issue uses [issue_fix_workflow](../issue_fix_workflow/README.md).

## Requirements

Install both required companions: [issue_fix_workflow](../issue_fix_workflow/README.md) supplies the shared configuration contract and [issue_creation](../issue_creation/README.md) governs issue writing. The coding agent environment must support helper agents and Git worktrees. Provide authenticated issue tracker access, relevant specifications and tests, and the receiving project's check and launch capabilities.

## Install

```bash
npx skills add jeromeetienne/coding_agent_plugin --skill issue_batch_workflow --skill issue_fix_workflow --skill issue_creation
```

See [shared installation options](../../README.md#install-the-skills). Installation does not configure a project or provide the developer's initial decisions.

## Configuration

Use the receiving project's `AGENTS.md` section “Issue Fix Workflow values”: target branch, worktree creation command, worktree folder, launch command, issue tracker commands and chat rename. The [complete receiving-project example](../issue_fix_workflow/README.md#configuration) shows all values. Add the [Issue Batch Workflow pointer](SKILL.md#11-the-pointer) after that section. Keep project-specific commands outside the reusable skill.

Missing sections or values stop the workflow as specified by issue_fix_workflow; the coding agent reports missing values and does not guess. Repository specifications, such as Symbiospec when adopted, also govern the work.

## Concrete example

Illustrative request: “Fix parent issue 194: make project exports easier to use.” The parent has these sub-issues:

| Group | Sub-issues | Dependency |
| --- | --- | --- |
| A: export format | 195: define archive contents; 196: include project settings | First, because other groups consume the format. |
| B: export interface | 197: expose archive download | After A. |
| C: export documentation | 198: describe archive contents and download | After A; can run alongside B if the files are independent. |

The coding agent investigates the issues, comments and specifications, writes the grouping and order in the parent issue, then asks all open questions together with recommended answers. For example: “Should archives include project settings? Recommended: include project settings and exclude credentials.” The developer's answers are recorded in the parent issue before implementation proceeds.

The main session creates one brief and one temporary worktree per group. The brief identifies the decisions, files, rules, and checks for the helper agent. Group A runs first. When Group A passes its checks, the main session gives the developer the worktree path and instructions for reviewing and testing the uncommitted changes. After the developer reviews and explicitly approves Group A, the main session commits and merges Group A. Fresh worktrees for groups B and C start from the updated target branch.

If groups B and C are ready at the same time, the main session can present both for review together. The developer can approve both groups in one response or approve Group B while asking for more changes to Group C. Group C then goes through checks, review, and approval again.

## Results and checks

Each helper agent returns changed files and focused check results. The main session runs a full test run for each changed package and checks the application using the configured launch command when applicable. Explicit approval after review lets the main session commit the group's changes, open and merge the pull request, clean up the temporary branch and worktree, and close the group's sub-issues.

A representative final report says which groups merged, links their pull requests, names decisions taken during work, and lists failed or stopped groups. A group whose checks cannot be repaired keeps its worktree and is not merged. The parent closes only when all sub-issues are closed.

## Approval boundaries

An instruction to start fixing the parent issue authorizes implementation and checks. The main session presents passing groups for review with their changes still uncommitted. After the developer confirms review, the main session sends a separate message asking for explicit approval to commit and merge the named groups.

The [Issue Fix Review](../issue_fix_workflow/SKILL.md#issue-fix-review) supplies the review format. The main session completes only the reviewed groups the developer explicitly approves. The main session records decisions made during implementation in the parent issue and includes them in the final report.

## Related skills and guides

- [issue_fix_workflow](../issue_fix_workflow/README.md): required shared configuration and single-issue alternative.
- [issue_creation](../issue_creation/README.md): required for parent issues, sub-issues and comments.
- [symbio_spec](../symbio_spec/README.md): relevant specification input when used by the receiving project.

## Instructions and references

- [SKILL.md](SKILL.md): authoritative sequence, helper briefs and main-session responsibilities.
