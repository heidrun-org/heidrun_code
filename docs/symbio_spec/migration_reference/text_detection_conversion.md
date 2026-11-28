# Text detection conversion record

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1147](https://github.com/heidrun-org/heidrun_code/issues/1147)

## 0. Introduction

### 0.1. Scope

This record follows 21 passages in four files from the [pinned inventory revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7). The inventory links each line to the source. The previous review question about which wording to carry over is preserved in the [original review draft](https://github.com/heidrun-org/heidrun_code/blob/cac87106851644844065fb5f9dd0a2aa9363f009/docs/symbio_spec/proposals/user_interface_migration_review.md#1-questions-for-the-joint-review).

## 1. Passage destinations

| Source in the pinned inventory | Lines | Symbiospec destination |
| --- | --- | --- |
| [Text detection in the Settings window](user_interface_inventory/window_and_settings.md#9-user-interface-of-heidrun-code-the-text-detection-in-the-settings-window) | 10 | Section placement and the three switches in [Settings window](../user_interface/text_detection.md#1-settings-window). |
| Text detection in the Settings window | 12, 13, 14, 16 | Switch effects, defaults and saved choices in [Independent switches and saved choices](../behaviour/text_detection.md#1-independent-switches-and-saved-choices). |
| Text detection in the Settings window | 18 | Reference formats and project settings in [Accepted forms and repository selection](../behaviour/text_detection.md#21-accepted-forms-and-repository-selection). |
| [Detection in the text of the terminals](user_interface_inventory/window_and_settings.md#14-user-interface-of-heidrun-code-the-detection-in-the-text-of-the-terminals) | 10, 12 | Card placement and access in [Terminal references and web links](../user_interface/text_detection.md#2-terminal-references-and-web-links), with timing and merge eligibility in [Reference lookup and merge controls](../behaviour/text_detection.md#22-reference-lookup-and-merge-controls). |
| Detection in the text of the terminals | 14 | Reference colors in [Terminal references and web links](../user_interface/text_detection.md#2-terminal-references-and-web-links) and plain and terminal-encoded addresses in [Accepted forms and repository selection](../behaviour/text_detection.md#21-accepted-forms-and-repository-selection). |
| Detection in the text of the terminals | 16 | [Settings window](../user_interface/text_detection.md#1-settings-window) and [Other terminal text and coding agent sessions](../behaviour/text_detection.md#3-other-terminal-text-and-coding-agent-sessions). |
| [Other detections in the text of the terminals](user_interface_inventory/window_and_settings.md#15-user-interface-of-heidrun-code-the-other-detections-in-the-text-of-the-terminals) | 10 | Opening ordinary web addresses in [Independent switches and saved choices](../behaviour/text_detection.md#1-independent-switches-and-saved-choices). |
| Other detections in the text of the terminals | 12, 14 | Removed actions and agent session behaviour in [Other terminal text and coding agent sessions](../behaviour/text_detection.md#3-other-terminal-text-and-coding-agent-sessions). |
| Other detections in the text of the terminals | 16 | [Input image previews](../user_interface/text_detection.md#3-input-image-previews) and the switch effect in [Independent switches and saved choices](../behaviour/text_detection.md#1-independent-switches-and-saved-choices). |
| [References in the text of the terminals](user_interface_inventory/window_and_settings.md#16-user-interface-of-heidrun-code-the-references-in-the-text-of-the-terminals) | 10, 12, 14, 15, 17 | Accepted addresses, Workspace repository selection, and the project switch in [Accepted forms and repository selection](../behaviour/text_detection.md#21-accepted-forms-and-repository-selection). |
| References in the text of the terminals | 19 | Equivalence of shorthand and full addresses in [Reference lookup and merge controls](../behaviour/text_detection.md#22-reference-lookup-and-merge-controls). |
| References in the text of the terminals | 21 | Overlapping text in [Accepted forms and repository selection](../behaviour/text_detection.md#21-accepted-forms-and-repository-selection) and parsing tests below. |

## 2. Approval and test evidence

- [Decision 000006](../decisions/2026/11/decision-000006-text-detection.md) approves the Glossary scope. The [configurability request](https://github.com/heidrun-org/heidrun_code/issues/638) predates the [simplification request](https://github.com/heidrun-org/heidrun_code/issues/1083) and the [removal of the preview window](https://github.com/heidrun-org/heidrun_code/issues/1092). The pinned source records the resulting three-switch wording, including the [Input image previews switch change](https://github.com/heidrun-org/heidrun_code/commit/c9ce971eae81bc7161f917a3f5743f14f559a411).
- The [terminal text protection request](https://github.com/heidrun-org/heidrun_code/issues/793) supplies the reason to preserve readable and selectable terminal text. The [image attachment request](https://github.com/heidrun-org/heidrun_code/issues/924) describes image resolution for the selected Pane.
- The [Settings section test](../../../packages/apps/web_frontend/src/components/settings/SettingsTextDetectionSection.test.ts) checks the three independent switches. The [Settings Information card tests](../../../packages/apps/web_frontend/src/components/settings/settings_information_cards.test.ts) check option help. The [settings store tests](../../../packages/apps/web_frontend/src/stores/settings.test.ts) check the older master switch, disabled families, and an independently saved choice for ordinary web links.
- The [reference recognition tests](../../../packages/apps/web_frontend/src/lib/refs.test.ts) cover GitHub, GitLab, Workspace and full addresses, the project switch, and ignored text. The [reference details tests](../../../packages/apps/web_frontend/src/stores/forge_reference_details.test.ts) cover resolution of equivalent GitHub addresses and a full GitLab address.
- The [Input image preview tests](../../../packages/apps/web_frontend/src/stores/chat_image_hover.test.ts) check the hover delay, selected Pane, and attachment matching. The [coding agent session tests](../../../packages/apps/web_frontend/src/stores/session_text_detection.test.ts) check that questions and choices are still read with terminal reference detection disabled.

## 3. Verification and review notes

- The source specifies a card arrow at the horizontal midpoint of the reference. In [the terminal implementation](../../../packages/apps/web_frontend/src/components/TerminalView.vue), a reference that spans several rows uses the horizontal midpoint of the whole terminal. The single-line rule is transferred. The anchor for wrapped references still needs a decision in the [User Interface migration review](../proposals/user_interface_migration_review.md#1-questions-for-the-joint-review).
- The 500 and 800 millisecond card timing, merge eligibility checks, and ordinary web link fallback were checked by reading [the terminal implementation](../../../packages/apps/web_frontend/src/components/TerminalView.vue) and the [shared card](../../../packages/apps/web_frontend/src/components/CodeHostingReferenceCard.vue). Desktop visual verification of card placement remains open.
- The source names the saved setting fields `terminalTextDetection`, `terminalWebAddresses`, and `terminalInputImagePreviews`. The [settings store](../../../packages/apps/web_frontend/src/stores/settings.ts) maintains those fields. The [reference implementation](../../../packages/apps/web_frontend/src/lib/refs.ts) maintains the project settings and matching rules.
