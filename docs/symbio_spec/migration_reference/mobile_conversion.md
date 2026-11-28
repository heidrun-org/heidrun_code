# Heidrun Code Mobile conversion record

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Symbiospec migration reference](README.md)
- Related issue: [issue 1169](https://github.com/heidrun-org/heidrun_code/issues/1169)

## 0. Introduction

The [Heidrun Code Mobile inventory](user_interface_inventory/mobile.md) maps 33 passages. The [notification request](https://github.com/heidrun-org/heidrun_code/issues/581) and [Mobile access architecture](../../mobile_access/mobile_access.md) provide product and platform evidence.

## 1. Passage destinations

| Source file | Lines | Destination |
| --- | --- | --- |
| `README.md` | 10, 12 | [Heidrun Code Mobile screens](../user_interface/heidrun_code_mobile.md), with details divided by screen. |
| `index.md` | 10, 12, 13 | [User Interface index](../user_interface/index.md) routes to the current screens. |
| `screens.md` | 10 | [Heidrun Code Mobile screens](../user_interface/heidrun_code_mobile.md) and [the mobile website package](../../../packages/auxiliary/mobile_website/CONTEXT.md). |
| `screens.md` | 14, 15, 16, 19, 23 | [Shared navigation and Welcome](../user_interface/heidrun_code_mobile.md#1-shared-navigation-and-welcome). |
| `screens.md` | 17, 18 | [Navigation and refresh](../behaviour/heidrun_code_mobile.md#1-navigation-and-refresh). |
| `screens.md` | 27, 33, 37 | [Dashboard, Needs you, and Panes](../user_interface/heidrun_code_mobile.md#2-dashboard-needs-you-and-panes). |
| `screens.md` | 29 | Dashboard settings in [User Interface](../user_interface/heidrun_code_mobile.md#2-dashboard-needs-you-and-panes), [notification behaviour](../behaviour/heidrun_code_mobile.md#5-notifications), and [browser support](../platform_support/heidrun_code_mobile.md#1-notifications-and-speech-recognition). |
| `screens.md` | 41, 42, 43, 44, 49, 51, 52, 57 | [Screen of one Pane](../user_interface/heidrun_code_mobile.md#3-screen-of-one-pane) includes the Macro button and plain terminal controls. |
| `screens.md` | 45, 58, 59 | [Coding agent prompts and Macros](../behaviour/heidrun_code_mobile.md#2-coding-agent-prompts-and-macros) and [browser support](../platform_support/heidrun_code_mobile.md#1-notifications-and-speech-recognition). |
| `screens.md` | 50, 53 | [Plain terminal typing](../behaviour/heidrun_code_mobile.md#3-plain-terminal-typing), with the technical flow in [Mobile access architecture](../../mobile_access/mobile_access.md). |
| `screens.md` | 63, 64, 68 | [Launchers and guard confirmation](../user_interface/heidrun_code_mobile.md#4-launchers-and-guard-confirmation) and [guard checks](../behaviour/heidrun_code_mobile.md#4-launchers-and-guard-checks). |

## 2. Verification

The [Welcome screen test](../../../packages/auxiliary/mobile_website/tests/welcome_screen.test.ts), [Dashboard test](../../../packages/auxiliary/mobile_website/tests/dashboard_screen.test.ts), [Panes test](../../../packages/auxiliary/mobile_website/tests/panes_screen.test.ts), [plain terminal test](../../../packages/auxiliary/mobile_website/tests/terminal_pane.test.ts), [Macro sheet test](../../../packages/auxiliary/mobile_website/tests/macro_sheet.test.ts), [Launchers test](../../../packages/auxiliary/mobile_website/tests/launchers_screen.test.ts), and [guard confirmation test](../../../packages/auxiliary/mobile_website/tests/confirm_sheet.test.ts) provide automated evidence. Notifications and speech recognition through a real phone are tracked in [Mobile access](../../mobile_access/mobile_access.md#what-is-not-done).
