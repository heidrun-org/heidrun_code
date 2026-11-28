# Dynamic topics behaviour

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1161](https://github.com/heidrun-org/heidrun_code/issues/1161)

## 0. Introduction

### 0.1. Scope

[Dynamic topic extraction](../glossary/dynamic_topics.md#16-dynamic-topic-extraction) uses the Chats in the [loaded list](past_chats.md#3-list-limits) before a topic filter is applied. This page describes the inputs, tasks that can call a coding agent, and how topics affect the list. See the [controls](../user_interface/dynamic_topics.md) and [technical evidence](../migration_reference/dynamic_topics_conversion.md#2-extraction-and-storage-evidence).

## 1. Displayed topics and filtering

With clustering enabled, the row and the Dynamic topic bar use [Clustered dynamic topics](../glossary/dynamic_topics.md#13-clustered-dynamic-topic). Otherwise they show [Raw dynamic topics](../glossary/dynamic_topics.md#12-raw-dynamic-topic). Chat rows using **Language model** appear without topic labels until topics are available.

From six Chats with entries in the topic list, a topic shared by more than half is hidden on the rows and the bar. The bar orders topics by the number of Chats that have them, then by how high the Chats rank them, then alphabetically. Counts use the list before topic filtering and stay the same while a topic is selected. See [common-topic filtering while results arrive](../migration_reference/dynamic_topics_conversion.md#33-common-topics-while-results-arrive). [Issue 270](https://github.com/heidrun-org/heidrun_code/issues/270).

Selecting a topic in the bar or on a Chat row filters the list to Chats with that topic. **All**, or a second click on a selected row label, restores the list. The filter is temporary. Selecting a different Workspace folder or a different set of coding agents clears the filter, as does the disappearance of the selected topic from the available topics.

## 2. Settings and disabled state

**Enable dynamic topics** is on by default. When off, Heidrun Code clears the filter, hides the topic labels and bar, and starts no topic extraction or clustering requests. The extraction methods keep their caches. Turning the feature back on reuses cached information and starts the normal extraction run.

**Keyword** is the default extraction method. **Enable clustered dynamic topics** defaults to off. Turning off the main switch preserves the method and clustering choices and leaves their controls editable. The rebuild action is governed by its own availability and the [review note on rebuilding with topics off](../migration_reference/dynamic_topics_conversion.md#32-rebuilding-with-dynamic-topics-off).

## 3. Extraction methods

### 3.1. Keyword

The [Dynamic topic source information](../glossary/dynamic_topics.md#15-dynamic-topic-source-information) includes the Chat title, the developer's first messages, folders of files written below the repository root, and titles of referenced items when available. Heidrun Code scores the words locally and favors words that distinguish a Chat from others in the loaded list. It can retrieve titles for the three highest issue numbers and three highest pull request or merge request numbers. Keyword extraction runs locally, with separate requests to obtain reference titles when needed. These requests use repository and item identifiers. See [title retrieval and scoring](../migration_reference/dynamic_topics_conversion.md#21-keyword-extraction).

### 3.2. Language model

Heidrun Code sends the Chat title and the developer's first messages to the installed coding agent for selected Chats. The request excludes agent messages, folders, file paths, and issue and pull request data. Existing topic labels help the agent reuse a topic when it fits. Each Chat is requested to have one to three topics of one or two English words in lower case.

A Chat with missing topics, or with a last message at least 30 minutes newer than its cached topics, can be sent. Calls run one at a time with up to 20 Chats per call. The previous topics stay visible until new topics arrive and remain visible after a failure. An invalid or failed call saves no replacement. See [request validation and retry](../migration_reference/dynamic_topics_conversion.md#22-language-model-extraction). [Issue 269](https://github.com/heidrun-org/heidrun_code/issues/269).

## 4. Clustered dynamic topics

Clustering works with either extraction method. Heidrun Code uses the [Translation table](../glossary/dynamic_topics.md#14-translation-table) to show one shared topic for close meanings. Each Chat shows a cluster name only once. A raw topic without a known mapping is shown as its own cluster. Turning off clustering shows the raw topics and stops clustering requests.

When both switches are enabled, Heidrun Code asks the coding agent about previously unmapped raw topics in the loaded Chats. The prompt contains the new raw labels and existing cluster names. Heidrun Code sends no Chat text for this action. Each run uses one call if new labels are available. Existing mappings stay in place until a rebuild. **Rebuild the clusters** clears the saved table and, when Dynamic topics are enabled, asks for clusters of the current raw topics in one call. An answer from a call started before the rebuild is discarded. See [validation and storage](../migration_reference/dynamic_topics_conversion.md#23-clustering).

## 5. Topic timeline

The timeline uses the same displayed topics as the Chat rows, including clustering and common-topic suppression. It uses the loaded Chats before filtering by a topic. Each dot is placed at the time of the last message, or at the Chat file modification time when no message date is available.

The first row is the topic with the most Chats. Each next row is the topic that shares the most Chats with the preceding row, then with all rows already placed. Further ties use the topic's Chat count and alphabetical order. The order keeps related topics near each other.

Selecting a row highlights that topic and dims the dots and lines of other Chats. Selecting it again restores the normal appearance. This selection is independent of the Dynamic topic bar. Clicking a dot or pressing Enter on it closes the timeline and uses [Open in Heidrun Code](past_chats.md#4-opening-a-chat).
