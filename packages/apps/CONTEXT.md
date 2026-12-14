# Directory Context: `/packages/apps`

## Purpose
The packages that produce the application Heidrun Code. Nothing else lives here.

## Key Exports & Entry Points
- `desktop_tauri/`: the macOS application, the Rust backend and the Tauri shell. See its own README.md.
- `web_frontend/`: the user interface, written with Vue 3 and TypeScript. The window of `desktop_tauri` displays it. See its own README.md.

## Rules
- Desktop colors, button states, and status appearances follow [the shared design rules](../../docs/symbio_spec/styling/index.md); `web_frontend/src/design` checks application styles in the normal frontend tests.
- The Separate Heidrun Code Dashboard window calls `Theme.followSharedPreferences()` to apply the shared appearance and Color theme through storage changes.
- Tab, split pane, and workspace creation use `NewPane` from `web_frontend/src/stores/new_pane.ts`; the keyboard shortcuts follow [the tab rules](../../docs/symbio_spec/user_interface/tabs.md).
- `desktop_tauri/src/application_profile.rs` selects installed or development resources from the compiled application identifier before the application starts workers.
- A package that only supports the application, such as a website or a library for the scripts, goes in `packages/auxiliary`, never here.
- A package that is only a tool for the developers of Heidrun Code goes in `packages/dev_tools`, never here.
- The package `desktop_tauri` builds the package `web_frontend` through the relative path `../web_frontend/dist`, so both packages stay in this folder.

- The desktop application saves fixed workspace folders by Herdr session and workspace identifier; the web frontend reads `workspace_folder` from enriched snapshots and never derives a workspace folder from a pane. For a workspace opened by `heidrun_code_ctrl`, the creation token `heidrun_workspace_folder` supplies the original folder once; later token changes cannot move the saved folder.

- A pane moves when the developer drags its header: `web_frontend/src/stores/pane_move.ts` owns the pointer events and calls `lib/pane_move.ts` for the four drop triangles and the Herdr steps; the rules are in [the pane move rules](../../docs/symbio_spec/user_interface/panes.md).

- The macro menu sets `macroEditor.selectedId`, `macroEditor.isFromProject`, and `macroEditor.isReadOnly` before opening the macro editor; a null selection creates a macro, and View opens the selected macro without editable fields or saving controls. See [the macro rules](../../docs/symbio_spec/glossary/macros.md).

- The file listing returns submodule folders separately from files and reads initialized submodules with their own ignore rules; the File explorer follows [the file rules](../../docs/symbio_spec/user_interface/files.md).

- The web frontend keeps raw Herdr snapshots for lifecycle tracking and applies completion-specific acknowledgements through `FinishedStatus` before publishing the displayed snapshot; pane, tab, workspace, and application indicators read that displayed snapshot.

## Background
- The folder `packages` was split into `apps` and `auxiliary` in [issue #120](https://github.com/heidrun-org/heidrun/issues/120).

- The left sidebar Git Log reads recent commits, commit details, and committed file changes from the selected Workspace through the read-only commands in `git_source_control.rs`. `GitLogAuthors` reads hosted avatars for the displayed commits through the shared hosting-service cache. The commit Information card uses the same folder tree as Source Control. See [Git Log sidebar section](../../docs/symbio_spec/user_interface/sidebars.md#4-git-log-sidebar-section).
