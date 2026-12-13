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

Use the shared [Issue Fix Workflow values](../issue_fix_workflow/SKILL.md#the-template) in the receiving project, including its focused checks and full suite configuration. Add the [Issue Batch Workflow pointer](SKILL.md#11-the-pointer) after that section. Keep project-specific commands outside the reusable skill.

Missing setup values stop the workflow. Missing required verification settings block requests for review and merges. Repository specifications, such as Symbiospec when adopted, also govern the work.

## Concrete example

Illustrative request: “Fix parent issue 194: make project exports easier to use.” The parent has these sub-issues:

| Group | Sub-issues | Dependency |
| --- | --- | --- |
| A: export format | 195: define archive contents; 196: include project settings | First, because other groups consume the format. |
| B: export interface | 197: expose archive download | After A. |
| C: export documentation | 198: describe archive contents and download | After A; can run alongside B if the files are independent. |

The coding agent investigates the issues, comments and specifications, writes the grouping and order in the parent issue, then asks all open questions together with recommended answers. For example: “Should archives include project settings? Recommended: include project settings and exclude credentials.” The developer's answers are recorded in the parent issue before implementation proceeds.

The main session creates one brief and one temporary worktree per group. The brief identifies the decisions, files, rules, and checks for the helper agent. Group A runs first. When Group A passes its checks, the main session gives the developer the worktree path and instructions for reviewing and testing the uncommitted changes. After the developer reviews and explicitly approves Group A, the main session commits Group A and verifies the combined changes before merging. Fresh worktrees for groups B and C start after the revision that landed passes verification on the target branch.

If groups B and C are ready at the same time, the main session can present both for review together. The developer can approve both groups in one response or approve Group B while asking for more changes to Group C. Group C then goes through checks, review, and approval again.

## Results and checks

Each helper agent returns changed files and focused check results. The main session runs focused checks for each group before review, before merging, and on the revision that landed. With the default zero interval, the full suite runs once on the exact revision from the last group that landed. With a positive interval, the same issue conversation checks the last full test time after each merge and runs the suite on the landed revision when due. The main session also checks the application using the configured launch command when applicable. Cleanup and issue closure follow the required landed checks. See the [shared full suite policy](../issue_fix_workflow/SKILL.md#full-suite-after-merging).

A representative final report says which groups merged, links their pull requests, names decisions taken during work, and lists failed or stopped groups. A group whose checks fail keeps its worktree if the failure cannot be resolved. If verification fails after merging, the main session keeps or reopens the affected sub-issues and pauses unrelated merges. The parent closes when the sub-issues are closed and all required landed checks have passed, including the final full run when the interval is zero.

## Approval boundaries

An instruction to start fixing the parent issue authorizes implementation and checks. The main session presents passing groups for review with their changes still uncommitted. After the developer confirms review, the main session sends a separate message asking for explicit approval to commit and merge the named groups.

The [Issue Fix Review](../issue_fix_workflow/SKILL.md#issue-fix-review) supplies the review format. The main session completes only the reviewed groups the developer explicitly approves. The main session records decisions made during implementation in the parent issue and includes them in the final report.

## Related skills and guides

- [issue_fix_workflow](../issue_fix_workflow/README.md): required shared configuration and single-issue alternative.
- [issue_creation](../issue_creation/README.md): required for parent issues, sub-issues and comments.
- [symbio_spec](../symbio_spec/README.md): relevant specification input when used by the receiving project.

## Instructions and references

- [SKILL.md](SKILL.md): authoritative sequence, helper briefs and main-session responsibilities.
