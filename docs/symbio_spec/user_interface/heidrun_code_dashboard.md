# Heidrun Code Dashboard controls and display

- Created: 28 November 2026
- Last updated: 12 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1167](https://github.com/heidrun-org/heidrun_code/issues/1167)

## 0. Introduction

### 0.1. Scope

The [Heidrun Code Dashboard](../glossary/heidrun_code_dashboard.md#11-heidrun-code-dashboard) uses one radial graph and sidebar in the main window, the Separate Heidrun Code Dashboard window, and the browser. Opening and navigation come first, followed by the sidebar, the graph, and its motion controls. See the [model and statuses](../behaviour/heidrun_code_dashboard.md), [local network access](../platform_support/heidrun_code_dashboard.md), and [conversion record](../migration_reference/dashboard_view_conversion.md).

## 1. Displays and navigation

### 1.1. Dashboard over the main window

In the More menu, **Dashboard** has a bullseye icon and a title. The item sits between **Agents information** and **Statistics**. Selection closes the More menu and opens the Heidrun Code Dashboard over the main window. The close button or an Escape press not handled by the graph closes the Dashboard and returns focus to the previous control. **Open in a separate window**, with the stacked-window icon, closes the Dashboard after the Separate Heidrun Code Dashboard window opens or takes focus. If opening fails, the Dashboard stays open and shows the failure. [Desktop Dashboard request](https://github.com/heidrun-org/heidrun_code/issues/968), [separate window request](https://github.com/heidrun-org/heidrun_code/issues/973).

### 1.2. Separate Heidrun Code Dashboard window

There is one Separate Heidrun Code Dashboard window. Another opening request brings the existing window to the front. The window normally opens centered in the work area of the main window's display, at 1280 × 820 logical pixels, reduced to 90 percent of each work area dimension where necessary, subject to a minimum of 720 × 480 logical pixels. Heidrun Code opens the window at its preferred size and centers it when the main window's display is unknown. Heidrun Code does not restore a saved frame. The window closes when the main window is destroyed. The main window alone handles any warning about unsaved files.

A thin top bar holds the window title and **Full screen** or **Exit full screen**. On macOS, Control–Command–F invokes the full screen command in the **Window** menu and Command–W closes the Separate Heidrun Code Dashboard window. Escape is available to the graph without closing the window. [Window implementation](../../../packages/apps/desktop_tauri/src/heidrun_code_dashboard/heidrun_code_dashboard_window.rs), [window controls](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/HeidrunCodeDashboardWindowRoot.vue).

The Separate Heidrun Code Dashboard window follows the main window’s Light, Dark, or System appearance and the Color theme selected in Settings. Changes apply while the window stays open. [Theme synchronization issue](https://github.com/heidrun-org/heidrun_code/issues/1263).

### 1.3. Open in Heidrun Code

**Open in Heidrun Code** for a coding agent opens its Pane. Double-clicking a coding agent dot opens its Pane, double-clicking the Tab-shaped label opens its Tab, and double-clicking a Workspace hexagon or sector opens its Workspace. Heidrun Code reads the Herdr snapshot again immediately before selecting the target, using the target's identifier. A moved Pane opens in its current Workspace and Tab. When a target has disappeared, the Dashboard says **It is not in the Herdr session any more: nothing was opened.** A failed snapshot read also leaves the target unopened and shows an explanation.

A successful selection from the main window closes the Dashboard and leaves focus with the selected target. From the Separate Heidrun Code Dashboard window, the main window takes focus and performs the selection. The Separate Heidrun Code Dashboard window stays open. Both desktop displays leave answering questions, approving requests, controlling Codex child Chats, and voice input to the applicable controls outside the Dashboard. The browser display omits opening actions and the two previews. [Desktop Dashboard navigation](../../../packages/apps/web_frontend/src/stores/heidrun_code_dashboard/heidrun_code_dashboard_store.ts), [browser limits](../platform_support/heidrun_code_dashboard.md#3-browser-display).

## 2. Selection and right sidebar

### 2.1. Selecting an item

Heidrun is selected when the view opens. A single click on a drawn item, its label, or a Workspace sector selects it. Tab moves focus among drawn nodes. Left and Right move among siblings, Up goes to the drawn parent, and Down goes to the first drawn child. Enter or Space selects the focused item. Escape selects Heidrun again. Escape can then close the Dashboard over the main window. The path above the details has selectable buttons for Heidrun, the Workspace, the Tab, the coding agent, and each Subagent on the path.

When the selection disappears, is hidden by a filter, or becomes stale, selection moves to the nearest visible ancestor. The user can select an already stale item and keep it selected. [Graph selection tests](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/HeidrunCodeDashboardGraph.test.ts), [navigation tests](../../../packages/apps/web_frontend/src/stores/heidrun_code_dashboard/heidrun_code_dashboard_navigation.test.ts).

### 2.2. Details and coverage notices

| Selection | Details |
| --- | --- |
| Heidrun | Pending attention comes first, ordered by requests the developer must answer, other requests, then blocked items without an observed request. The Workspaces follow. |
| Workspace or Tab | Status, coverage, saved Workspace folder, the relevant Tabs with their coding agents and nested Subagents, Pending attention, and recent observed messages. |
| Coding agent | Status, notices, chat link, available task texts, pending questions or approvals, Subagents, terminal preview, and observed messages. |
| Subagent | Native status and source, Visible status, outcome, notices, parent, **Initial instructions** or **Not available**, Pending attention, **Transcript**, and observed messages. The Claude Code Subagent preview reads its recorded transcript. The Codex child Chat preview explains that a transcript is unavailable. |

The terminal preview reads the last lines of the Pane every two seconds. It leaves terminal size and input focus alone and never attaches to the terminal. Unavailable fields say so. Task text labels and unavailable message text follow the [model rules](../behaviour/heidrun_code_dashboard.md#5-messages-and-task-texts).

The expanded sidebar keeps current coverage notices visible regardless of selection. Notices can report that no observations have arrived, observations or items are stale, Claude Code has unobserved items (with directions to Settings), the Codex server is unavailable, coding agents are unmatched, Chats are unclaimed, or a source reported an error. The Codex server's unavailable reason appears once in its own notice. The model's pending and not-needed states have no Codex server notice. [Sidebar tests](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/HeidrunCodeDashboardSidebar.test.ts), [coverage rules](../behaviour/heidrun_code_dashboard.md#43-coverage-and-counters).

### 2.3. Counters, filters, and sidebar size

Counters at the top of the sidebar show the total for each status and the breakdown by coding agents and Subagents. Selecting a counter shows matching items and keeps their nonmatching ancestors faint. Other items and Workspaces with no visible match are hidden. Selecting that status again or choosing **All** clears the filter. The displayed totals always count the whole model.

The button at the right of the counters folds the sidebar to a 52-pixel strip. The strip contains an unfold button, the same status counters and titles as dots and numbers, and **All** while a filter is active. A warning button also unfolds the sidebar when observations have yet to arrive, observations or items are stale, the Codex server is unavailable, or a source reported an error. A failed **Open in Heidrun Code** action shows its message over the top right of the graph while the sidebar is folded. The graph uses the freed space and stays centered on Heidrun.

On the desktop, drag the sidebar's left edge to resize. The default width is 380 pixels, the sidebar minimum is 280 pixels, and the drag limit reserves 400 pixels for the graph. Double-click the drag handle to restore the default. The desktop displays share the saved width and folded state. The browser has its own saved folded state and no drag handle. [Sidebar width request](https://github.com/heidrun-org/heidrun_code/issues/982), [folded sidebar request](https://github.com/heidrun-org/heidrun_code/issues/1016), [narrow browser layout](../platform_support/heidrun_code_dashboard.md#3-browser-display).

## 3. Radial graph

### 3.1. Arrangement and labels

Heidrun stays centered. The whole goat image stands on the back edge of a keyboard drawn in perspective. Straight lines start behind Heidrun and lead to the Workspace hexagons on the first ring. Coding agent dots follow Tab order on the second ring, so coding agents from one Tab are adjacent. Subagents start on the third ring. Nested Subagents sit next to their parent, with additional distance from the center through the third Subagent depth. The curved lines to coding agents and Subagents leave the parent along its ring and arrive at the child along its ray.

Each Workspace sector receives space according to its coding agents and Subagents, with a minimum angle for the label. A sector starts 70 drawing units inside the Workspace ring. The gap between sectors is 0.24 radians. All sectors share the outer radius required by the deepest layout. The square drawing area fits the sectors and displayed Subagent labels with a 24-unit margin. Status and filter changes leave the positions of the remaining nodes fixed.

A Workspace name is shown in full inside a dark box bordered in the Workspace status color. The box sits about a third of the way from its hexagon toward Heidrun and moves inward when necessary for clearance. The layout reduces the text size from 12 to 7 drawing units to fit the available space. If the box still exceeds the available space at the minimum size, the box stays centered in that space and keeps the full name. A coding agent has a Tab-shaped label with the Tab name and the same icon as in Heidrun Code. Claude Code uses the Claude icon, Codex the OpenAI icon, and other coding agents the first letter of their name. Long coding agent and Subagent labels can show an ellipsis, with the full name available in the title. A crowded sector can hide labels that have no room. An empty graph shows a plain text message. [Graph design](https://github.com/heidrun-org/heidrun_code/issues/955), [label changes](https://github.com/heidrun-org/heidrun_code/issues/982), [layout implementation](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_layout.ts).

### 3.2. Status and selection marks

The graph uses the [shared status colors](../styling/shared_appearance.md#4-status-displays). The status signs are ▸ Working, ! Blocked, ✓ Finished, – Idle, and ? unknown. Accessible names include the status in words. Unknown status uses a dashed outline. Stale, unmatched, and unobserved coding agents and Subagents have a dashed outline and a notice below the label. Heidrun has a gold glow and a gold sight ring with a slowly turning dial. The gold stays independent of the theme's action color. Status colors appear on the graph items and lines. Heidrun's center has no status ring or red glow.

A selected item has a dashed circle in the theme’s main text color. For a Workspace hexagon, coding agent, or Subagent, the gap is 6, 4.5, or 3.5 drawing units respectively. Heidrun's circle is 3 units beyond the long dial marks. The dashes turn clockwise at the same speed across circle sizes, equivalent to an eight-second turn for the coding agent's circle. Selecting a Workspace or an item within it emphasizes the Workspace sector background and gives the sector a solid border, purple for Working, red for Blocked, green for Finished, and gray otherwise. An unselected sector normally has faint dashes. A blocked sector has a red treatment, and blocked dots and hexagons glow red. [Graph presentation](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/HeidrunCodeDashboardGraph.vue), [animation stylesheet](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/heidrun_code_dashboard_graph_animations.css).

## 4. Motion and message links

### 4.1. Status motion and pause

A Working dot pulses. A small gold dot orbits once a second, and glowing gold drops travel up the line to the parent. Drops are 50 drawing units apart and travel 100 drawing units per second. The orbiting dot has a radius of 2.5 drawing units for a coding agent and 2 for a Subagent. The drops are 4 units wide. A Blocked dot sends out waves. The blocked Workspace hexagon has a red glow. Finished produces a single burst for a real completion and then stays still. Idle and unknown have no status motion. Heidrun's keyboard is still when no coding agent is Working. At least one Working coding agent lights one key every 1600 milliseconds divided by the number of Working coding agents, with a minimum interval of 250 milliseconds.

**Pause** at the top left stops all motion and clears temporary effects. Data keeps updating. Resuming starts without a replay. The Dashboard starts paused when the system requests reduced motion. A newly opened view establishes a baseline without effects. A Finished burst requires a change from a previously known status other than Finished. An unknown status or a missing node leaves the last known status available, so stale data or a collector restart does not repeat a burst. A newly blocked item requires a change from a known status. New-message effects follow the model's [message baseline](../behaviour/heidrun_code_dashboard.md#51-message-records). [Animation tests](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/HeidrunCodeDashboardGraphAnimations.test.ts), [transition implementation](../../../packages/apps/web_frontend/src/lib/heidrun_code_dashboard/heidrun_code_dashboard_transitions.ts).

### 4.2. Message links

A new message travels on a curve when explicit identifiers resolve both ends to drawn nodes. A queued message uses a dashed curve and leaves the destination unchanged. A received message uses a solid curve and flashes its destination. A failed message stops halfway. Within a Workspace, a curve bows outward past the Subagents or to one side for two ends on the same ray. A curve between Workspaces bends toward Heidrun. A reply follows the same curve in reverse.

With only one drawn end, the graph shows a question mark at that end. Messages without drawn ends remain available in the sidebar lists. The title gives both ends, the delivery state, and the message text or its availability label. Names never join messages to nodes. [Message link implementation](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/heidrun_code_dashboard_message_arcs.ts), [animation and messages request](https://github.com/heidrun-org/heidrun_code/issues/974).
