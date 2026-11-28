# Dynamic topics conversion record

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1161](https://github.com/heidrun-org/heidrun_code/issues/1161)

## 0. Introduction

### 0.1. Scope

The [Past chats inventory](user_interface_inventory/past_chats.md) preserves the assigned Dynamic topics passages at the [pinned inventory revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7). This record covers extraction, clustering, the Dynamic topic bar, Settings, and the timeline. See the [Dynamic topics Glossary](../glossary/dynamic_topics.md) for the names and [Past chats](past_chats_conversion.md) for list ownership. Issue references identify the scope that each source cites.

## 1. Passage destinations

| Source file | Original lines | Destination | Evidence and disposition |
| --- | --- | --- | --- |
| `README.md` | 10, 12 | [Scope](../user_interface/dynamic_topics.md#01-scope), [Dynamic topics behaviour](../behaviour/dynamic_topics.md) | Superseded introductory navigation. [Issue 337](https://github.com/heidrun-org/heidrun/issues/337). |
| `clusters.md` | 9 | [Scope](../behaviour/dynamic_topics.md#01-scope), [Dynamic topics Glossary](../glossary/dynamic_topics.md) | Superseded introductory wording. |
| `clusters.md` | 11 | [Settings window](../user_interface/dynamic_topics.md#2-settings-window), [Settings and disabled state](../behaviour/dynamic_topics.md#2-settings-and-disabled-state), [Clustering](#23-clustering) | Switch, rebuild controls, help and status. The [settings tests](../../../packages/apps/web_frontend/src/components/settings/SettingsDynamicTopicsSection.test.ts) exercise defaults, help blocks, spinner and disabled states. |
| `clusters.md` | 12 | [Displayed topics and filtering](../behaviour/dynamic_topics.md#1-displayed-topics-and-filtering), [Clustered dynamic topics](../behaviour/dynamic_topics.md#4-clustered-dynamic-topics) | The [panel tests](../../../packages/apps/web_frontend/src/components/ChatsPanel.test.ts) cover raw and clustered labels and filtering. |
| `clusters.md` | 15 | [Clustered dynamic topics](../behaviour/dynamic_topics.md#4-clustered-dynamic-topics) | The panel tests cover both extraction methods. |
| `clusters.md` | 13 | [Clustered dynamic topics](../behaviour/dynamic_topics.md#4-clustered-dynamic-topics), [Clustering](#23-clustering), [Shared coding agent call](#24-shared-coding-agent-call) | The [clustering store tests](../../../packages/apps/web_frontend/src/stores/topic_clusters.test.ts) cover stored mappings, calls, failures and retries. [Issue 269](https://github.com/heidrun-org/heidrun_code/issues/269), [issue 270](https://github.com/heidrun-org/heidrun_code/issues/270). |
| `clusters.md` | 14 | [Settings window](../user_interface/dynamic_topics.md#2-settings-window), [Clustered dynamic topics](../behaviour/dynamic_topics.md#4-clustered-dynamic-topics), [Rebuilding with Dynamic topics off](#32-rebuilding-with-dynamic-topics-off) | The clustering store tests cover clearing the disk table and discarding older answers. The main switch edge case needs review. |
| `display.md` | 10 | [Scope](../user_interface/dynamic_topics.md#01-scope), [Dynamic topics Glossary](../glossary/dynamic_topics.md) | Superseded introductory wording. [Issue 422](https://github.com/heidrun-org/heidrun/issues/422). |
| `display.md` | 12 | [Chat rows and Dynamic topic bar](../user_interface/dynamic_topics.md#1-chat-rows-and-dynamic-topic-bar), [Displayed topics and filtering](../behaviour/dynamic_topics.md#1-displayed-topics-and-filtering), [Common topics while results arrive](#33-common-topics-while-results-arrive) | Scope, label placement, and common-topic rule. [Issue 270](https://github.com/heidrun-org/heidrun_code/issues/270). |
| `display.md` | 13 | [Chat rows and Dynamic topic bar](../user_interface/dynamic_topics.md#1-chat-rows-and-dynamic-topic-bar), [Displayed topics and filtering](../behaviour/dynamic_topics.md#1-displayed-topics-and-filtering), [Bar and settings implementation](#25-bar-and-settings-implementation) | The [bar unit tests](../../../packages/apps/web_frontend/src/lib/dynamic_topic_bar.test.ts) check ranking, counting and scroll calculations. [Issue 945](https://github.com/heidrun-org/heidrun_code/issues/945). |
| `display.md` | 14, 15, 16 | [Chat rows and Dynamic topic bar](../user_interface/dynamic_topics.md#1-chat-rows-and-dynamic-topic-bar), [Displayed topics and filtering](../behaviour/dynamic_topics.md#1-displayed-topics-and-filtering) | The panel tests exercise tooltips, selection, reset and clearing the filter. |
| `display.md` | 17 | [Settings and disabled state](../behaviour/dynamic_topics.md#2-settings-and-disabled-state), [Extraction and storage evidence](#2-extraction-and-storage-evidence) | The panel and store tests check switch effects and call boundaries. |
| `extraction_methods.md` | 9 | [Scope](../behaviour/dynamic_topics.md#01-scope), [Dynamic topics Glossary](../glossary/dynamic_topics.md) | Superseded introductory wording. |
| `extraction_methods.md` | 11, 12 | [Keyword](../behaviour/dynamic_topics.md#31-keyword), [Keyword extraction](#21-keyword-extraction) | Source inputs and ranking, local cache, title retrieval and retry. The GitHub read path was superseded by the shared stored-reference path. [Issue 617](https://github.com/heidrun-org/heidrun/issues/617). |
| `extraction_methods.md` | 13, 14 | [Language model](../behaviour/dynamic_topics.md#32-language-model), [Language model extraction](#22-language-model-extraction), [Shared coding agent call](#24-shared-coding-agent-call) | Inputs, batch sizes, validation, retry and separate cache. [Issue 269](https://github.com/heidrun-org/heidrun_code/issues/269). |
| `extraction_methods.md` | 15 | [Settings window](../user_interface/dynamic_topics.md#2-settings-window) | The settings tests check status visibility by extraction method. |
| `extraction_methods.md` | 16 | [Settings and disabled state](../behaviour/dynamic_topics.md#2-settings-and-disabled-state), [Keyword extraction](#21-keyword-extraction), [Language model extraction](#22-language-model-extraction) | Store tests cover the disabled state and stopping subsequent Language model batches. |
| `index.md` | 10, 12, 13, 14, 15, 16, 17 | [Dynamic topics controls](../user_interface/dynamic_topics.md), [Dynamic topics behaviour](../behaviour/dynamic_topics.md) | Superseded file navigation. |
| `settings_section.md` | 10 | [Scope](../user_interface/dynamic_topics.md#01-scope), [Dynamic topics Glossary](../glossary/dynamic_topics.md) | Superseded introductory wording. |
| `settings_section.md` | 12 | [Settings window](../user_interface/dynamic_topics.md#2-settings-window), [Settings and disabled state](../behaviour/dynamic_topics.md#2-settings-and-disabled-state), [Bar and settings implementation](#25-bar-and-settings-implementation) | The relative location before Mobile access remains current. The fixed seventh position was superseded by intervening Settings sections. [Issue 422](https://github.com/heidrun-org/heidrun/issues/422), [issue 556](https://github.com/heidrun-org/heidrun/issues/556). |
| `settings_section.md` | 13 | [Settings window](../user_interface/dynamic_topics.md#2-settings-window), [Extraction methods](../behaviour/dynamic_topics.md#3-extraction-methods), [Keyword privacy wording](#31-keyword-privacy-wording) | The help blocks are covered by settings tests. The privacy phrase needs review. [Issue 608](https://github.com/heidrun-org/heidrun/issues/608). |
| `settings_section.md` | 14 | [Settings window](../user_interface/dynamic_topics.md#2-settings-window), [Bar and settings implementation](#25-bar-and-settings-implementation) | Shared Information card interactions and bottom-center placement. [Issue 646](https://github.com/heidrun-org/heidrun/issues/646). |
| `topic_timeline.md` | 10 | [Scope](../user_interface/dynamic_topics.md#01-scope), [Dynamic topics Glossary](../glossary/dynamic_topics.md) | Superseded introductory wording. |
| `topic_timeline.md` | 12, 17 | [Topic timeline](../user_interface/dynamic_topics.md#3-topic-timeline) | Button, close actions and empty state are in the [dialog component](../../../packages/apps/web_frontend/src/components/TopicTimelineModal.vue). [Issue 264](https://github.com/heidrun-org/heidrun_code/issues/264). |
| `topic_timeline.md` | 13 | [Topic timeline controls](../user_interface/dynamic_topics.md#3-topic-timeline), [Topic timeline behaviour](../behaviour/dynamic_topics.md#5-topic-timeline) | The [timeline unit tests](../../../packages/apps/web_frontend/src/lib/topic_timeline.test.ts) cover dots, time scale and connectors. |
| `topic_timeline.md` | 14 | [Topic timeline behaviour](../behaviour/dynamic_topics.md#5-topic-timeline) | The timeline unit tests cover topic ordering. |
| `topic_timeline.md` | 15 | [Topic timeline behaviour](../behaviour/dynamic_topics.md#5-topic-timeline) | The timeline selection is local to the dialog. |
| `topic_timeline.md` | 16 | [Topic timeline controls](../user_interface/dynamic_topics.md#3-topic-timeline), [Topic timeline behaviour](../behaviour/dynamic_topics.md#5-topic-timeline), [Opening a Chat](../behaviour/past_chats.md#4-opening-a-chat) | Dot tooltip and the shared resume action. |

## 2. Extraction and storage evidence

### 2.1. Keyword extraction

The [word reader](../../../packages/apps/web_frontend/src/lib/dynamic_topic_words.ts) splits text into words, removes accents, converts to lower case and removes common plural endings. It drops web addresses, numbers, one- and two-character words, and stop words from English, French and routine requests to coding agents. The [scoring code](../../../packages/apps/web_frontend/src/lib/dynamic_topics.ts) weights title words by 3, reference title words by 2, and first-message or folder words by 1. It sums the weights per word. The score is `(1 + ln(weight)) × ln(number of Chats ÷ number of Chats containing the word)`. For one Chat, only weight determines the order. Zero scores are omitted. The top three words are kept, with alphabetical order breaking ties.

The [Keyword store](../../../packages/apps/web_frontend/src/stores/dynamic_topics.ts) caches weighted words, by Chat identifier and last message date, in web local storage under `heidrun.dynamicTopicsCache`. It keeps the 200 most recently active entries and uses the file modification time if the last message date is missing. A new or changed Chat gets a local entry before any reference title arrives. Unchanged complete entries are reused and ranked again against the loaded list. A failed title read can be retried at the next application start. Checks skip stale results for Chats that changed during a title read.

Title retrieval reads the three highest issue and three highest pull request numbers per Chat, up to four lookups concurrently. Repeated references share a lookup. The [reference store](../../../packages/apps/web_frontend/src/stores/chat_references.ts) uses stored details on GitHub after repository synchronization. GitLab uses the cached live reference reader. This supersedes the legacy description of a direct `gh` or `glab` read for every title. See [reference synchronization and caching](chat_cards_conversion.md#22-reference-storage-and-synchronization). [Issue 617](https://github.com/heidrun-org/heidrun/issues/617).

### 2.2. Language model extraction

The [prompt builder](../../../packages/apps/web_frontend/src/lib/language_model_topics.ts) sends the title and up to three developer messages of each numbered Chat, with the existing topics ordered by use and capped at 100. The prompt requests one to three English topics of one or two words in lower case for each numbered Chat and asks for reuse of suitable existing names. The expected structured response is an array of records with `conversation` and `topics` fields. The parser requires each requested number exactly once and validates the topic count and word count after normalization and deduplication. Lower case is produced by normalization. English is a prompt instruction and the parser checks the shape of the answer.

The [Language model store](../../../packages/apps/web_frontend/src/stores/language_model_topics.ts) keeps separate web local storage under `heidrun.languageModelTopicsCache` with each Chat identifier, last message date, and topics. It keeps the 200 most recently active entries. After a failure, the same Chat and last-message date are skipped until the next application start or until **Language model** is chosen again. A changed last-message date can make a Chat eligible, subject to the 30-minute rule for existing topics. The store checks enablement before each batch. If the switch changes during a call, the call already sent can finish and subsequent batches stop.

### 2.3. Clustering

The [desktop settings storage](../../../packages/apps/desktop_tauri/src/topic_clusters.rs) keeps the shared Translation table in `topic_clusters.json` in the Heidrun Code data folder. The table uses version 2 and discards version 1, which allowed broader categories. The web store reads the table once and uses an empty table if the read fails. Both coding agents and both extraction methods share the table. The setting keys are `dynamicTopics`, `dynamicTopicExtraction`, and `clusteredDynamicTopics`. See the [settings store](../../../packages/apps/web_frontend/src/stores/settings.ts).

The [clustering prompt and parser](../../../packages/apps/web_frontend/src/lib/topic_clusters.ts) ask for near-synonyms and discourage broad category names. The structured answer uses `topic` and `cluster` fields. It must contain each newly requested raw label exactly once and a cluster name of one or two words. The filter uses an existing cluster name or a raw label in the answer as the proposed name. It falls back to the raw label itself when the name is invented or the proposed cluster already contains five labels, including those already stored. The [clustering store](../../../packages/apps/web_frontend/src/stores/topic_clusters.ts) saves only valid results, keeps existing mappings, and retries a failed set at restart, on rebuild, or after clustering is switched off and on. A different set can be tried in the same run. Disk write failures can leave a newer table in memory until the next start.

### 2.4. Shared coding agent call

Both Language model extraction and clustering use the desktop `coding_agent_ask` command and `ask_light` in the [coding agent command package](../../../packages/auxiliary/coding_agent_cli/src/ask.rs). The command tries `codex` first through the login shell, then `claude`, and reports that no coding agent is available when neither is found. The light call uses low effort and no saved Chat. Claude Code uses Haiku with tools disabled. Codex uses its default model in an ephemeral session with low reasoning effort. The desktop command sets a three-minute timeout. [Issue 269](https://github.com/heidrun-org/heidrun_code/issues/269).

### 2.5. Bar and settings implementation

The [bar component](../../../packages/apps/web_frontend/src/components/DynamicTopicBar.vue) and [scroll calculations](../../../packages/apps/web_frontend/src/lib/dynamic_topic_bar.ts) calculate which end arrows to show on scrolling and resize. The arrow band uses the sidebar background fading to transparent, a round bordered button, and a thick chevron in the text color. The control surfaces and labels reuse [sidebar appearance](../styling/sidebars_status_and_settings.md#1-sidebars).

The [Settings window](../../../packages/apps/web_frontend/src/components/SettingsModal.vue) and [Dynamic topics settings](../../../packages/apps/web_frontend/src/components/settings/SettingsDynamicTopicsSection.vue) establish the current position and radio and switch controls. The extraction choice has no more-menu entry. The shared [Information card component](../../../packages/apps/web_frontend/src/components/InformationCard.vue) supports `start` as the default left-side placement and `bottom` for left-aligned placement below the trigger. The Settings help uses `bottom-center` to center the card and arrow below the question mark within the window.

## 3. Review

### 3.1. Keyword privacy wording

The [original Settings passage](user_interface_inventory/past_chats.md#10-past-chats-sidebar-section-the-section-dynamic-topics-of-the-settings-window) and the [English help text](../../../packages/apps/web_frontend/src/i18n/locales/en/settingsDynamicTopics.json) say “Nothing leaves this computer.” The [original extraction passage](user_interface_inventory/past_chats.md#8-past-chats-sidebar-section-the-methods-of-the-dynamic-topic-extraction) and current reference lookup establish that Keyword can use the code hosting service to obtain missing reference details. The current GitHub path can synchronize a repository. The GitLab path can query the service for an item number. The title lookup does not send the Chat title, messages, or file paths as prompt content.

The proposed answer is to describe local scoring and the separate hosting requests for reference titles, with Chat text excluded from those requests. Confirm whether the intended guarantee goes further and requires fully offline Keyword extraction.

### 3.2. Rebuilding with Dynamic topics off

The [original display passage](user_interface_inventory/past_chats.md#7-past-chats-sidebar-section-dynamic-topics-on-the-rows-and-the-dynamic-topic-bar) says that disabling Dynamic topics preserves caches and stops computation and calls. The [original clustering passage](user_interface_inventory/past_chats.md#6-past-chats-sidebar-section-clustered-dynamic-topics) says the rebuild clears the table and runs one call. The [Settings component](../../../packages/apps/web_frontend/src/components/settings/SettingsDynamicTopicsSection.vue) leaves the rebuild button enabled if clustering is enabled and idle, even with the main switch off. The [clustering store](../../../packages/apps/web_frontend/src/stores/topic_clusters.ts) clears the table before checking the switch for the next call. This can clear persisted mappings without rebuilding them at that time.

The proposed answer is to disable the rebuild action while Dynamic topics are off, keeping the saved table and the other preferences available. Confirm whether a clear-only action while topics are off is intended.

### 3.3. Common topics while results arrive

The [original display passage](user_interface_inventory/past_chats.md#7-past-chats-sidebar-section-dynamic-topics-on-the-rows-and-the-dynamic-topic-bar) counts all Chats the list shows. The [bar helper](../../../packages/apps/web_frontend/src/lib/dynamic_topic_bar.ts) counts entries in the topic map. The [Language model store](../../../packages/apps/web_frontend/src/stores/language_model_topics.ts) omits Chats that are still waiting for their first topics from that map. As batches arrive, the same shared topic may appear or disappear under a different denominator even though the loaded Chats have stayed the same.

The proposed answer is to use the full loaded Chat count, as the source describes. Clarify whether common-topic filtering should instead wait until the topic entries are complete.

## 4. Verification

The old overview and index entries are superseded by the destination pages. No assigned row asserts historical test coverage. Focused tests exercise word scoring, the two extraction caches and request payloads, clustering and rebuilding, bar calculations, timeline layout, and Settings controls. The prompt tests exercise the data passed to the agent. Two [coding agent command tests](../../../packages/auxiliary/coding_agent_cli/src/ask.rs) exercise light-call parameters through fake commands. They do not verify live coding agent responses, live hosting access, or exact desktop appearance.
