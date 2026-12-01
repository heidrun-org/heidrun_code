# Source control sidebar section controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1158](https://github.com/heidrun-org/heidrun_code/issues/1158)

## 0. Introduction

### 0.1. Scope

The [Source control sidebar section](../glossary/sidebars.md#12-source-control-sidebar-section) shows the selected Workspace's local Git changes. The sidebar icon shows the number of changed files. See [Source control behaviour](../behaviour/source_control.md) and the [code hosting migration record](../migration_reference/code_hosting_conversion.md).

## 1. Header and commit controls

The **Source Control** header has four icon buttons. **Commit** uses a check mark, **Refresh** a circular arrow, **View changes** opens the presentation menu, and **More actions** uses three vertical dots and offers **Pull**, **Push**, and **Fetch**.

The **Commit message** text box fills the available width. Its placeholder names the current branch and shows Command–Enter as the commit shortcut. The sparkle button beside the box is outside the text and scrollbar area. It [asks a coding agent to write the message](../behaviour/source_control.md#3-writing-and-committing-a-message).

The full-width primary **Commit** control centres its label and check mark. The arrow opens **Commit**, **Commit and push**, and **Commit (amend the last commit)**. During the starting Workspace's commit, both commit buttons show a spinner, and the primary button shows **Committing…** or **Pushing commit…**.

## 2. Change groups and rows

**Staged Changes** and **Changes** appear in that order, including when empty. Each header shows an arrow, title, and file count. Clicking anywhere on the header folds or unfolds the group. Its action buttons act without folding the group.

On hover, the group header or file row shows the actions for that row.

| Location | Available actions |
| --- | --- |
| Staged Changes header | Stash the changes, Unstage all the changes |
| Changes header | Stash the changes, Discard all the changes, Stage all the changes |
| Staged Changes file | Open the file, Unstage the changes |
| Changes file | Open the file, Discard the changes, Stage the changes |

Both discard controls use the arrow bent 90 degrees to the left. Discarding requires [confirmation](../behaviour/source_control.md#2-actions-on-changes).

**View changes** offers **List** and **Tree**. List shows the file name followed by its containing folder path in grey when present. Tree groups paths by folder within each change group and follows [File explorer tree order](files.md#12-tree-rows). Folders start open and can be folded individually. **Expand All** and **Collapse All** affect folders in both change groups.

Each file row shows a file type icon, its name, and a coloured status letter on the right. The tooltip shows the full path and the status in words. The letters include M for modified, A for added, D for deleted, R for renamed, C for copied, T for type changed, U for untracked, and ! for conflict. Click the row to open the Git diff, which shows the changes to that file. Right-click for **Open diff** and **Open file**. The **Open the file** button also opens the file in a File view pane.
