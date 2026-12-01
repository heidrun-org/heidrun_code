# Retirement of the original Heidrun Code rules

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1171](https://github.com/heidrun-org/heidrun_code/issues/1171)

## 0. Introduction

The original documentation stays available at the [pinned revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7). The [Symbiospec index](../index.md) leads to the current product specification. [The Rules of the Repo](../../../.agents/rules_of_the_repo/rules_list.md) leads to the current product and engineering rules.

## 1. Source coverage

| Original source | Files | Maintained destination or disposition |
| --- | --- | --- |
| Glossary | 22 | [Glossary](../glossary/index.md), with the original definitions and related passages in the [Glossary inventory](glossary_migration_inventory.md). |
| User Interface | 96 | [User Interface](../user_interface/index.md), [Behaviour](../behaviour/index.md), shared Glossary and Styling, and the platform and technical pages indicated by each [conversion record](index.md). The 1,483 inventory passages consist of 1,448 in this batch, 5 from Workspace opening, 21 from Text detection, and 9 overview and index passages. The [scope and navigation inventory](user_interface_inventory/scope.md) preserves those 9 rows. The current Symbiospec overview and indexes supersede their navigation. |
| Web styling | 10 | [Styling](../styling/index.md) and the placements, behaviour, renderer scope, and engineering destinations in the [Web styling inventory](web_styling_migration_inventory.md). |
| Engineering rules, root overview, and root index | 7 | [Engineering rules conversion record](engineering_rules_conversion.md). The original overview and index are superseded by the Symbiospec index and The Rules of the Repo. |

Five multi-line terminal copy passages were added during the coverage check. The [Pane controls conversion record](pane_controls_conversion.md) traces them to Copy controls and the verified clipboard behaviour.

## 2. Active readers and checks

The [documentation generator](../../../packages/dev_tools/documentation_by_ai/README.md) selects the current User Interface specifications and supplies Behaviour, Glossary, Styling, Platform Support, and System Overview as supporting context. The website’s existing documentation source markers resolve to maintained pages. The original file-size and obsolete skill checks retire with the old format. The documentation metadata, skill configuration, and data layer boundary checks stay in place.

The [User Interface migration review](../proposals/user_interface_migration_review.md) contains unresolved product choices and recommendations. The history, source snapshots, and conversion records remain here so readers can trace approved wording and pending decisions back to the original evidence.

The independent `heidrun_data` repository has incoming links to the old paths in its packaged skill and data layer documentation. Maintainers can use the destinations in the [Statistics data conversion](statistics_data_conversion.md), [User activity conversion](activity_conversion.md), and [engineering rules conversion](engineering_rules_conversion.md) when updating those links. [Packaged skill reference](../../../submodules/heidrun_data/packages/apps/heidrun_data/skills/heidrun-data/references/token_usage_and_cost.md) · [Data layer guidance](../../../submodules/heidrun_data/packages/data_layers/data_layer_code_hosting/CONTEXT.md)

## 3. Verification

- All 1,448 passage mappings for this batch matched the inventory. The Workspace opening, Text detection, and navigation records account for the other 35 User Interface passages.
- Reviewed newly added links and headings, verified the website source markers, and ran both full and File view pane documentation generator previews. The full generator preview resolved 90 documents across the six specification areas.
- Passed 4,448 web interface tests, 439 desktop library tests, 233 Heidrun Code Mobile tests, 428 website tests, 32 repository rule tests, 80 data layer boundary tests, and 10 documentation generator tests. The desktop test configuration excludes release bundle resources. Four desktop tests remained ignored.
- The separate translation checker reported the existing unknown keys outside the migrated areas.
