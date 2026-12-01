# Shared appearance

- Created: 28 November 2026
- Last updated: 29 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Styling](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

Shared colors, contrast, buttons, status displays, and selectable list rows.

The [migration inventory](../migration_reference/web_styling_migration_inventory.md) and [source material](../migration_reference/web_styling_sources.md) record the original passages, decisions, and test evidence.

## 1. Palette roles

Heidrun Code uses shared colors by purpose across the desktop window. The dark and light appearances use the same roles. The [stylesheet](../../../packages/apps/web_frontend/src/styles.css) defines their values, and [the named palettes](../../../packages/apps/web_frontend/src/design/theme_palette.ts) define the color themes. See the [shared design decision](https://github.com/heidrun-org/heidrun_code/issues/749) and [color theme decision](https://github.com/heidrun-org/heidrun_code/issues/788).

| Role | Appearance |
| --- | --- |
| Window and controls | The shell colors cover the Top bar, sidebar icon bars, and Status bar. The sidebar, Viewport frame, and Tab bar share a surface. Pane and terminal backgrounds match. Fields and raised content have their own surface roles. |
| Text and borders | Main text, supporting text, secondary text, and links use their shared roles. Separators and decorative details use lighter roles where appropriate. Faint colors are reserved for decoration. |
| Focus and selection | Controls have a visible boundary and keyboard focus. Selection has a visible cue such as text, border, or a checked state. Sidebars use the main text color for the selected icon. |
| Actions and feedback | The main action uses the selected theme’s action color. Destructive actions are red with readable text. Feedback colors are accompanied by text or an icon. |
| Code hosting | Open, merged, and closed references use the shared code hosting palette and readable text. |
| Layers and content | Windows and transient surfaces use shared overlays and shadows. Terminal image previews use an opaque dark background and readable captions. Code, diff, search, transparency, and illustrations have content-specific roles. |

The [engineering guide](../../architecture/web_styling.md#2-implementation-and-exceptions) records the stylesheet, content palettes, and renderer restrictions.

## 2. Contrast

Essential text has at least **4.5:1** contrast against its background. Essential control boundaries and keyboard focus have at least **3:1** contrast against adjacent surfaces. Selection text stays readable. Separators and decorative details may use lower contrast. Disabled controls have a real disabled state and are exempt from these contrast thresholds.

A menu’s icon-button hover uses the stronger shared line color so the highlight is visible on the raised menu surface. The hover background and raised surface have at least **1.15:1** contrast in every theme. The selected color-theme row uses readable action text against the main action background, with at least **4.5:1** contrast in each theme and appearance.

## 3. Buttons and controls

Ordinary actions use the secondary appearance. The main action and destructive actions use their respective shared variants. A visible label identifies what an action does, including when an icon precedes the label. An icon-only button has an accessible name and title. At rest, an icon-only button has a transparent background and no visible border. Its background appears on pointer hover or keyboard focus.

Standard buttons are 30 pixels high, with 12 pixels of horizontal padding, 7 pixel corner radius, and 6 pixel gap between icon and label. Small buttons are 24 pixels high with 8 pixels of horizontal padding. Large buttons are 40 pixels high with a 10 pixel corner radius. Related actions use a button group or a gap of 8 to 12 pixels. Feature-specific dimensions are listed with their controls.

| State | Appearance |
| --- | --- |
| Rest | Secondary buttons have a neutral border. Main and destructive actions use their shared colors. |
| Hover | An enabled control changes appearance through the shared hover role. |
| Keyboard focus | The shared focus outline is 2 pixels wide, offset by 2 pixels. Input-based button groups show the same outline. |
| Press | Secondary buttons use the selected background. Main and destructive actions use their pressed colors. |
| Selection | Use the shared selected background, readable text, and focus border. See [control and state rules](../behaviour/appearance_states.md#1-control-states). |
| Disabled | Use the default cursor and 45 percent opacity. A busy action may retain its opacity to show work is in progress. |

## 4. Status displays

The [status dot architecture](../../architecture/status_dot.md#the-statuses) owns the labels, priority, colors, and motion of coding agent statuses across desktop and mobile. An adjacent label or accessible name identifies the status. When the dot color cannot supply readable text, use the corresponding status text color. Connection indicators, code hosting states, and selection indicators keep their own appearances.

## 5. Scroll bars

Shared desktop scroll bars are 8 pixels wide and have a rounded, translucent thumb that is stronger on hover. The track is transparent. The outer window has no scroll bar or reserved strip at the right edge. See [desktop renderer constraints](../platform_support/appearance.md#2-desktop-renderer-constraints) and [engineering enforcement](../../architecture/web_styling.md#2-implementation-and-exceptions).

## 6. Selectable list rows

Use these shared states for selectable rows in Heidrun Code lists, including Tab Explorer and File explorer. Use the same color roles in light and dark themes. [Decision 000012](../decisions/2026/11/decision-000012-selectable-list-rows.md)

| State | Appearance |
| --- | --- |
| Hover | Fill the whole row, from the leading edge to the trailing controls, with Bootstrap’s `--bg-4` background. Nested controls keep the row background visible. |
| Selected | Use `--line-strong` for the row background and a one-pixel inset outline in `--done`. |
| Selected and hovered | Use the hover background across the whole row and keep the selection outline visible. |
| Keyboard focus | Apply the shared keyboard focus outline to the focused control. |
