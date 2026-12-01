# Text detection behaviour

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1147](https://github.com/heidrun-org/heidrun_code/issues/1147)

## 0. Introduction

### 0.1. Scope

These rules cover the effects of [Text detection](../glossary/information_cards_and_text_detection.md#12-text-detection) in the terminal. See the [Text detection controls](../user_interface/text_detection.md) for placement and interaction and the [migration record](../migration_reference/text_detection_conversion.md) for approval and verification evidence.

## 1. Independent switches and saved choices

The three switches are on by default. Heidrun Code saves each choice separately and restores the saved choices after restart. Changes apply to terminals that are already open.

- **Issues, pull requests, and merge requests** controls reference colors, the hover Information card, and opening a recognized item in the browser through Terminal reference detection.
- **Ordinary web links** controls opening ordinary `http://` and `https://` addresses in the default browser. When reference detection is enabled for a recognized address, the address uses the Terminal reference action. With reference detection disabled, a full address can still open as an ordinary web link if **Ordinary web links** is on.
- **Input image previews** controls whether an attachment label in the selected terminal shows the image from the coding agent chat. The preview requires a matching attachment. Turning the switch off closes an open preview and leaves the label as plain text.

When upgrading settings written before the switches were independent, the older master switch being off carries forward to reference detection and to ordinary web links when a separate web link choice has yet to be saved. An older choice to disable ordinary web links or both reference families carries forward to the corresponding switch. Input image previews have their own saved choice and default.

## 2. Terminal references

### 2.1. Accepted forms and repository selection

| Hosting service | Workspace shorthand | Full address paths |
| --- | --- | --- |
| GitHub | `#123` for an issue or pull request | `/org/app/issues/123` and `/org/app/pull/123` |
| GitLab | `#123` for an issue and `!123` for a merge request | `/group/app/-/issues/123`, `/group/app/-/work_items/123`, and `/group/app/-/merge_requests/123` |

Full addresses use the repository in the address. Heidrun Code recognizes the public GitHub and GitLab hosts and the configured host for a self-managed service. Shorthand uses the [Workspace](../glossary/workspaces_tabs_and_panes.md#11-workspace) repository from project reference settings when configured, or from the Git remote. Setting `references.enabled` to `false` in `.heidrun/config.json` disables Terminal reference detection for that project.

Heidrun Code applies the same reference rules to addresses printed as text and links supplied by the terminal. A number sign inside a web address does not start a separate shorthand reference. Attachment labels such as `[Image #1]` are reserved for Input image previews. Reference text remains available for reading, selecting, and copying.

### 2.2. Reference lookup and merge controls

Hover starts the lookup immediately. The Information card opens when the details arrive and at least 500 milliseconds have elapsed. If the lookup is still running after 800 milliseconds, the card opens with a loading message and updates when the details arrive.

A GitHub issue lookup can resolve a shared number to a pull request. Heidrun Code uses the resolved pull request address to load the details and available merge options. Shorthand and full addresses for the same item show the same Information card. The card offers merge controls when the request belongs to the Workspace repository and the merge lookup confirms the same request address.

## 3. Other terminal text and coding agent sessions

Local file paths, tracker identifiers, commit identifiers, command suggestions, numbered steps, and coding agent navigation have no Text detection actions. An ordinary web address can still open a file or a commit on a website when **Ordinary web links** is on.

Question notifications and the choice menus of blocked coding agents follow the coding agent session and its own settings. The Text detection switches do not control those features.
