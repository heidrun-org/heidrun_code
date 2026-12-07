# Find new skills and Installed skill

- Created: 28 November 2026
- Last updated: 6 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1163](https://github.com/heidrun-org/heidrun_code/issues/1163)

## 0. Introduction

### 0.1. Skill search and inspection

The windows for finding, inspecting, and installing skills. See the [coding agent configuration glossary](../glossary/coding_agent_configuration.md), [Skill search and installation](../behaviour/skill_search_and_installation.md), and [Settings conversion record](../migration_reference/settings_conversion.md).

## 1. Find new skills

Open **Find new skills** from the More menu. The window and the **Installed skill** window fit within 900 pixels in width and 760 pixels in height, subject to the available window size.

Find new skills shows four lines in this order.

| Line | Controls |
| --- | --- |
| Installation level | **User** and **Workspace**. |
| Source of the skill | **skills.sh**, **Local folder**, and **Code hosting**. |
| Selected source | The skills.sh search field, the Local folder full path and **Choose folder…** button, or the Code hosting folder address field. The folder chooser is the system folder chooser. Only the active source's input is shown. |
| Result | Result rows, or **No result yet.** before the first answer. |

The Code hosting field shows **Refresh** for a valid GitHub address. When GitHub’s request limit prevents a check, the Result line identifies any saved results being shown.

Each line has a title and a circled question mark. Inputs have visible labels. Each help card opens below its mark, centered on the mark, with a heading and one block for each subject. Supply the help in English and French. Escape closes an open card first and a second Escape closes the window. [Information cards request](https://github.com/heidrun-org/heidrun/issues/608) · [Sources and labels request](https://github.com/heidrun-org/heidrun/issues/609).

## 2. Results and inspection

The first line of a result shows the skill name and a circled question mark. The second line shows its location. Local results show **Local folder** and the full path. Code hosting results show **GitHub folder** or **GitLab folder**. Results from skills.sh show the number of installs.

Click the question mark to read the skill file and open an Information card with the skill name and description, its location, and its installation state when installed. Pointer hover alone does not open the card. A location too long for the row scrolls from right to left when the pointer is over the row. The motion begins after 400 milliseconds, takes 12 milliseconds per pixel, and goes back to the start when the pointer leaves. A location that fits stays still.

The fixed-width button group places **Inspect** and **Install** in two equal halves, in that order. The right half says **Installed** and is disabled when the file matches the installed skill. When the files differ, show a warning-colored **Different** label at the left, at the height of the buttons, and offer **Install**. **Inspect** opens **Differences** first for a different skill. A minus marks text present only in the installed skill and a plus marks text present only in the result. The developer can switch to **Rendered** or **Source** and back. **Differences** says when the files match. [Comparison and replacement request](https://github.com/heidrun-org/heidrun_code/issues/849).

## 3. Installed skill

Two independent checkbox buttons appear above the list. **User** shows skills installed for the user and **Workflow** shows skills installed in the selected Workspace. Both are selected when the window opens. Clearing both shows no skills. The origin appears as **Local folder ·** followed by the full path for local installations and **GitLab ·** followed by the project for GitLab installations. [Installed skills list](../../../packages/apps/web_frontend/src/components/skills/InstalledSkillsList.vue).
