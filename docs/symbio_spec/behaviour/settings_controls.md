# Guard settings and notification delivery

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1163](https://github.com/heidrun-org/heidrun_code/issues/1163)

## 0. Introduction

### 0.1. Applying settings

The effects of the [Guards and Notifications controls](../user_interface/settings_window.md). See the [Settings conversion record](../migration_reference/settings_conversion.md) for implementation and test evidence.

## 1. Guard settings

The Guards section applies edits only to the project of the selected Workspace. Opening the section rereads `.heidrun/config.json` so changes made outside the application show up. An invalid file stays untouched. The [Guard action definition](../glossary/guards.md#11-guard-action) and [Guard configuration and check order](../../architecture/guards.md#the-key-guards-of-the-file-heidrunconfigjson) describe which commands ask for confirmation or are forbidden.

Heidrun Code writes changes immediately and rereads the guards before the next command without waiting for the usual one-minute interval. Switches change the disabled list for that project alone. The first edit writes legacy `confirm` and `block` lists as `projectGuards`. Empty lists and an empty `guards` key are omitted. When both lists are present, `projectGuards` precedes `disabled`. A failed write reports an error in a short notice and restores the previous guard list and switch state.

Saving refuses a blank name, a name already used by a Project guard after ignoring case and surrounding spaces, and an empty condition. A successful **Save guard** closes the Guard window. A failed write keeps the window open. **Try a command** reports matching conditions. For a Built-in guard, it uses that guard's regular expression flags, so the match ignores case only if the expression has that flag.

**Change this guard** cancels the interrupted command before opening Settings. Editing the Guard does not resume the command. [Guard editing tests](../../../packages/apps/web_frontend/src/lib/guards_edit.test.ts) · [Guards section tests](../../../packages/apps/web_frontend/src/components/settings/SettingsGuardsSection.test.ts) · [Confirmation window tests](../../../packages/apps/web_frontend/src/components/DangerModal.test.ts).

## 2. Notification delivery

The notification kinds appear in this order.

1. A Pane is blocked.
2. A Pane asks a question.
3. A Pane finishes.
4. A Pane stays blocked for too long.
5. A coding agent's context is almost full.
6. Claude Code's quota is almost used.
7. A Workspace's monthly budget is almost used.
8. A watched pattern is found.
9. The summary of the day.

Each kind starts with **System notification** on, **Sound** off, and **Ping** selected. Heidrun Code keeps saved valid choices and restores the default for each missing or invalid field. The available macOS sounds are Basso, Blow, Bottle, Frog, Funk, Glass, Hero, Morse, Ping, Pop, Purr, Sosumi, Submarine, and Tink.

The threshold and timing settings still control when events occur. The notification rows control delivery. During quiet hours or when **System notification** for that kind is off, Heidrun Code suppresses both the notification and sound. When both switches are on, Heidrun Code plays the selected sound itself, independently of whether macOS displays the banner. The notification carries no sound of its own.

**Test** bypasses quiet hours and sends one real system notification if permitted. The test uses the sound only if **Sound** is on. Heidrun Code checks macOS notification permission and requests it if needed on the first permission check. The test uses the existing permission result on subsequent calls. [Delivery implementation](../../../packages/apps/web_frontend/src/lib/notify.ts) · [Notification channel request](https://github.com/heidrun-org/heidrun_code/issues/857).
