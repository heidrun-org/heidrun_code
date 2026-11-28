# Text detection controls

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1147](https://github.com/heidrun-org/heidrun_code/issues/1147)

## 0. Introduction

### 0.1. Scope

This page covers the [Text detection](../glossary/information_cards_and_text_detection.md#12-text-detection) controls in Settings and the related interactions in a terminal. See [Text detection behaviour](../behaviour/text_detection.md) and the [migration record](../migration_reference/text_detection_conversion.md).

## 1. Settings window

**Text detection** appears after **Terminal** in the Settings window. The section has three independent switches, each with an [Information card](../glossary/information_cards_and_text_detection.md#11-information-card) explaining the setting and the effect of turning the setting on or off.

1. **Issues, pull requests, and merge requests**
2. **Ordinary web links**
3. **Input image previews**

## 2. Terminal references and web links

Heidrun Code adds reference colors as a visual treatment over the recognized [Terminal references](../glossary/terminal_text_detection.md#12-terminal-reference). Holding Command and clicking an enabled reference or ordinary web link opens the item in the browser.

Rest the pointer over an enabled Terminal reference to see its Information card. The card uses the same content as the [Code hosting sidebar section](../glossary/sidebars.md#27-code-hosting-sidebar-section). The card opens above the reference when space permits and below the reference otherwise. For a single-line reference, the arrow points toward the horizontal midpoint of the reference, with a gap between the arrow and the text. The anchor for references that span several terminal rows is [open for review](../migration_reference/text_detection_conversion.md#3-verification-and-review-notes).

When details take longer to load, the Information card opens with a loading message according to the [reference lookup timing](../behaviour/text_detection.md#22-reference-lookup-and-merge-controls). The [Merge bar](../glossary/code_hosting.md#17-merge-bar) appears when the request qualifies for the controls. Selecting **Merge** opens the existing [Merge window](../glossary/code_hosting.md#18-merge-window) for confirmation and repository-specific options.

## 3. Input image previews

[Input image previews](../glossary/terminal_text_detection.md#11-input-image-previews) appear when the pointer rests on an attachment label such as `[Image #1]` in the selected terminal. The label is plain text when **Input image previews** is off.
