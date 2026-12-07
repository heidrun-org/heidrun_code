# Pane layout and controls

- Created: 28 November 2026
- Last updated: 3 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1153](https://github.com/heidrun-org/heidrun_code/issues/1153)

## 0. Introduction

### 0.1. Scope

See the [Pane definition](../glossary/workspaces_tabs_and_panes.md#13-pane), [Pane behaviour](../behaviour/panes.md), [Pane appearance](../styling/panes_and_composition_bar.md), and the [conversion record](../migration_reference/pane_controls_conversion.md).

## 1. Viewport and Column of pinned panes

A Tab with one unpinned Pane gives that Pane the available grid. Several Panes share the grid. Drag the line between adjacent Panes to change their sizes. The area that accepts the drag is as wide as the gap between the Viewport and a sidebar. See [Pane edges](../styling/panes_and_composition_bar.md#1-window-frames-and-pane-edges) for borders, corners, and selected and Blocked outlines.

The [Column of pinned panes](../glossary/workspaces_tabs_and_panes.md#29-column-of-pinned-panes) sits at the right edge of the Viewport. The unpinned Panes of the selected Tab fill the remaining grid. A Tab whose Panes are all pinned shows the empty Tab view in the remaining grid. [Pane layout and preview placement](web_styling_layout.md#1-viewport-and-pane-controls) · [Pane grid](../../../packages/apps/web_frontend/src/components/PaneGrid.vue).

## 2. Pane header

### 2.1. Buttons and pointer visibility

Moving the pointer over a Pane, including its terminal, Pane header, or Composition bar, reveals the standard Pane header buttons and the Usage wheel with a 150 millisecond fade. Moving the pointer within the same Pane leaves the controls visible. When the pointer leaves the Pane, the controls fade out over the same duration, then cannot be clicked or reached with the keyboard. The header, title, and space for the controls remain. The same rule applies to Panes without focus and to Pinned panes. Changing keyboard focus alone has no effect on visibility. Diff pane controls have [their own visibility rule](diff_pane.md#2-pane-header). [Pointer visibility](https://github.com/heidrun-org/heidrun/issues/734) · [Usage wheel visibility](https://github.com/heidrun-org/heidrun/issues/786) · [Pane header appearance](../styling/panes_and_composition_bar.md#2-pane-headers).

Grid Pane headers offer **Split right** and **Split down**. Command+D and Shift+Command+D split the selected Pane to the right and down, respectively. The command palette offers **Split to the right** and **Split to the bottom**. Holding Shift while clicking a split button [starts a terminal](../behaviour/panes.md#1-focus-splitting-and-pinning). Click the pin button to pin a Pane or the pressed pin button to unpin a Pane. Double-click the title of a terminal Pane to rename the Pane. To move the Pane, start the drag on the header outside the buttons. The [Composition bar toggle](composition_bar.md#1-pane-header-and-settings-window) is available in terminal Pane headers. [Split controls](https://github.com/heidrun-org/heidrun/issues/465) · [Pane header implementation](../../../packages/apps/web_frontend/src/components/PaneCard.vue).

### 2.2. Usage wheel and Information card

The Usage wheel is the first item in the group with the standard Pane header buttons. A Pane with a known coding agent context window shows usage as a 22 pixel ring filling clockwise from the top, without a label, bar, or number beside the ring. The ring uses the normal color below 60 percent, the warning color from 60 through 80 percent, and the critical color above 80 percent. [Usage wheel](https://github.com/heidrun-org/heidrun/issues/475) · [Pane header appearance](../styling/panes_and_composition_bar.md#2-pane-headers).

Click the Usage wheel to open its [Information card](../glossary/information_cards_and_text_detection.md#11-information-card) below the wheel. The card shows the percentage used, the number of tokens used, and the context window size, omitting unavailable figures. A second click, Escape, an outside click, or keyboard focus leaving the card and its control closes the card. The card appears over adjacent Panes, divider and sidebar lines, and Viewport corners. The left sidebar bounds the card on the left. The right sidebar, or its icon bar when collapsed, bounds the card on the right. If there is too little room to the right of the Usage wheel, the card extends to the left and its arrow still points to the wheel. [Card positioning](https://github.com/heidrun-org/heidrun/issues/586) · [Information card implementation](../../../packages/apps/web_frontend/src/components/InformationCard.vue).

### 2.3. Zen Mode

Every Pane header offers an **Enter Zen Mode** or **Leave Zen Mode** button, including Pinned panes and Panes without focus. Changing focus leaves the position and visibility rule of the button in place. Zen Mode shows one Pane across the window and hides the Top bar, Tab bar, sidebars, sidebar icon bars, and Status bar. The Pane header reserves 84 pixels at its left for the macOS window buttons, independently of Heidrun Code zoom. See [Zen Mode behaviour](../behaviour/panes.md#2-zen-mode). [Zen Mode](https://github.com/heidrun-org/heidrun_code/issues/1110).

## 3. Moving a Pane

Press the Pane header outside the buttons, move the pointer, and release over another Pane in the selected Tab. To choose another Tab in the current Workspace during a drag, move over that Tab in the Tab bar. Heidrun Code selects the Tab immediately so the developer can choose a destination Pane in the Tab. To request a new Tab, release over the plus button at the end of the Tab bar. [Moving Panes](https://github.com/heidrun-org/heidrun/issues/810) · [New Tab drop target](https://github.com/heidrun-org/heidrun/issues/825).

Two lines from corner to corner divide the actual destination Pane into top, bottom, left, and right drop areas. The pointer's area determines the corresponding side of the destination Pane. The preview covers the half of the Pane on that side. A valid drag over the plus button highlights the button. The highlight clears when the pointer leaves the button, on release, or on Escape. A pointer over the button outside a drag does not show the highlight. See [Drop previews](../styling/panes_and_composition_bar.md#3-drop-previews) and [Pane move outcomes](../behaviour/panes.md#3-moving-a-pane).

## 4. Pane focus history

The left-arrow [Back button](../glossary/pane_focus_history.md#13-back-button) and right-arrow [Forward button](../glossary/pane_focus_history.md#14-forward-button) are icon buttons immediately before Search in the Top bar, with Back first. A click moves one entry in the corresponding direction. When there is no entry in that direction, the button is disabled.

Hold either enabled button for 500 milliseconds to open a list below the button. Back lists earlier entries nearest first. Forward lists later entries nearest first. Each row shows the Pane name, Workspace, and Tab. Clicking a row focuses that Pane and closes the list. Escape or an outside click closes the list. Releasing the long press does not also move one entry. [Back and Forward controls](../../../packages/apps/web_frontend/src/components/PaneFocusHistoryButton.vue).

Command with `[` or `]` moves back or forward and still works in Zen Mode. Heidrun Code uses the typed bracket character so the shortcuts work on a French keyboard. The shortcut priority while the File view pane editor has focus is [open for review](../migration_reference/pane_controls_conversion.md#33-bracket-shortcuts-in-the-file-view-pane). [Keyboard shortcuts](../../../packages/apps/web_frontend/src/App.vue) · [History behaviour](../behaviour/panes.md#4-pane-focus-history).

## 5. Needs you cards and Pane actions

The **Agent** section under the **Needs you** title shows the cards or, when empty, **No agent is blocked, no agent has finished, and no agent asks a question.** The sidebar button shows the card count in red when an agent is blocked. Click a card to show its Pane. The card also provides pin and hide buttons and, when choices are available for a Blocked agent, the choices for answering the agent. The **Workspace** section sits below **Agent** when the setting [shows the list](../behaviour/panes.md#6-needs-you-and-pane-status). [Needs you appearance](../styling/sidebars_status_and_settings.md#1-sidebars) · [Needs you component](../../../packages/apps/web_frontend/src/components/ToHandlePanel.vue).

## 6. Copying terminal text

With text selected, use Command+C or **Copy** above the terminal. A right click keeps the selection available for **Copy** in the context menu. If there is no text to copy or the clipboard write fails, Heidrun Code asks the developer to select the text again and retry. See [terminal selection behaviour](../behaviour/panes.md#7-copying-terminal-text).
