# Web styling engineering rules

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Maintained engineering guide
- Related framing: [Architecture](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

## 0. Introduction

### 0.1. Scope

Bootstrap, shared colors, renderer exceptions, enforcement tests, and the visual review process.

## 1. Framework and shared stylesheet

Use the available Bootstrap components, utilities, and theme variables for new screens. Add a local style rule for a need Bootstrap cannot meet. The [Bootstrap selection and utility map](../../packages/apps/web_frontend/src/bootstrap_parts.scss) is the source for allowed utilities. Add one utility value when needed and update the corresponding expected test list. Avoid a utility name already used for another application purpose because utility declarations take precedence.

The [shared stylesheet](../../packages/apps/web_frontend/src/styles.css) owns the purpose colors and common control appearances. Its dark appearance is in the first root block, with light overrides in the light root block. Bootstrap foreground, background, border, focus, and contrast roles use the shared variables. Apply colors by purpose. Add and verify a missing shared role before using it. Screen-local styles can control layout while shared button and status rules govern common states.

New buttons use the shared secondary, primary, destructive, or icon appearance. Existing aliases, including the merge window’s primary-action alias, resolve to the same role. Keep buttons, groups, menus, focus, and disabled styling in the shared stylesheet. Use the [status dot architecture](status_dot.md) for status meanings and the existing shared status classes.

## 2. Implementation and exceptions

| Area | Engineering guidance |
| --- | --- |
| Themes | Keep centralized values in [theme_palette.ts](../../packages/apps/web_frontend/src/design/theme_palette.ts) and map them to purpose variables. Use component styles for placement and only documented visual exceptions. |
| Code and terminal content | Syntax and diff palettes may be independent of the application theme. Terminal palettes and terminal decorations receive resolved color strings. Keep the terminal background aligned with the Pane. |
| Generated and specialized content | Preserve scannable pairing code colors, caption contrast over illustrations, and distinct content palette roles. The terminal selection toolbar and recording controls use their documented specialized backgrounds or status colors. |
| Charts and external labels | Series and external label colors are data. Chart backgrounds may be transparent. Use readable names or legends and check contrast against the rendered background. |
| Scroll bars | Keep a global desktop scroll bar rule. Avoid component-level overrides and use the browser properties only where hiding a scroll bar is intended. Keep the root scroll bar gutter set to automatic sizing. |
| Local component layout | Preserve shared button and focus behavior when a control requires specific sizing or alignment. Keep renderer-specific status implementations consistent with shared state rules. |

The [source material](../symbio_spec/migration_reference/web_styling_sources.md) retains the individual exceptions, original tooling details, and historical decisions. The [Styling index](../symbio_spec/styling/index.md) documents the intended appearance.

## 3. Automated verification

Use [design rules](../../packages/apps/web_frontend/src/design/design_rules.test.ts) for contrast and rejection of competing palettes or status appearances. [Control styles](../../packages/apps/web_frontend/src/design/control_styles.test.ts) and [theme palette tests](../../packages/apps/web_frontend/src/design/theme_palette.test.ts) exercise common control states and named themes. [Bootstrap utilities](../../packages/apps/web_frontend/src/bootstrap_parts.test.ts) checks the allowed classes, cascade layer, and declaration priority. See the [migration inventory](../symbio_spec/migration_reference/web_styling_migration_inventory.md) for all cited component tests and their coverage limits.

## 4. Visible verification

Use the [design review page](../../packages/apps/web_frontend/design_review.html) with the development web server. Review both appearances and the affected windows. Check focus, hover, press, disabled and selected states, narrow layouts, icon placement, overlays, and label readability. Use pointer and keyboard navigation, and check reduced motion when changing animation. Review composited colors and exact dimensions visually when automated checks cover only classes, contrast calculations, or distinct colors.
