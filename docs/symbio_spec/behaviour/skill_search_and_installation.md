# Skill search and installation

- Created: 28 November 2026
- Last updated: 6 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1163](https://github.com/heidrun-org/heidrun_code/issues/1163)

## 0. Introduction

### 0.1. Searching and replacing skills

The [Find new skills window](../user_interface/find_new_skills.md) searches three sources and compares results with skills at the selected installation level. The [Settings conversion record](../migration_reference/settings_conversion.md) retains technical details.

## 1. Searching the selected source

Heidrun Code saves the chosen installation level. The window opens on **skills.sh** each time. Each source keeps its own input while the developer switches among the sources. Returning to a source uses its input again. An answer for an old input or source cannot replace the newest result.

- **skills.sh** searches 300 milliseconds after the last keystroke. An address typed in the search field is a search term.
- **Local folder** checks the path 300 milliseconds after the last keystroke or immediately after a folder is chosen. It skips links and hidden folders when looking for skills. Installing copies the skill folder to the selected level with no network transfer.
- **Code hosting** checks a GitHub or GitLab folder address 500 milliseconds after the last keystroke. It checks the form of the address before contacting the hosting service. Only public repositories are supported. An invalid address or an excessively large file listing reports an error without results. The source records GitLab's 1,000-file scan limit.

A folder containing `SKILL.md` represents one skill. Otherwise, each direct subfolder containing `SKILL.md` represents a skill. Heidrun Code does not search deeper. Folder results are sorted by name. A folder with no matching file returns an error and no result rows. [Local folder and Code hosting tests](../../../packages/apps/web_frontend/src/components/skills/FindSkills.test.ts) · [Source selection request](https://github.com/heidrun-org/heidrun/issues/609).

For GitHub, discovery and automatic comparisons share the saved file list from one repository revision. Reopening the search or switching workspaces can reuse the list for up to one hour. **Refresh** checks GitHub for a new revision. If GitHub’s request limit prevents a refresh, the window shows saved results when available and explains when the developer can retry. [Request to reduce GitHub calls](https://github.com/heidrun-org/heidrun_code/issues/1227).

## 2. Comparison and replacement

When a result has the same folder name as a skill installed at the selected level, compare the names and contents of the files selected for installation. Adding, editing, or removing a supporting file can produce a **Different** label. A saved comparison is identified as such when the source is unavailable. [Full skill comparison request](https://github.com/heidrun-org/heidrun_code/issues/1051).

Replacing a different installed skill requires confirmation. After confirmation, the installed folder moves to the Trash before installation begins. If installation then fails, show that the previous version is in the Trash. The [result row and inspection view](../user_interface/find_new_skills.md#2-results-and-inspection) show the comparison. [Comparison and replacement request](https://github.com/heidrun-org/heidrun_code/issues/849).
