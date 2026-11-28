# Desktop startup and saved settings

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1162](https://github.com/heidrun-org/heidrun_code/issues/1162)

## 0. Introduction

### 0.1. State and startup

Window geometry, settings recovery, startup notices, and goat sound playback. See the [Window conversion record](../migration_reference/window_conversion.md) for evidence and implementation details.

## 1. Application identity and window state

[Heidrun Code and Heidrun Code Development](../../architecture/application_installations.md) have separate application identifiers, visible names, saved settings, window state, data folders, and Herdr sessions. Both source development and a standalone development build use the development identity, including an optimised build. Heidrun Code Development skips the installed data and Claude Code legacy migrations, does not refresh the globally installed Claude Code status-line script, and cannot replace that script through Settings. Follow the [approved application access instructions](../../../AGENTS.md#installed-heidrun-code-and-heidrun-code-development).

On first launch the main window opens in the middle of the screen at its configured size. On later launches Heidrun Code restores the position, size, and maximized or full screen state saved at quit. If the saved position is outside all connected screens, the window opens at the operating system's default position on a connected screen. Visibility is determined at startup. The window starts hidden and shows when the splash image is ready, or after the startup fallback if the frontend does not signal readiness. [Desktop window configuration](../../../packages/apps/desktop_tauri/tauri.conf.json) · [Window state and first show](../../../packages/apps/desktop_tauri/src/lib.rs).

## 2. Saved settings and recovery

Settings such as selected values, sidebar selection, expanded or closed panels, and sizes keep their last saved value. A missing setting or an invalid value uses the applicable default. Temporary editing modes and entered search text do not persist as settings.

Heidrun Code restores missing saved entries from the durable copy before loading the settings, gives existing web view entries priority, and updates the copy after changes. Installed Heidrun Code can recover data from its former web view storage when no durable copy exists. Heidrun Code Development keeps its own copy and does not read the former installed storage. Resetting all options requires clearing both the web view storage and the durable copy. [Settings recovery request](https://github.com/heidrun-org/heidrun/issues/772) · [Storage implementation](../migration_reference/window_conversion.md#22-startup-and-status-item-implementation).

## 3. Splash screen and missing programs

The splash screen stays up for three seconds after the main window appears. Clicking the splash screen dismisses it immediately, except for its separate sound button. The option `--no-splash-screen` opens directly into the application. Follow the [development launch instructions](../../architecture/application_installations.md#run-both-applications) when testing the window. [Splash screen](../../../packages/apps/web_frontend/src/components/SplashScreen.vue).

Heidrun Code leaves third-party installation to the developer. Herdr is required for terminals and ngrok is optional for Mobile access. Startup checks that both programs are available and reads the Herdr version with `herdr --version`. A readable version earlier than 0.9 triggers an update notice. An unreadable version alone does not trigger that notice. No ngrok version is required by the startup check.

Heidrun Code shows the notice on every start while Herdr is missing or too old. If Herdr is missing, **Continue** leads to the Offline screen. A missing ngrok appears in the startup notice only once. The **Mobile access** section continues to show that Mobile access needs ngrok. [Third-party installation request](https://github.com/heidrun-org/heidrun/issues/546) · [Startup program checks](../../../packages/apps/desktop_tauri/src/required_programs.rs) · [Notice selection](../../../packages/apps/web_frontend/src/lib/missing_programs.ts).

## 4. Goat sounds

**Enable goat sound** is off by default, including when the saved value is missing or invalid. The choice is saved and takes effect immediately in all open screens. Enabling the setting plays nothing by itself. Turning the setting off stops any bleat in progress.

Only direct clicks on the [sound controls](../user_interface/desktop_window.md#5-startup-notices-and-sound-controls) can trigger a bleat. On the empty Tab screen, the smiley plays a bleat only when the click restarts the laugh. The automatic laugh and clicks during a running laugh are silent. The controls stay visible when sound is off and clicks do not advance the shared sequence. When enabled, the three controls share the sequence of two alternating bleats. The next bleat stops the previous one. [Goat sound setting request](https://github.com/heidrun-org/heidrun/issues/620) · [Playback implementation](../../../packages/apps/web_frontend/src/lib/goat_sounds.ts).
