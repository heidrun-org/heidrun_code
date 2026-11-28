# Past chats and Dynamic topics inventory

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference for review
- Related framing: [User Interface inventory](README.md)
- Related issue: [issue 1142](https://github.com/heidrun-org/heidrun_code/issues/1142)

## 0. Scope

Past chats controls, list, topic extraction, and Information cards. See the [related Glossary](../../glossary/chats.md) and [review proposal](../../proposals/user_interface_migration_review.md).

## 1. Rules of the Past chats sidebar section

[sidebars/chats/README.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/README.md).

Related issues from the source, retained as evidence leads. [issue 337](https://github.com/heidrun-org/heidrun/issues/337)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/README.md#L10) This folder holds the rules of the Past chats sidebar section. | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/README.md#L12) Read chats_list.md for the list of chats, chats_header_and_sort.md for the buttons at the top and the sort… | Navigation / migration reference | — |

## 2. Past chats sidebar section: the summary of a chat

[sidebars/chats/chat_summary.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md).

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 9](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L9) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 11](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L11) Under the title, each chat shows a summary in muted color, in up to four lines. A line has no indent: its icon… | Behaviour, Styling | Split the mixed passage when converting. |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L12) 1. The clock icon, then the first and the last date, then the number of messages from the developer. | User Interface / Behaviour to separate | Confirm the owner during review. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L13) 2. The icon of the forge of the repository (GitHub or GitLab, else the Git icon), then the issue numbers, then… | User Interface | — |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L14) 3. The file icon, then the names of the first two files that the coding agent wrote, then "+" and how many… | User Interface / Behaviour to separate | Confirm the owner during review. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L15) 4. The icon folder-symlink, then the names of the first two worktrees where the coding agent worked, then "+"… | User Interface / Behaviour to separate | Confirm the owner during review. |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L16) The worktrees line, how the program finds the worktrees, and the information card of the line are in… | User Interface | — |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L17) Every information card of a chat is 34 rem wide, and narrower when the window leaves less room at the left of… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 18](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L18) The package data_layer_coding_agents finds the summary without a model, by reading the file of the chat, and… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 19](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L19) The program also reads the tokens of each chat in the same read, without a model, and keeps them for each… | Behaviour | — |
| [Line 20](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L20) The program turns the tokens into money with the public price of each model: the price of an input token, of an… | User Interface, Behaviour, Styling, Engineering | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 21](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chat_summary.md#L21) The package data_layer_coding_agents keeps what it read in each file in the file chats_cache.json, next to the… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |

## 3. Past chats sidebar section: the header and the Chats sort dropdown menu

[sidebars/chats/chats_header_and_sort.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_header_and_sort.md).

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 9](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_header_and_sort.md#L9) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 11](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_header_and_sort.md#L11) The top of the Past chats sidebar section is one line with two Bootstrap button groups (btn-group with… | User Interface, Behaviour, Styling, Engineering | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_header_and_sort.md#L12) The compact view is the first look of the list: the rows are tight. The expanded view gives more air: each row… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_header_and_sort.md#L13) The Chats sort dropdown menu sits at the right of the top line, at the left of the group of the two view… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_header_and_sort.md#L14) 1. "Sort by": "Created on" (the date of the first record that has a date, or the date of the file when no… | Behaviour | — |
| [Lines 15–16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_header_and_sort.md#L15-L16) 2. "Order": "Ascending" (the icon sort-up) and "Descending" (the icon sort-down). The order applies to the sort… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |

## 4. Past chats sidebar section: the list of chats

[sidebars/chats/chats_list.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md).

Related issues from the source, retained as evidence leads. [issue 250](https://github.com/heidrun-org/heidrun/issues/250) · [issue 557](https://github.com/heidrun-org/heidrun/issues/557) · [issue 617](https://github.com/heidrun-org/heidrun/issues/617)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L12) The Past chats sidebar section is a sidebar section of the right sidebar. It lists the chats of the selected… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L13) The name of the Past chats sidebar section on the screen is "Past chats". The tooltip of its icon in the… | User Interface, Behaviour | Compare [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L14) The folder of the selected workspace gives the chats: the root of the repository that holds the folder of the… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L15) Below the separator, the list shows the title of each chat of the chosen coding agent, in the order of the… | User Interface, Behaviour | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L16) A review chat of Codex is not in the list, and is not in the SQLite file of the package… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L17) Each row of the list has a Bootstrap button group at the right of its title, with two buttons that show only an… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 18](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L18) The list shows 5 chats at the start. Under the list, two buttons stay visible all the time: "Show more" on the… | User Interface, Behaviour, Styling, Engineering | Split the mixed passage when converting. |
| [Line 19](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L19) The rows of the list use the Bootstrap list group. The separators, the margins, and the background of a row… | User Interface, Styling, Engineering | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 20](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L20) The button of the Past chats sidebar section shows no number. | User Interface | — |
| [Line 21](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L21) The list copies the new chats into the SQLite file with chats_synchronize, then reads them with chats_list,… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 22](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L22) The list gets all its data from the package data_layer_coding_agents. The desktop application and the web page… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 23](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/chats_list.md#L23) The ideas for later are in issue #250. | User Interface / Behaviour to separate | Confirm the owner during review. |

## 5. Rules of the dynamic topics

[sidebars/chats/dynamic_topics/README.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/README.md).

Related issues from the source, retained as evidence leads. [issue 337](https://github.com/heidrun-org/heidrun/issues/337)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/README.md#L10) This folder holds the rules of the dynamic topics of the Past chats sidebar section. | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/README.md#L12) Read settings_section.md for the settings, extraction_methods.md for the two methods that extract the topics,… | Navigation / migration reference | — |

## 6. Past chats sidebar section: clustered dynamic topics

[sidebars/chats/dynamic_topics/clusters.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/clusters.md).

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 9](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/clusters.md#L9) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 11](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/clusters.md#L11) The section "Dynamic topics" of the Settings window has a second part, "Clustered dynamic topics": a Bootstrap… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/clusters.md#L12) While the option "Clustered dynamic topics" is off, the dynamic topic bar and the topics on the row of each… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/clusters.md#L13) The clusters come from the translation table, the file topic_clusters.json in the data folder of Heidrun Code:… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/clusters.md#L14) The button "Rebuild the clusters" empties the translation table, on the disk too, and asks for the clusters of… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/clusters.md#L15) The option "Clustered dynamic topics" works with both methods: the clusters are made from the raw dynamic… | User Interface / Behaviour to separate | Confirm the owner during review. |

## 7. Past chats sidebar section: dynamic topics on the rows and the dynamic topic bar

[sidebars/chats/dynamic_topics/display.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md).

Related issues from the source, retained as evidence leads. [issue 422](https://github.com/heidrun-org/heidrun/issues/422)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md#L12) Under the title of each chat, one single line shows its dynamic topics: at most three small rounded labels… | User Interface, Behaviour, Styling, Engineering | Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md#L13) The dynamic topic bar is the last part of the header, between the line of the two groups and the separator… | User Interface, Behaviour, Styling, Engineering | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md#L14) The tooltip (the title) of the button of a topic gives the number of chats of the list that have the topic, for… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md#L15) Each topic label on the row of a chat is a button (Bootstrap badge on a button). A click on it does the same as… | User Interface, Behaviour, Engineering | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md#L16) A click on a topic of the dynamic topic bar shows only the chats that have the topic, and a click on "All"… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/display.md#L17) While the option "Enable dynamic topics" of the Settings window is off (the option dynamicTopics, default on),… | User Interface, Behaviour | Split the mixed passage when converting. |

## 8. Past chats sidebar section: the methods of the dynamic topic extraction

[sidebars/chats/dynamic_topics/extraction_methods.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md).

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 9](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md#L9) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 11](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md#L11) The method "Keyword" reads the dynamic topic source information of each chat: the title, the first messages… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md#L12) The cache of the method "Keyword" is in the localStorage of the web frontend, under the key… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md#L13) The method "Language model" reads the title and the first messages that the developer typed (two parts of the… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md#L14) The cache of the method "Language model" is in the localStorage of the web frontend, under the key… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md#L15) Under the radio buttons of the choice "Extraction method", a line in muted color says why the last call of the… | Behaviour, Styling | Split the mixed passage when converting. |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/extraction_methods.md#L16) Both methods do nothing while the option "Enable dynamic topics" is off: the method "Keyword" makes no entry… | Behaviour, Engineering | Split the mixed passage when converting. |

## 9. Dynamic topics rules index

[sidebars/chats/dynamic_topics/index.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md).

Related issues from the source, retained as evidence leads. [issue 337](https://github.com/heidrun-org/heidrun/issues/337)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md#L10) This file lists the files and the subfolders of this folder, for agents and tools. | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md#L12) README.md: the overview of this folder, for people. | Navigation / migration reference | — |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md#L13) clusters.md: the clustered dynamic topics, the translation table, and the button "Rebuild the clusters". | Navigation / migration reference | — |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md#L14) display.md: the dynamic topics on the row of each chat, and the dynamic topic bar. | Navigation / migration reference | — |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md#L15) extraction_methods.md: the methods "Keyword" and "Language model", and their caches. | Navigation / migration reference | — |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md#L16) settings_section.md: the section "Dynamic topics" of the Settings window. | Navigation / migration reference | — |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/index.md#L17) topic_timeline.md: the topic timeline, its button in the header, the order of its rows, and its clicks. | Navigation / migration reference | — |

## 10. Past chats sidebar section: the section "Dynamic topics" of the Settings window

[sidebars/chats/dynamic_topics/settings_section.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/settings_section.md).

Related issues from the source, retained as evidence leads. [issue 422](https://github.com/heidrun-org/heidrun/issues/422) · [issue 556](https://github.com/heidrun-org/heidrun/issues/556) · [issue 608](https://github.com/heidrun-org/heidrun/issues/608) · [issue 646](https://github.com/heidrun-org/heidrun/issues/646)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/settings_section.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/settings_section.md#L12) The Settings window has a section "Dynamic topics", the seventh section of its sidebar, just before the section… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/settings_section.md#L13) The title "Extraction method" is followed, on the same line, by a circled question mark (the icon… | User Interface, Behaviour, Styling | Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/settings_section.md#L14) The information card of a circled question mark in the Settings window follows the rules of every information… | User Interface, Behaviour | Compare [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |

## 11. Past chats sidebar section: the topic timeline

[sidebars/chats/dynamic_topics/topic_timeline.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md).

Related issues from the source, retained as evidence leads. [issue 264](https://github.com/heidrun-org/heidrun_code/issues/264)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md#L12) The header of the Past chats sidebar section has a button with the icon bar-chart-steps and the tooltip "Show… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md#L13) The topic timeline shows the dynamic topics of the chats that the list shows, the same topics as the rows of… | User Interface | — |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md#L14) The rows are in the order "related topics together" (relatedTopicOrder in lib/topic_timeline.ts). The first row… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md#L15) A click on a topic keeps only the chats of the topic: the other dots and lines are dimmed, and the topic is… | Behaviour | — |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md#L16) The tooltip of a dot gives the title of the chat and the date of its last message. A click on a dot, or the key… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/dynamic_topics/topic_timeline.md#L17) When no chat of the list has a dynamic topic, the topic timeline says so in one line, and shows no picture. | User Interface, Behaviour | Split the mixed passage when converting. |

## 12. Past chats sidebar section rules index

[sidebars/chats/index.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md).

Related issues from the source, retained as evidence leads. [issue 337](https://github.com/heidrun-org/heidrun/issues/337)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L10) This file lists the files and the subfolders of this folder, for agents and tools. | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L12) README.md: the overview of this folder, for people. | Navigation / migration reference | — |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L13) chat_summary.md: the four lines of the summary of a chat, how the program reads the summary, the tokens, and… | Navigation / migration reference | — |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L14) chats_header_and_sort.md: the two button groups at the top, the views, and the Chats sort dropdown menu. | Navigation / migration reference | — |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L15) chats_list.md: the list of chats, the buttons "Show more" and "Show less", and the refresh of the list. | Navigation / migration reference | — |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L16) dynamic_topics/: the dynamic topics of a chat. | Navigation / migration reference | — |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L17) past_chats_settings_section.md: the heading "Past chats" of the section "Sidebars" of the Settings window, with… | Navigation / migration reference | — |
| [Line 18](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/index.md#L18) information_cards/: the information cards of a chat. | Navigation / migration reference | — |

## 13. Rules of the information cards

[sidebars/chats/information_cards/README.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/README.md).

Related issues from the source, retained as evidence leads. [issue 337](https://github.com/heidrun-org/heidrun/issues/337)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/README.md#L10) This folder holds the rules of the information cards of a chat. Each file covers one line of the summary of a… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/README.md#L12) Read the file of the line that you change. | Navigation / migration reference | — |

## 14. Past chats sidebar section: the dates line

[sidebars/chats/information_cards/dates_line.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/dates_line.md).

Related issues from the source, retained as evidence leads. [issue 442](https://github.com/heidrun-org/heidrun/issues/442)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/dates_line.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/dates_line.md#L12) The dates line has an information card, opened the same way as the information card of the files line: the… | User Interface, Behaviour, Styling | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md) · [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/dates_line.md#L13) The information card of the dates line has a title with the clock icon and the text "Dates and messages", then… | User Interface, Behaviour, Styling | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md) · [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |

## 15. Past chats sidebar section: the files line

[sidebars/chats/information_cards/files_line.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/files_line.md).

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 9](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/files_line.md#L9) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 11](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/files_line.md#L11) The files line has an information card. The files line gets a background while the pointer is over it, and the… | User Interface, Behaviour, Styling | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md) · [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/files_line.md#L12) The information card has a title with the files icon and the number of files written, then one row for each… | User Interface, Behaviour, Styling, Platform Support, Engineering | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md) · [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/files_line.md#L13) The folders of a file are the path below the root of the repository. A file that the coding agent wrote in a… | User Interface, Behaviour | Compare [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/files_line.md#L14) "VS Code" opens the file at the root of the repository, after it checks the file against the folder of the… | User Interface, Behaviour | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md) · [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/files_line.md#L15) Each time the information card opens, the program tells which files exist (the Tauri command… | User Interface, Behaviour, Engineering | Compare [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |

## 16. Information cards rules index

[sidebars/chats/information_cards/index.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/index.md).

Related issues from the source, retained as evidence leads. [issue 337](https://github.com/heidrun-org/heidrun/issues/337)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/index.md#L10) This file lists the files and the subfolders of this folder, for agents and tools. | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/index.md#L12) README.md: the overview of this folder, for people. | Navigation / migration reference | — |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/index.md#L13) dates_line.md: the dates line and its information card, with the tokens and the estimated cost of the chat. | Navigation / migration reference | — |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/index.md#L14) files_line.md: the files line and its information card. | Navigation / migration reference | — |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/index.md#L15) references_line.md: the references line and its information card. | Navigation / migration reference | — |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/index.md#L16) worktrees_line.md: the worktrees line and its information card. | Navigation / migration reference | — |

## 17. Past chats sidebar section: the references line

[sidebars/chats/information_cards/references_line.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md).

Related issues from the source, retained as evidence leads. [issue 1010](https://github.com/heidrun-org/heidrun_code/issues/1010) · [issue 607](https://github.com/heidrun-org/heidrun/issues/607) · [issue 617](https://github.com/heidrun-org/heidrun/issues/617) · [issue 808](https://github.com/heidrun-org/heidrun/issues/808)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L12) The references line has an information card, opened the same way as the information card of the files line: the… | User Interface, Behaviour, Styling | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md) · [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L13) The information card of the references line has a title with the icon of the forge and the text "Issues and… | User Interface, Behaviour, Styling | Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L14) A click on a row opens its details under the row, one row at a time, and a second click on the row closes them.… | User Interface, Behaviour | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L15) The first line shows the repository and the date of the creation ("heidrun-org/heidrun on Oct 11"). The name of… | User Interface, Behaviour, Platform Support, Engineering | Split the mixed passage when converting. |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L16) The title is shown only where the row above the card does not show it, as in the card of the Code hosting… | User Interface, Behaviour, Styling | Split the mixed passage when converting. |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L17) The state is in a pill. The colors of the pill are in sidebars_appearance.md. | User Interface / Behaviour to separate | Confirm the owner during review. |
| [Line 18](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L18) The beginning of the description is plain text in at most five lines. The labels of an issue show in their… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 19](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L19) The last line shows the person who opened it, with the picture of that person. The line says "<login> opened… | User Interface, Behaviour | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md). Split the mixed passage when converting. |
| [Line 20](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L20) Each time the information card of the references line opens, the program reads every row, four rows at a time.… | User Interface, Behaviour, Engineering | Compare [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 24](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L24) The chat action requires preparation for the Heidrun Code Dashboard before sending the first message. Codex… | Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 25](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L25) If preparation fails, no coding agent command or issue prompt is sent. If the Codex identifier report fails… | Behaviour | — |
| [Line 26](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L26) A prepared resumed chat can report Finished before its first prompt. The launch waits for Idle or Finished with… | User Interface / Behaviour to separate | Confirm the owner during review. |
| [Line 27](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/references_line.md#L27) The same behavior applies to GitHub issues and pull requests, and GitLab issues and merge requests. | User Interface / Behaviour to separate | Confirm the owner during review. |

## 18. Past chats sidebar section: the worktrees line

[sidebars/chats/information_cards/worktrees_line.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md).

Related issues from the source, retained as evidence leads. [issue 386](https://github.com/heidrun-org/heidrun/issues/386)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L12) The worktrees line is the fourth line of the summary of a chat. It starts with the icon folder-symlink, then… | Behaviour | — |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L13) The name of a worktree is the folder after .claude/worktrees/ (Claude Code) or after .codex/worktrees/ (Codex).… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L14) The name of a worktree that no longer exists is followed by the small icon slash-circle (a circle with a slash,… | Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L15) The worktrees line has an information card, opened the same way as the information card of the files line: the… | User Interface, Behaviour, Styling | Compare [Sidebar and Status bar appearance](../../styling/sidebars_status_and_settings.md) · [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 16](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L16) A row has an icon (folder-symlink, or slash-circle for a worktree that no longer exists), three lines, and… | User Interface, Behaviour, Styling | Split the mixed passage when converting. |
| [Line 17](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L17) The three buttons of a row, in this order: the button with the icon window-plus opens the folder of the… | User Interface, Behaviour, Engineering | Compare [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 18](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L18) Each time the information card opens, the program asks the Tauri command chats_worktrees_branches about every… | User Interface, Behaviour, Engineering | Compare [Sidebar and Status bar controls](../../user_interface/web_styling_layout.md#2-sidebar-and-status-bar-controls). Split the mixed passage when converting. |
| [Line 22](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/information_cards/worktrees_line.md#L22) The decisions of this file come from issue 386. | Migration reference | — |

## 19. Past chats sidebar section: the heading "Past chats" of the section "Sidebars" of the Settings window

[sidebars/chats/past_chats_settings_section.md](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/past_chats_settings_section.md).

Related issues from the source, retained as evidence leads. [issue 442](https://github.com/heidrun-org/heidrun/issues/442) · [issue 556](https://github.com/heidrun-org/heidrun/issues/556)

| Source passage | Proposed destination | Existing Symbiospec material or evidence |
| --- | --- | --- |
| [Line 10](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/past_chats_settings_section.md#L10) This file is a part of the rules of the user interface of Heidrun Code. The words are defined in… | Navigation / migration reference | — |
| [Line 12](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/past_chats_settings_section.md#L12) The Settings window has a section "Sidebars", with one heading for each sidebar section: "Needs you", "Past… | User Interface | — |
| [Line 13](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/past_chats_settings_section.md#L13) Under the heading "Past chats", the section holds one choice, "Read the chats again every": a Bootstrap 6… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
| [Line 14](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/past_chats_settings_section.md#L14) Under the button group, a help paragraph (form-text) says that, while the Past chats sidebar section is on the… | User Interface, Behaviour | Split the mixed passage when converting. |
| [Line 15](https://github.com/heidrun-org/heidrun_code/blob/de25f83b2e67e278ac3ac116216bd64f6a71edd7/docs/agents_rules/user_interface/sidebars/chats/past_chats_settings_section.md#L15) The Past chats sidebar section reads the chats again after this delay, while it is on the screen. A change of… | User Interface, Behaviour, Engineering | Split the mixed passage when converting. |
