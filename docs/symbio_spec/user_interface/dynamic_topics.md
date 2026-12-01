# Dynamic topics controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1161](https://github.com/heidrun-org/heidrun_code/issues/1161)

## 0. Introduction

### 0.1. Scope

The [Dynamic topics](../glossary/dynamic_topics.md#11-dynamic-topic) controls are in the [Past chats sidebar section](past_chats.md) and the Settings window. See [extraction and filtering](../behaviour/dynamic_topics.md) and the [conversion record](../migration_reference/dynamic_topics_conversion.md).

## 1. Chat rows and Dynamic topic bar

A Chat with topics has one line of up to three rounded topic labels between its title and summary. The [Dynamic topic bar](../glossary/dynamic_topics.md#17-dynamic-topic-bar) sits below the header controls and above the separator. The bar shows **All** followed by the topics in strength order. When no Chat has a displayable topic, the bar is hidden.

The topic labels on the rows and the topic buttons in the bar select the same filter. The bar indicates the selected topic and scrolls the selected button into view when needed. The selected topic is also marked on the Chat rows. The tooltip on a topic button or label gives the number of Chats with that topic. A selected row label says **Show all the chats**. The button text stays unchanged when its tooltip shows a count. See [sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars) and [filter behaviour](../behaviour/dynamic_topics.md#1-displayed-topics-and-filtering).

The bar scrolls horizontally with a trackpad and has no visible scrollbar. An arrow appears at either end where controls are hidden, and each click reveals up to three more topics in that direction. A partially covered button counts as hidden. The round chevron buttons sit in 44-pixel bands that fade into the sidebar background. The bands allow trackpad scrolling on the bar. [Issue 945](https://github.com/heidrun-org/heidrun_code/issues/945).

## 2. Settings window

The **Dynamic topics** section, with a tags icon, appears between **Sidebars** and **Mobile access**. The **Enable dynamic topics** switch comes first, followed by the **Extraction method** radio group with **Keyword** and **Language model**. The **Language model** tooltip identifies the installed coding agent as the tool that finds topics. The **Clustered dynamic topics** part follows.

A circled question mark next to the switch label, extraction title, clustering switch label, or rebuild button opens an [Information card](../glossary/information_cards_and_text_detection.md#11-information-card) centered below the question mark and kept inside the window. The card opens on click and closes on a second click, Escape, an outside click, or loss of keyboard focus. The **Enable dynamic topics** card explains the feature and both switch states. The **Extraction method** card explains the two methods and their inputs. The guidance about network use is tracked in the [Keyword help review](../migration_reference/dynamic_topics_conversion.md#31-keyword-privacy-wording). These controls use Information cards in place of help paragraphs.

The **Clustered dynamic topics** part has the **Enable clustered dynamic topics** switch and **Rebuild the clusters** button. The switch's Information card explains the grouping, what Heidrun Code sends, and what happens when the switch is off. The button's Information card describes the rebuild, how it runs, and what is sent. The button is disabled when clustering is off or a clustering call is running, and shows a spinner while a call runs.

Muted status text under the method group explains a missing coding agent, call failure, or invalid answer from the last **Language model** call, while that method is selected. The clustering status appears separately beneath the rebuild button while clustering is enabled. See [the effect of turning topics off](../behaviour/dynamic_topics.md#2-settings-and-disabled-state).

## 3. Topic timeline

The chart icon button before the Chats sort dropdown menu has the tooltip **Show the topic timeline**. The button is visible when the Dynamic topic bar is visible. The dialog closes with Escape, its close button, or a click outside. [Issue 264](https://github.com/heidrun-org/heidrun_code/issues/264).

The timeline has one row per topic with its Chat count. Time runs from the oldest to the newest Chat with a topic, with the dates below the chart. Each Chat has a dot in each relevant row. A vertical line joins the dots for the same Chat. The dot tooltip shows the Chat title and its last message date. The timeline shows a text message in place of the chart when there are no topics. See [timeline ordering and selection](../behaviour/dynamic_topics.md#5-topic-timeline).
