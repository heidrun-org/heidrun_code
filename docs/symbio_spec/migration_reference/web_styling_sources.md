# Web styling source material

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Migration reference
- Related framing: [Migration reference](README.md)
- Related issue: [issue 1140](https://github.com/heidrun-org/heidrun_code/issues/1140)

The passages below preserve the source text from the [pinned source revision](https://github.com/heidrun-org/heidrun_code/commit/44d9a53fa1cfd490c99533b71cfd72e231d47d97). Original navigation links appear as source text. Use the [conversion inventory](web_styling_migration_inventory.md) for current locations. The [inventory as reviewed](https://github.com/heidrun-org/heidrun_code/blob/1979eabdd2eb1f2b5ceb54bbf8d83dae2b2a4490/docs/symbio_spec/proposals/web_styling_migration_inventory.md) preserves the review evidence.

## Source README

Web styling rules.

Historical references: [issue 796](https://github.com/heidrun-org/heidrun/issues/796), [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source README line 10

```text
This folder holds the rules for the appearance of the web page of the desktop window of Heidrun Code: the colors, the buttons and their states, the hover, the contrast, the icons, the spacing, the scroll bars, and the Bootstrap utility classes. Each rule is in this folder only.
```

### Source README line 12

```text
The folder `user_interface` holds where each part of the window goes, how big it is, what it contains, and what it does. A sentence that is only about appearance is in this folder, and the file of the part links here. A sentence there that says what a part contains can still name its look in a few words, for example "in muted color". Two kinds of rule stay outside this folder: the status item of the macOS menu bar, which is not a part of the web page, and Heidrun Code Mobile, which is a separate website.
```

### Source README line 14

```text
Read [index.md](index.md) before you change a color, a button, a hover, a space, or an icon. Start with [shared_design.md](shared_design.md). Each rule names the test that enforces it, or says that no automated test checks it.
```

## Source bootstrap-utility-classes

Bootstrap and utility classes.

Historical references: [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source bootstrap-utility-classes line 10

```text
This file gives the rules for the Bootstrap components, the Bootstrap utility classes, and the custom style rules of the web page.
```

### Source bootstrap-utility-classes line 12

```text
## Rules
```

### Source bootstrap-utility-classes line 14

```text
- A new screen uses Bootstrap components, Bootstrap utility classes, and theme variables, and no custom CSS. A local style rule is allowed only for a need that Bootstrap cannot meet.
```

### Source bootstrap-utility-classes line 15

```text
- The list of the allowed utility classes is the Sass map `$application-utilities` in `packages/apps/web_frontend/src/bootstrap_parts.scss`. This file does not copy the list, so the list exists in one place only.
```

### Source bootstrap-utility-classes line 16

```text
- The list stays short on purpose. Add one value at a time, when a screen needs it, and add the class to the expected list in `packages/apps/web_frontend/src/bootstrap_parts.test.ts` in the same change. A class name that the application already uses for another purpose must not appear in the list, because every utility class carries `!important` and wins over a rule of the application.
```

### Source bootstrap-utility-classes line 17

```text
- The colors of Bootstrap come from the theme variables of the application, defined in `packages/apps/web_frontend/src/styles.css`, as the [shared design rules](shared_design.md) say. A screen never sets a color of its own.
```

### Source bootstrap-utility-classes line 19

```text
## Tests
```

### Source bootstrap-utility-classes line 21

```text
- `packages/apps/web_frontend/src/bootstrap_parts.test.ts` checks that the generated utility classes are exactly the expected list, that they sit in the layer `utilities`, and that every utility class carries `!important`.
```

### Source bootstrap-utility-classes line 22

```text
- `packages/apps/web_frontend/src/design/design_rules.test.ts` rejects a local literal color in a Vue style block or in a local stylesheet.
```

## Source colors-and-scroll-bars

colors and scroll bars.

Historical references: [issue 320](https://github.com/heidrun-org/heidrun/issues/320), [issue 645](https://github.com/heidrun-org/heidrun/issues/645), [issue 641](https://github.com/heidrun-org/heidrun/issues/641), [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source colors-and-scroll-bars line 10

```text
This file is a part of the rules of the web styling of Heidrun Code. The words are defined in [glossary/index.md](../glossary/index.md).
```

### Source colors-and-scroll-bars line 12

```text
## Colors
```

### Source colors-and-scroll-bars line 14

```text
- The main colors of the window are the colors of VS Code, measured on a screenshot of VS Code in Dark Modern and in Light Modern ([issue #320](https://github.com/heidrun-org/heidrun/issues/320)). They are CSS variables in `packages/apps/web_frontend/src/styles.css`, one value for the dark theme and one value for the light theme.
```

### Source colors-and-scroll-bars line 15

```text
- `--shell` is the color of the top bar, of the sidebar icon bars, of the status bar, and of the window behind the sidebars and the viewport. It is #181818 in the dark theme and #f8f8f8 in the light theme.
```

### Source colors-and-scroll-bars line 16

```text
- `--side` is the color of the left sidebar, of the right sidebar, of the frame of the viewport, and of the tab bar. It has the same value as `--shell`, as in VS Code, so only the border line (`--line`) separates a sidebar icon bar from its sidebar.
```

### Source colors-and-scroll-bars line 17

```text
- `--bg` is the color of a pane, and the background of the terminal in a pane has the same value: #1f1f1f in the dark theme and #ffffff in the light theme. It is lighter than `--side`, as the editor of VS Code is lighter than its sidebar. The terminal themes are in `terminal_themes.ts`, and a test checks that their background is equal to `--bg`. Heidrun Code reports the background and the text color of the terminal theme in use to Codex when it starts Codex: the rule is in [panes.md](../user_interface/workspaces_tabs_and_panes/panes.md).
```

### Source colors-and-scroll-bars line 18

```text
- `--text` is #cccccc in the dark theme and #3b3b3b in the light theme. `--muted` is #a0a0a0 in the dark theme and #656565 in the light theme, adjusted for readable secondary text. `--line`, the color of the border lines, is #2b2b2b in the dark theme and #e5e5e5 in the light theme.
```

### Source colors-and-scroll-bars line 19

```text
- `--icon` is the color of the icons of the sidebar icon bars: #888888 in the dark theme and #5d5d5d in the light theme. The icon of the selected entry has the text color (`--text`).
```

### Source colors-and-scroll-bars line 20

```text
- `--pane-head-selected` is the background of the header of the selected pane: #1f3452 in the dark theme and #dbe7fb in the light theme. It is a light tint of the blue of the ring of the selected pane ([issue #345](https://github.com/heidrun-org/heidrun/issues/345)).
```

### Source colors-and-scroll-bars line 21

```text
- `--pane-head-line` is the line under the header of a pane: #2b2b2b in the dark theme and #e4e4df in the light theme. In both themes, its contrast ratio against `--bg` is at least 1.1, so the line shows in the dark theme as well as in the light theme ([issue #345](https://github.com/heidrun-org/heidrun/issues/345)).
```

### Source colors-and-scroll-bars line 22

```text
- The status indicators follow [the status dot architecture](../../architecture/status_dot.md): Blocked is a static red dot, Working is a purple spinning ring, Finished is a static green dot, and Idle is a static gray dot. The same shared status colors apply throughout the desktop window and mobile website, with darker shades in the light theme.
```

### Source colors-and-scroll-bars line 23

```text
- [Shared design rules](shared_design.md) define colors by purpose, button states, contrast requirements, documented exceptions, and automated enforcement.
```

### Source colors-and-scroll-bars line 25

```text
## Scroll bars
```

### Source colors-and-scroll-bars line 27

```text
- Every scroll bar of the application has the same look as the scroll bar of VS Code, in the dark theme and in the light theme: 8 pixels wide, no track, no background, and a rounded thumb. The thumb has the color `--scrollbar-thumb`, a gray at 40 percent (`rgba(121, 121, 121, 0.4)` in the dark theme, `rgba(100, 100, 100, 0.4)` in the light theme). It has the color `--scrollbar-thumb-hover`, `rgba(100, 100, 100, 0.7)`, while the pointer is over the thumb.
```

### Source colors-and-scroll-bars line 28

```text
- The look is one global rule in `packages/apps/web_frontend/src/styles.css`, made with the `::-webkit-scrollbar` pseudo-elements on every element. A component never writes a rule for its own scroll bar.
```

### Source colors-and-scroll-bars line 29

```text
- Nothing sets the CSS properties `scrollbar-width` or `scrollbar-color` to a value other than `none`: in Chrome, these two properties replace the pseudo-elements, so the scroll bar would lose the look. The value `none`, which hides a scroll bar, is allowed.
```

### Source colors-and-scroll-bars line 30

```text
- The window has no scroll bar of its own, so it has no free strip at its right edge: the root element has `scrollbar-gutter: auto`, set in `packages/apps/web_frontend/src/styles.css`. Bootstrap sets `scrollbar-gutter: stable` on the root element, which would keep a black strip of 8 pixels (the width of a scroll bar) at the right edge of the window. Nothing sets `scrollbar-gutter` to another value than `auto` ([issue #645](https://github.com/heidrun-org/heidrun/issues/645)).
```

## Source index

Web styling rules index.

Historical references: [issue 796](https://github.com/heidrun-org/heidrun/issues/796), [issue 799](https://github.com/heidrun-org/heidrun/issues/799), [issue 810](https://github.com/heidrun-org/heidrun/issues/810).

### Source index line 10

```text
This file lists the files of this folder and, for each rule, the test that enforces it; read it before a change to the colors, the buttons, the hover, the spacing, or the icons of the web page, and note that the paths of the tests start at `packages/apps/web_frontend/src`.
```

### Source index line 12

```text
- [README.md](README.md): the overview of this folder, for people.
```

### Source index line 13

```text
- [shared_design.md](shared_design.md): the shared palette, the buttons and their states, the contrast, the status displays, and the development checks. Tests: the local colors, the purpose variables, the Bootstrap theme, and the contrast in `design/design_rules.test.ts`; the shared look of every button and text field in `design/control_styles.test.ts`; the base rules of a button in `button_rules.test.ts`; the color themes and the hover of an icon button on a menu in `design/theme_palette.test.ts`; the status dots in `status_indicators.test.ts`. Read it before changing an application color, button appearance, or status display.
```

### Source index line 14

```text
- [shared_design_inventory.md](shared_design_inventory.md): the design inventory, the justified exceptions for specialized rendering, and the color themes of the Settings window. Tests: the exceptions in `design/design_rules.test.ts`; the color themes in `design/theme_palette.test.ts` and `components/SettingsModal.test.ts`; the selected row of a list group in `design/control_styles.test.ts`.
```

### Source index line 15

```text
- [colors_and_scroll_bars.md](colors_and_scroll_bars.md): the colors of the window and the scroll bars. Tests: the values of the colors, the background of the terminal, and the icons of the sidebar icon bars in `theme_colors.test.ts`; the backgrounds of the shell, the sidebars, the panes, and the pane headers in `pane_backgrounds.test.ts`; the scroll bars in `scrollbar_rules.test.ts`.
```

### Source index line 16

```text
- [panes_appearance.md](panes_appearance.md): the frames of the window, the borders and the corners of the panes, the move preview of a pane, the pane header, the composition bar, and the file view pane. Tests: `pane_joints.test.ts`, `components/PaneGrid.test.ts`, `components/PaneCard.test.ts`, `pane_backgrounds.test.ts`, `components/CompositionBar.test.ts`, and `components/PushToTalkButton.test.ts`, as each rule of the file says.
```

### Source index line 17

```text
- [sidebars_appearance.md](sidebars_appearance.md): the titles of the sidebar sections, the sidebar icon bar, and the Past chats, Code hosting, File explorer, and Needs you sidebar sections. Tests: `sidebar_padding.test.ts`, `components/ToHandlePanel.test.ts`, `bootstrap_parts.test.ts`, `components/ChatReferenceDetails.test.ts`, `components/FilesPanel.test.ts`, and `components/NeedsYouWorkspaces.test.ts`, as each rule of the file says.
```

### Source index line 18

```text
- [status_bar_appearance.md](status_bar_appearance.md): the status bar sections, the space after the workspace status bar section, and the Git branch section with its branch picker. Tests: `components/StatusBar.test.ts`, `components/QuotaSummary.test.ts`, `components/WorkspaceStatusSummary.test.ts`, and `status_bar_bootstrap.test.ts`, as each rule of the file says.
```

### Source index line 19

```text
- [statistics_and_settings_appearance.md](statistics_and_settings_appearance.md): the colors of the charts of the Statistics window, the size of the inputs of the tab "Work of one person", and the padding of the information card of an option of the Settings window. Tests: `lib/user_activity_workspaces.test.ts`, `components/UserActivityTab.test.ts`, and `components/PersonWorkTab.test.ts`, as each rule of the file says.
```

### Source index line 20

```text
- [bootstrap_utility_classes.md](bootstrap_utility_classes.md): the rule to use Bootstrap components, utility classes, and theme variables, and the place of the list of the allowed utility classes. Tests: the list of the utility classes in `bootstrap_parts.test.ts`; the local colors in `design/design_rules.test.ts`.
```

## Source panes-appearance

appearance of the viewport and the panes.

Historical references: [issue 326](https://github.com/heidrun-org/heidrun/issues/326), [issue 345](https://github.com/heidrun-org/heidrun/issues/345), [issue 662](https://github.com/heidrun-org/heidrun/issues/662), [issue 749](https://github.com/heidrun-org/heidrun/issues/749), [issue 784](https://github.com/heidrun-org/heidrun/issues/784), [issue 786](https://github.com/heidrun-org/heidrun/issues/786), [issue 799](https://github.com/heidrun-org/heidrun/issues/799), [issue 810](https://github.com/heidrun-org/heidrun/issues/810), [issue 928](https://github.com/heidrun-org/heidrun_code/issues/928).

### Source panes-appearance line 10

```text
This file gives the rules about how the frames of the window, the panes, the pane header, the composition bar, and the file view pane look. What each part contains and does is in the folder `user_interface`. Each rule names its test, and the paths of the tests start at `packages/apps/web_frontend/src`.
```

### Source panes-appearance line 12

```text
## Frames of the window
```

### Source panes-appearance line 14

```text
- The left sidebar, the viewport, and the right sidebar are three frames with the same border and the same rounded corners. Their backgrounds, and the lighter background of the panes, are in [colors_and_scroll_bars.md](colors_and_scroll_bars.md). No automated test compares the borders and the corners of the three frames.
```

### Source panes-appearance line 16

```text
## Panes
```

### Source panes-appearance line 18

```text
- The frame of the viewport has no padding, so a pane at the edge of the viewport touches the border of the viewport: the border of the viewport is the only line there, with no gap and no second border. A pane has no rounded corner. A pane that touches a corner of the viewport follows the rounded corner of the viewport, because the frame of the viewport clips it. The top corners of the viewport belong to the tab bar, so no pane touches them ([issue #326](https://github.com/heidrun-org/heidrun/issues/326)). Test: `pane_joints.test.ts`.
```

### Source panes-appearance line 19

```text
- Two panes that touch have one thin line between them and no gap, as in VS Code. This holds for two panes side by side, for two panes one above the other, for three panes that meet, and for the pinned panes in the column of pinned panes. The line is the 1 pixel border of the panes: a pane that has a neighbour on its left or above it starts 1 pixel early, so the borders of two panes make one line, and every pane ends exactly at the edge of its share. The place to grab the line shows a color while the pointer is over it. The line is never a gap, and no corner of a pane is rounded where lines meet. Tests: `pane_joints.test.ts` and `components/PaneGrid.test.ts`.
```

### Source panes-appearance line 20

```text
- The border of the panes goes 1 pixel past the frame of the viewport on its left, on its right, and at its bottom, so the frame clips it. At the top, the border of the panes is the line under the tab bar. The ring of the selected pane and the ring of a blocked pane have the color of the state. At the top, the ring is the top border of the pane, so that it joins the selected tab. On the left, on the right, and at the bottom, the ring is drawn just inside the border of the pane, so that it also shows at the edge of the viewport, where the frame hides the border ([issue #326](https://github.com/heidrun-org/heidrun/issues/326)). Test: `pane_joints.test.ts`.
```

### Source panes-appearance line 22

```text
- The move preview, the half of the destination pane where a dragged pane goes, has the look of the layer of a drop of images: a solid border of 3 pixels in the color `--accent` and a background of the same color at 12 percent strength, over the panes. It lets the pointer through. The rules of the move are in [pane_move.md](../user_interface/workspaces_tabs_and_panes/pane_move.md) ([issue 810](https://github.com/heidrun-org/heidrun/issues/810)). Test: `components/PaneGrid.test.ts` checks the place and the pointer events of the preview; no automated test checks its colors.
```

### Source panes-appearance line 23

```text
- The plus button at the end of the tab bar takes the same look while a dragged pane is over it: a solid border of 3 pixels in the color `--accent` and a background of the same color at 12 percent strength. The border stays inside the fixed height of the button, so the tab bar does not move. The Bootstrap button variables `--btn-border-width`, `--btn-border-color`, and `--btn-bg` (with their hover variables) draw it, with the class `pane-drop-target`. The rules of the drop are in [pane_move.md](../user_interface/workspaces_tabs_and_panes/pane_move.md) ([issue 825](https://github.com/heidrun-org/heidrun/issues/825)). Test: `components/TabBar.test.ts` checks the class and the variables; no automated test checks the colors.
```

### Source panes-appearance line 25

```text
## Pane header
```

### Source panes-appearance line 27

```text
- When the viewport shows several panes, the selected pane has a tinted header (the color `--pane-head-selected` of [colors_and_scroll_bars.md](colors_and_scroll_bars.md)), while other panes use muted names and folders (`--muted`), using the readable secondary text color of the shared design rules. A viewport with one pane has no selection highlight. The state ring is unchanged. A blocked pane keeps its red header and text. This works in both themes and in the grid and the column of pinned panes ([issue #345](https://github.com/heidrun-org/heidrun/issues/345)). Tests: `components/PaneCard.test.ts` and `pane_backgrounds.test.ts`.
```

### Source panes-appearance line 28

```text
- The gap between the usage wheel and the first button of the pane header is 2 pixels, the same as the gap between two buttons. The group of the usage wheel and the buttons has no extra margin on its left side ([issue 786](https://github.com/heidrun-org/heidrun/issues/786)). Test: `components/PaneCard.test.ts`.
```

### Source panes-appearance line 30

```text
## Composition bar
```

### Source panes-appearance line 32

```text
- The layer of a drop of images covers the whole composition bar under the pointer: a solid border of 3 pixels in the color `--accent` (orange) and a background of the same color at 12 percent strength, with no text, so that the composition bar stays visible under it. No automated test checks the colors of the layer.
```

### Source panes-appearance line 33

```text
- The composition bar has air: 14 pixels of space above and below, 16 pixels at each side, 16 pixels between two lines, and 4 pixels between two controls of the last line. The last line is the exception at the sides: it starts and ends 8 pixels from the edge of the bar, half of the 16 pixels, so that the icon of the plus button lines up with the left edge of the pictures. The controls of the last line are 46 pixels high, and the text of the text input is 20% bigger than the other text of the window. The buttons of this line, the push-to-talk button included, are icon buttons (`btn icon`), 46 pixels high, with a width that leaves 6.3 pixels at each side of the icon, with no text, no border, and no background at rest: only the icon shows, and the hover background of the shared icon button (`--hover`) shows under the pointer. Tests: `components/CompositionBar.test.ts` and `components/PushToTalkButton.test.ts` check the buttons with no border; no automated test measures the spaces.
```

### Source panes-appearance line 34

```text
- While the microphone is open, the icon of the push-to-talk button is red (the color `--danger-fg` of the theme). While Whisper works, the spinner of the button is green (the color `--success-fg` of the theme) and is not dimmed ([issue 662](https://github.com/heidrun-org/heidrun/issues/662)). While the recording waits for Whisper, the spinner is orange (the color `--voice-wait` of the theme) and is not dimmed ([issue 868](https://github.com/heidrun-org/heidrun_code/issues/868)). Test: `components/PushToTalkButton.test.ts` checks the classes of the red state and of the orange state; no automated test checks the three color variables.
```

### Source panes-appearance line 36

```text
## File view pane
```

### Source panes-appearance line 38

```text
- The front matter card has rounded corners and a background that differs from the background of the rendered text ([issue 784](https://github.com/heidrun-org/heidrun/issues/784)). No automated test checks the look of the card: `components/FileView.test.ts` checks its content.
```

### Source panes-appearance line 39

```text
- The Markdown preview has the background of a pane (`--bg`), as a terminal has, and not the background of the code theme, which is a darker blue in the dark theme. The code view keeps the code theme ([issue 928](https://github.com/heidrun-org/heidrun_code/issues/928)). Test: `components/FileView.test.ts` checks the class `preview`; no automated test checks the color.
```

## Source shared-design

shared design rules.

Historical references: [issue 749](https://github.com/heidrun-org/heidrun/issues/749), [issue 796](https://github.com/heidrun-org/heidrun/issues/796), [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source shared-design line 10

```text
These rules govern desktop colors, buttons, contrast, and status displays. Keep the existing layout and font selections. The public website and experiments have their own visual identities. Heidrun Code Mobile retains its existing mobile layout and shared status colors.
```

### Source shared-design line 12

```text
## Authority and application
```

### Source shared-design line 14

```text
`packages/apps/web_frontend/src/styles.css` defines the palette and shared appearances. Its first `:root` block defines the dark theme and common values; `:root[data-theme="light"]` overrides the light theme. A component uses a variable by purpose, never by resemblance to a desired color. A component may set its own layout, but cannot redefine shared button states or coding agent status appearances. Add a missing purpose to the shared palette, document the purpose here, and test its intended foreground/background pairs before using the purpose.
```

### Source shared-design line 16

```text
`bootstrap_parts.scss` selects Bootstrap components and maps structural settings. The Bootstrap theme classes used by the application map all their foreground, background, border, contrast, and focus roles to the shared purpose variables; Bootstrap's generated palette does not override these choices. The shared `.btn` rules apply to native buttons and Bootstrap button groups. The existing `primary` and Bootstrap `btn-primary` classes name the same primary action appearance; `go` is an existing alias used by the merge window. New code uses `btn primary` or `btn danger`.
```

### Source shared-design line 18

```text
Menus use the shared styles in `styles.css`.
```

### Source shared-design line 20

```text
## Colors by purpose
```

### Source shared-design line 22

```text
| Purpose | Shared variables | Application |
```

### Source shared-design line 23

```text
| --- | --- | --- |
```

### Source shared-design line 24

```text
| Surfaces | `--bg`, `--panel`, `--shell`, `--side`, `--field`, `--raised` | Pane, window, surrounding frame, sidebar, input, raised content. |
```

### Source shared-design line 25

```text
| Readable text | `--text`, `--text-2`, `--muted`, `--link` | Main text, supporting text, secondary text, links. |
```

### Source shared-design line 26

```text
| Decoration | `--line`, `--line-soft`, `--line-strong`, `--faint` | Separators and decoration; `--faint` never supplies essential text. |
```

### Source shared-design line 27

```text
| Controls and selection | `--control-border`, `--focus`, `--sel` | Visible control boundary, keyboard focus, selected background. Selection also has text, a border, or a checked state. |
```

### Source shared-design line 28

```text
| Main actions | `--action-bg`, `--action-hover`, `--action-pressed`, `--action-text` | Amber primary action and its text; the light theme uses darker amber for contrast. |
```

### Source shared-design line 29

```text
| Destructive actions | `--danger-action-bg`, `--danger-action-hover`, `--danger-action-pressed`, `--on-solid` | Red destructive action and white text. |
```

### Source shared-design line 30

```text
| Feedback | `--ok`, `--fail`, `--accent`, `--level-ok`, `--level-warn`, `--level-crit` | Success, error, attention, and usage levels, accompanied by text or an icon. |
```

### Source shared-design line 31

```text
| Coding agent status | `--blocked`, `--working`, `--done`, `--idle` | Existing status dot colors; see the status rules below. |
```

### Source shared-design line 32

```text
| Code hosting status | `--reference-open`, `--reference-merged`, `--reference-closed`, `--on-solid` | Open, merged, closed labels with white text. These are code hosting states, not coding agent statuses. |
```

### Source shared-design line 33

```text
| Layers | `--overlay`, `--overlay-heavy`, `--shadow`, `--shadow-soft`, `--toast-shadow` | Window overlays, image overlay, and shadows. |
```

### Source shared-design line 34

```text
| Image preview | `--image-preview-bg`, `--on-solid` | Opaque dark background and readable caption for the terminal image preview in both themes. |
```

### Source shared-design line 35

```text
| File content | `--code-block-bg`, `--editor-*`, `--search-match*`, `--image-checker-*` | Code blocks, editing and search highlights, and transparency checkerboard. |
```

### Source shared-design line 36

```text
| Illustration | `--illustration-*` | Text and shading over the goat pictures; deliberately independent of the application theme. |
```

### Source shared-design line 38

```text
A contrast ratio is the difference in relative brightness between two colors. Essential text has a ratio of at least **4.5:1** against its background. Essential control boundaries and keyboard focus have at least **3:1** against adjacent surfaces. Separators do not identify controls by themselves and may have lower contrast. Disabled controls and decorative content are exempt; disabled controls must also have a real disabled state. Text on selection uses readable text colors. Status dot colors remain the completed choices of issue 739; status text uses `--blocked-text`, `--working-text`, and `--done-text` when a status dot color does not provide sufficient text contrast.
```

### Source shared-design line 40

```text
The normal tests calculate these ratios from the actual stylesheet using relative luminance. The tested pairs include main, supporting, secondary, and link text on the main surfaces and selected background, primary and destructive labels in every active state, code hosting labels, control borders, and focus indicators. This calculation does not measure arbitrary transparency, pictures, gradients, or every composited background. Review those appearances visually and measure new foreground/background combinations when introducing them.
```

### Source shared-design line 42

```text
## Buttons
```

### Source shared-design line 44

```text
Use a secondary `.btn` for ordinary actions, `.btn.primary` for the main action, and `.btn.danger` for deletion or another destructive action. The label says the action: for example, “Add item” or “Delete item”. Color alone never identifies a destructive action. The label stays visible when an icon is present. A button that contains only an icon has an accessible name and a title, and uses `.btn.icon`: it has no border and no background at rest, and its background shows only under the pointer or with the keyboard focus.
```

### Source shared-design line 46

```text
The normal height is 30 pixels, with 12 pixels of horizontal padding, a 7 pixel corner radius, and a 6 pixel gap between icon and text. `.small` is 24 pixels high with 8 pixels of horizontal padding; `.lg` is 40 pixels high with a 10 pixel corner radius. The icon precedes the text. On a menu, which is a raised surface where `--hover` is almost the same color as `--raised`, the hover background of `.btn.icon` is `--line-strong`, the same color as the selected button of the sidebar icon bar; `--line-strong` must differ from `--raised` by a contrast ratio of at least 1.15 in every theme. Related actions use a button group or an 8–12 pixel layout gap. Local layout may change width, alignment, and available space; local layout cannot replace a variant's colors or interaction states.
```

### Source shared-design line 48

```text
| State | Shared appearance and behavior |
```

### Source shared-design line 49

```text
| --- | --- |
```

### Source shared-design line 50

```text
| Rest | Secondary buttons have a visible neutral border; primary buttons are amber; destructive buttons are red. |
```

### Source shared-design line 51

```text
| Hover | Background changes through shared hover variables; disabled buttons do not gain an action hover appearance. |
```

### Source shared-design line 52

```text
| Keyboard focus | A two pixel `--focus` outline, offset two pixels from the button. Input-based button groups show the same focus outline. |
```

### Source shared-design line 53

```text
| Press | Secondary buttons use `--sel`; primary and destructive buttons use their pressed color. |
```

### Source shared-design line 54

```text
| Selection | `--sel` background, readable text, and `--focus` border; expose `aria-pressed`, a checked input, or the relevant selected semantics. |
```

### Source shared-design line 55

```text
| Disabled | Real `disabled` attribute, default cursor, and 45 percent opacity. A busy action that communicates ongoing work may retain its opacity. |
```

### Source shared-design line 57

```text
## Status displays
```

### Source shared-design line 59

```text
The [status dot architecture](../../architecture/status_dot.md) remains authoritative for Blocked, Working, Finished, Idle, and Unknown, including their meaning, priority, labels, colors, and animation. Issue 749 preserves the completed status dots from issue 739. Do not recreate `.dot` or `.t-working` and related status classes in a component. A dot has adjacent status text or an accessible name/title that gives the status. Working is the only rotating status. Reduced motion disables animation; a text label or accessible name still communicates Working.
```

### Source shared-design line 61

```text
A connection indicator, a code hosting state, and a selection indicator do not mean a coding agent status. The Mosaic window uses a separate `selection-mark` class. Never reuse a coding agent status color to invent the meaning of a selection.
```

### Source shared-design line 63

```text
See [the inventory and exceptions](shared_design_inventory.md) for the migration coverage and permitted content palettes.
```

### Source shared-design line 65

```text
## Enforcement and visible review
```

### Source shared-design line 67

```text
`src/design/design_rules.test.ts` runs within `pnpm --filter web_frontend test` and therefore within the root `pnpm test`. The tests reject local literal colors in Vue style blocks and local stylesheets, competing button appearances, and local coding agent status appearances. Error messages name the source, the violated rule, and the shared definition to use. Negative examples prove that the checker rejects representative violations. Specialized terminal content and generated-image exceptions above are explicit; these checks are not a complete CSS parser or an accessibility certification.
```

### Source shared-design line 69

```text
Run `pnpm --filter web_frontend dev --port 1429` in the worktree, then open `http://localhost:1429/design_review.html`. The development page imports the actual application styles and displays actions, sizes, selection, disabled buttons, and existing status dots on each tested surface. Toggle the theme and use the pointer, Tab key, and Space key to exercise real states. The review page is a development entry and does not appear in the application build.
```

### Source shared-design line 71

```text
Before accepting a shared rule change, review both themes in this page and the affected application windows. Check readable labels, icon placement, keyboard focus, hover, press, disabled states, selected states, overlays, and narrow windows. Include reduced motion and status labels when changing motion. Automated source and contrast checks complement this visible review; neither replaces the other.
```

## Source shared-design-inventory

design inventory and exceptions.

Historical references: [issue 749](https://github.com/heidrun-org/heidrun/issues/749), [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source shared-design-inventory line 10

```text
## Inventory and explicit exceptions
```

### Source shared-design-inventory line 12

```text
The inventory covered the desktop stylesheet, every Vue style block, local stylesheets, and literal colors used by the terminal and editor. Conflicts included independent destructive button definitions in the confirmation windows, a purple merge button, a blue commit button, differing disabled opacity rules, repeated window overlay and shadow literals, fixed dark-theme links and warning text, and separate local code hosting status colors. These appearances now use shared definitions. Secondary text and selection colors were adjusted where measured contrast failed.
```

### Source shared-design-inventory line 14

```text
The following exceptions have different constraints and cannot silently become application control styles:
```

### Source shared-design-inventory line 16

```text
- `packages/apps/web_frontend/src/design/theme_palette.ts` contains the named color theme values. It applies those centralized values through the shared purpose variables; the contrast checks exercise each color theme's action, link, and keyboard focus colours in both appearances.
```

### Source shared-design-inventory line 17

```text
- The `.code` and `.code.github-light` blocks in `styles.css` define syntax and diff content palettes selected independently of the application theme. Their variables are local to code content, never application buttons or coding agent statuses.
```

### Source shared-design-inventory line 18

```text
- `lib/terminal_themes.ts` holds the terminal's standard and bright color slots. The terminal renderer requires resolved color strings rather than CSS variables. Existing tests require its background to match `--bg`.
```

### Source shared-design-inventory line 19

```text
- `lib/refs.ts` and the light reference palette in `components/TerminalView.vue` pass resolved colors to terminal decorations. The terminal renderer requires resolved strings. These colors identify reference types, never application actions or coding agent statuses.
```

### Source shared-design-inventory line 20

```text
- `components/RcModal.vue` passes fixed dark and white colors to the QR code generator so the generated image remains scannable in either theme.
```

### Source shared-design-inventory line 21

```text
- Picture captions use the shared `--illustration-*` values in the splash screen, empty tab screen, and About window. White text and dark shading belong to the picture rather than to a light application surface.
```

### Source shared-design-inventory line 22

```text
- The floating terminal selection toolbar uses `--field` as its button background to remain distinct above terminal content. The push-to-talk button uses recording, waiting, and transcription colors to communicate microphone activity, alongside its icon and accessible name. Both retain shared button focus and action handling.
```

### Source shared-design-inventory line 23

```text
- External label colors and chart series colors are data. The chart components may pass a transparent `rgba(0, 0, 0, 0)` background to the chart renderer. Their display must remain understandable through names and legends, and their contrast against the actual background needs review.
```

### Source shared-design-inventory line 24

```text
- Heidrun Code Mobile and the native macOS status item have their own rendering implementations. The existing status tests enforce their shared status colors and rotating Working appearance where applicable.
```

### Source shared-design-inventory line 27

```text
## Color themes in Settings
```

### Source shared-design-inventory line 29

```text
Settings has a Color themes section. It lists Amber, Ocean, Forest, Violet, and Rose, each with a short description. Clicking a name immediately applies that named set of shared colours throughout the application and saves the choice on the current device. Each color theme works with the existing light or dark appearance. The row of the selected color theme uses the main action colors: its name and its description have the color `--action-text` on `--action-bg`, a ratio of at least 4.5:1 in every color theme and in both appearances (measured in a browser in [issue 788](https://github.com/heidrun-org/heidrun/issues/788)). The rule `.list-group-item.active` in `styles.css` has no layer, because the rule `button:where(:not(.btn))` has none and would give the row the text color of its parent. There are no sample controls or individual colour editors in Settings. The standalone development page remains available for reviewing shared controls. The existing status dot colours and animation remain unchanged.
```

## Source sidebars-appearance

appearance of the sidebars.

Historical references: [issue 430](https://github.com/heidrun-org/heidrun/issues/430), [issue 749](https://github.com/heidrun-org/heidrun/issues/749), [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source sidebars-appearance line 10

```text
This file gives the rules about how the sidebar sections and the sidebar icon bar look. What each sidebar section contains and does is in the folder `user_interface/sidebars`. Each rule names its test, and the paths of the tests start at `packages/apps/web_frontend/src`.
```

### Source sidebars-appearance line 12

```text
## Sidebar sections and the sidebar icon bar
```

### Source sidebars-appearance line 14

```text
- The title of every sidebar section is in normal letters and in semibold (`fw-semibold`), like the title of the Past chats sidebar section. Test: `components/ToHandlePanel.test.ts` checks the title of the Needs you sidebar section.
```

### Source sidebars-appearance line 15

```text
- The title of the Past chats sidebar section has a top padding of 12 pixels. The titles of the Clipboard sidebar section and of the Needs you sidebar section have 12 pixels above them and 14 pixels at their left, the same space as the title of the Past chats sidebar section. Test: `sidebar_padding.test.ts`.
```

### Source sidebars-appearance line 16

```text
- The icon of the selected sidebar section has a background. Test: `components/SidebarIconBar.test.ts` checks the mark of the selected sidebar section; no automated test checks the background.
```

### Source sidebars-appearance line 18

```text
## Past chats sidebar section
```

### Source sidebars-appearance line 20

```text
- The separators between the rows of the list go from one edge of the sidebar to the other, and the title and the lines of a row keep the same small margin as the selector (14 pixels) at the left and at the right. A row gets a background while the mouse pointer is over it. Test: `bootstrap_parts.test.ts` checks the background of a row of a list group under the pointer; no automated test measures the margins.
```

### Source sidebars-appearance line 21

```text
- The buttons of the dynamic topic bar are small buttons (`btn small`), and the selected button has the selected appearance of the [shared design rules](shared_design.md). A topic label on the row of a chat is a Bootstrap badge with the background `--bg-2`, and the label of the selected topic has the inverted colors: the text color as background. No automated test checks these colors.
```

### Source sidebars-appearance line 22

```text
- In the information card of the choice "Extraction method" of the section "Dynamic topics" of the Settings window, each block has its name in the medium weight, and its text in muted color. No automated test checks this look.
```

### Source sidebars-appearance line 23

```text
- In the information card of the dates line, a row of a fact and a row of a message get the soft background while the pointer is over them, like the rows of the other information cards of a chat. Test: `bootstrap_parts.test.ts` checks the soft background of a row of a list group.
```

### Source sidebars-appearance line 24

```text
- A press on a row of a Bootstrap list group does not change the background of the row. The background of the files line of a chat stops at the end of the widest of the four lines of the summary, and does not go to the edge of the column. Test: `bootstrap_parts.test.ts` checks the press of a row of a list group; no automated test checks the width of the background of the files line.
```

### Source sidebars-appearance line 25

```text
- In the information card of the files line, a button gets a background, lighter than the background of the row, while the pointer is over it. A row gets a soft background while the pointer is over it, and the files line and the buttons get a stronger background than the soft one, so each of them still shows inside the row. The soft background is the color `--hover-soft`, for every row of a Bootstrap list group. Test: `bootstrap_parts.test.ts` checks the soft background and the press of a row of a list group.
```

### Source sidebars-appearance line 26

```text
- In the information card of the references line, the state is in a pill with a strong color and bold white text, so that it reads on the dark background: green `--reference-open` for open, purple `--reference-merged` for merged and for a closed issue, red `--reference-closed` for a closed pull request. The shared palette defines these backgrounds with at least 4.5:1 contrast against `--on-solid` text. Tests: `components/ChatReferenceDetails.test.ts` and `design/design_rules.test.ts`.
```

### Source sidebars-appearance line 28

```text
## Code hosting sidebar section
```

### Source sidebars-appearance line 30

```text
- A row has square corners, and a very light line separates it from the next row. The row gets a background while the pointer is over it, and keeps its background while its information card is open and while it waits for the information card. No automated test checks the corners and the backgrounds of a row.
```

### Source sidebars-appearance line 31

```text
- A label of the information card is a small pill: its font is 0.75 times the font of the card, with little padding, so that it weighs less than the text above it. No automated test checks the size of a label.
```

### Source sidebars-appearance line 33

```text
## File explorer sidebar section
```

### Source sidebars-appearance line 35

```text
- The icons of the rows are grey, not colored. No automated test checks the color of the icons.
```

### Source sidebars-appearance line 36

```text
- Every file and every folder that Git ignores, and every row inside a folder that Git ignores, is shown in the muted color ([issue #430](https://github.com/heidrun-org/heidrun/issues/430)). A file that Git tracks, and a new file, keep the normal color. Test: `components/FilesPanel.test.ts`.
```

### Source sidebars-appearance line 37

```text
- The selected row has a background that is darker than the background of a row under the pointer, and a blue line around it, as the selected row of VS Code. A row under the pointer has a background that is lighter than the sidebar, in the dark theme and in the light theme: it has the color `--files-row-hover` (`#22262a` in the dark theme, `#ececE8` in the light theme), and the difference to the sidebar is at least 10 levels in one color channel, so the developer sees it without effort. Test: `components/FilesPanel.test.ts` checks the row under the pointer; no automated test checks the selected row.
```

### Source sidebars-appearance line 39

```text
## Needs you sidebar section
```

### Source sidebars-appearance line 41

```text
- In the list of workspaces, the row of the selected workspace has the selected background. Test: `components/NeedsYouWorkspaces.test.ts` checks the mark of the selected workspace.
```

### Source sidebars-appearance line 42

```text
- The list touches the left, the right, and the bottom border of the sidebar section: the highlight of a row (under the pointer, and for the selected workspace) has no rounded corner, and the last row touches the bottom. Two rows have no space between them. Only the space of 12 pixels above the title stays. Test: `components/NeedsYouWorkspaces.test.ts`.
```

### Source sidebars-appearance line 43

```text
- The title and the status dot are 14 pixels from the left border, which is the distance of the first character of the message "No agent is blocked…" (6 pixels of padding of the cards and 8 pixels of padding of the message). The spacing is in the style block of `NeedsYouWorkspaces.vue`, because the Bootstrap parts of the application have no utility class for it. Test: `components/NeedsYouWorkspaces.test.ts` reads both numbers.
```

## Source statistics-and-settings-appearance

appearance of the Statistics window and of the Settings window.

Historical references: [issue 629](https://github.com/heidrun-org/heidrun/issues/629), [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source statistics-and-settings-appearance line 10

```text
This file gives the rules about the colors of the charts of the Statistics window, the size of its inputs, and the padding of the information card of an option of the Settings window. What each chart shows, and what each input does, is in the folder `user_interface/window`. Each rule names its test, and the paths of the tests start at `packages/apps/web_frontend/src`.
```

### Source statistics-and-settings-appearance line 12

```text
## Colors of the charts
```

### Source statistics-and-settings-appearance line 14

```text
- Each workspace of the stacked bars of the tab "User activity" has one color, taken from its place in the list of buttons, which is sorted by name: the color 500 of the scales blue, orange, green, purple, red, teal, yellow, and pink of Bootstrap, then the list starts again. The color of a workspace never changes with the time range, the slot length, or the choice of the workspaces. Tests: `lib/user_activity_workspaces.test.ts` and `components/UserActivityTab.test.ts`.
```

### Source statistics-and-settings-appearance line 15

```text
- In the tab "Work of one person", with the source "Git history" and the metric "Commits and pull requests", the commits have the color `--primary-bg`, and the pull requests have the color `--success-bg`. With the metric "Lines added and deleted", the lines added have the color `--success-bg`, and the lines deleted have the color `--danger-bg`. Test: `components/PersonWorkTab.test.ts`.
```

### Source statistics-and-settings-appearance line 16

```text
- In the tab "Work of one person", with the source "AI cost", the cost of Claude Code has the color `--accent`, and the cost of Codex has the color `--primary-bg`. Test: `components/PersonWorkTab.test.ts` checks that the two colors differ; no automated test checks the two variables.
```

### Source statistics-and-settings-appearance line 18

```text
## Inputs of the tab "Work of one person"
```

### Source statistics-and-settings-appearance line 20

```text
- Every button group is small (`btn-group-sm`) and the person chooser is small (`form-control-sm`), so that the buttons have less padding ([issue 629](https://github.com/heidrun-org/heidrun/issues/629)). Test: `components/PersonWorkTab.test.ts`.
```

### Source statistics-and-settings-appearance line 22

```text
## Information card of an option of the Settings window
```

### Source statistics-and-settings-appearance line 24

```text
- The card has no padding of its own besides the Bootstrap list group. No automated test checks the padding of the card.
```

## Source status-bar-appearance

appearance of the status bar.

Historical references: [issue 324](https://github.com/heidrun-org/heidrun/issues/324), [issue 475](https://github.com/heidrun-org/heidrun/issues/475), [issue 799](https://github.com/heidrun-org/heidrun/issues/799).

### Source status-bar-appearance line 10

```text
This file gives the rules about how the status bar sections of the window look. What each status bar section contains and does is in [status_bar.md](../user_interface/window/status_bar.md) and [status_bar_git.md](../user_interface/window/status_bar_git.md). The status item of the macOS menu bar is not a part of the web page, so its rules stay in [status_bar.md](../user_interface/window/status_bar.md). Each rule names its test, and the paths of the tests start at `packages/apps/web_frontend/src`.
```

### Source status-bar-appearance line 12

```text
## Status bar sections
```

### Source status-bar-appearance line 14

```text
- Each status bar section looks like a button of the status bar of Visual Studio Code: while the mouse pointer is over it, and while its information card is open, it has a rounded background (6 pixels radius), white at 12 percent strength in the dark theme and black at 12 percent strength in the light theme. The background leaves 6 pixels of the status bar above and below it. The three components of the status bar sections share the class `status-section` of the file `styles.css` ([issue #324](https://github.com/heidrun-org/heidrun/issues/324)). Test: `components/StatusBar.test.ts`.
```

### Source status-bar-appearance line 15

```text
- The rings of the usage of Claude, Codex, and Antigravity have the same track as the usage wheel in the header of a pane: the part of the ring that is not filled is drawn in the faint color (`--faint`), so that the whole ring shows against the status bar in the dark theme and in the light theme ([issue 475](https://github.com/heidrun-org/heidrun/issues/475)). Test: `components/QuotaSummary.test.ts`.
```

### Source status-bar-appearance line 16

```text
- The line after the workspace status bar section has 6 more pixels of space on each side than the other lines of the status bar, so that the workspace status bar section is not packed against the next status bar section. Test: `components/StatusBar.test.ts`.
```

### Source status-bar-appearance line 17

```text
- The information card of the workspace status bar section uses the normal cursor; only enabled actions use the pointer cursor. Test: `components/WorkspaceStatusSummary.test.ts`.
```

### Source status-bar-appearance line 19

```text
## Git branch section
```

### Source status-bar-appearance line 21

```text
- The zones touch each other: each side between two zones has 4 pixels of background, and the two outer sides have the 11 pixels of the other status bar sections. The text of the zones does not move. The three zones are one button group, as in Bootstrap: only the left corners of the branch zone and the right corners of the counts zone are round (6 pixels), and the corners where two zones touch are square, also in the hover background and in the open state. Test: `status_bar_bootstrap.test.ts` checks the corners; no automated test measures the spaces.
```

### Source status-bar-appearance line 22

```text
- The card of the branch picker has no padding around the list: the separators between the rows touch the left and right borders of the card, and the scroll bar of the list touches the right border. Only the search field has space around it. The rows have 10 pixels of space above and below, and 4 pixels between their two lines. No automated test measures these spaces.
```

### Source status-bar-appearance line 23

```text
- The button with the icon of GitHub (or GitLab) on a row of the branch picker is a Bootstrap outline button with no border (classes `btn btn-outline theme-secondary border-0`). Test: `status_bar_bootstrap.test.ts`.
```
