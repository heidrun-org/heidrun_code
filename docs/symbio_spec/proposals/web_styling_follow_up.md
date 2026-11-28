# Web styling questions after conversion

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Proposal for review
- Related framing: [Migration reference](../migration_reference/index.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

Remaining questions about exact values, renderer exceptions, and visual coverage.

## 1. Open review questions

- Which exact historical values should the specification maintain independently of the shared stylesheet? Review base palette values, File explorer selected and hovered row separation, and the Status bar and branch picker spacing against their cited decisions.
- Should the Pane move preview, Tab bar drop highlight, and Composition bar image drop layer continue to share the same appearance? Verify the colors and translucency in both appearances while retaining their distinct placement and pointer behavior.
- Which feature-specific control dimensions should be treated as explicit exceptions? Check the Composition bar spacing and button measurements and the Settings Information card padding in the running application.
- Which existing technical exceptions still apply to terminal decorations and pairing code generation? Verify the current source locations and confirm their scope before relying on the older names.
- Which exact visual colors need further evidence? Inspect the Markdown preview surface, recording and transcription colors, and the AI cost chart series. The current source test references cover classes, placement, or distinct colors for some of those cases.

## 2. Evidence

The [migration inventory](../migration_reference/web_styling_migration_inventory.md) links each question to its original passage and lists relevant tests. The [shared design decision](https://github.com/heidrun-org/heidrun_code/issues/749) covers shared rules. The [Styling index](../styling/index.md) links the converted material.
