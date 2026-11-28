# Engineering rules conversion record

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1170](https://github.com/heidrun-org/heidrun_code/issues/1170)

## 0. Introduction

The [pinned source revision](https://github.com/heidrun-org/heidrun_code/commit/de25f83b2e67e278ac3ac116216bd64f6a71edd7) retains the original rules and historical references. [The Rules of the Repo](../../../.agents/rules_of_the_repo/rules_list.md#repository-engineering-rules) leads to the maintained engineering rules.

## 1. Destinations

| Source file | Maintained destination |
| --- | --- |
| `application_log.md` | [Application log](../../architecture/application_log.md). |
| `data_layer_access.md` | [Data layer access](../../architecture/data_layer_access.md), including the command table, exceptions, and named integration tests. |
| `data_layer_access_audit.md` | [Data layer bypass audit](../../architecture/data_layer_access_audit.md), with the original dates and evidence. |
| `github_and_gitlab_support.md` | [GitHub and GitLab support](../../architecture/github_and_gitlab_support.md), including the matching commands. |
| `test_levels.md` | [Test levels](../../architecture/test_levels.md), including test placement, root commands, and release requirements. |

The original overview and index route readers to rule files. The [User Interface inventory scope](user_interface_inventory/scope.md) records the older User Interface navigation. Use the [Symbiospec index](../index.md) for product rules and [The Rules of the Repo](../../../.agents/rules_of_the_repo/rules_list.md) for engineering rules.

## 2. Enforcement

The [documented data layer integration tests check](../../../packages/dev_tools/data_layer_boundary_checker/tests/documented_tests.test.ts) reads the rule from its maintained location and checks that the named tests exist. The rule's headings and table retain their original structure so the same checks apply.
