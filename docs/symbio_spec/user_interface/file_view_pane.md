# File view pane controls

- Created: 28 November 2026
- Last updated: 23 December 2026
- Status: Transferred rules with source evidence
- Related framing: [User Interface](README.md)
- Related issue: [issue 1149](https://github.com/heidrun-org/heidrun_code/issues/1149)

## 0. Introduction

### 0.1. Scope

These controls open and use a [File view pane](../glossary/workspaces_tabs_and_panes.md#14-file-view-pane) in the desktop application. The [File view pane behaviour](../behaviour/file_view_pane.md) gives the outcomes, and the [conversion record](../migration_reference/file_view_conversion.md) gives the source and evidence for the transfer.

## 1. Opening a file

The File view pane opens when the developer selects a file or finishes creating one with **New file** in the [File explorer section of Workspace Explorer](files.md#12-tree-rows). **Open the file** on a file row in the [Source control sidebar section](../glossary/sidebars.md#12-source-control-sidebar-section) or in the [Diff pane](../glossary/workspaces_tabs_and_panes.md#15-diff-pane) menu also opens a File view pane. A result in the [Search in files sidebar section](../glossary/sidebars.md#28-search-in-files-sidebar-section) opens the file at the result line. A link to another file in Markdown Preview also opens a File view pane. See [opening files and Markdown links](../behaviour/file_view_pane.md#1-opening-files-and-following-markdown-links).

### 1.1. Opening a project file by name

Command-P and **Open a project file…** in the command palette open a search box over the Panes. Type part of the file name or path. The letters can be separated as long as they appear in order. A slash advances the match to the next folder level. The arrow keys select a result. Enter or a click opens the file, and Escape or a click outside closes the search box. See [project selection for the search](../behaviour/file_view_pane.md#11-project-selection-and-requested-lines).

## 2. Pane header

A single header holds the file name, the short path, the file controls, and then, in the ordinary Tab layout, **Pin the pane**, **Split right**, **Split down**, **Zen Mode**, and **Close the pane**. The file name shows the absolute path on hover. Double-clicking the file name leaves the name in place. In a narrow header the short path shortens first, then the file name. The file controls keep their width. The File view pane has no Composition bar, and its header has no Composition bar button or Macro menu.

The file controls appear in this order.

1. **Save** appears while the file has unsaved changes.
2. **Preview** and **Raw** appear for Markdown and HTML files. The Markdown group is labeled **Markdown display** and its Preview tooltip reads “Preview: show the rendered text, with the front matter in a card”. The HTML group is labeled **HTML display** and its Preview tooltip reads “Preview: show the rendered web page”. Both groups use “Raw: show the file as it is” for Raw.
3. The **More actions** button shows three vertical dots and opens the file menu.

### 2.1. File menu and editor shortcuts

The menu contains **Search** when the editor is shown, followed by **Copy path**, **Show in Finder**, and **Open in VS Code**. A divider precedes **Wrap lines** and, for Markdown files, **Wrap at 80 columns**. Selecting a switch leaves the menu open. Enter or Space opens the menu from the button, and the arrow keys, Home, and End move between entries and switches. Escape and Tab close the menu. Escape returns keyboard focus to the menu button.

For images, **Show metadata** appears below the divider in place of text wrapping controls. Selecting **Show metadata** closes the menu and opens the **Image metadata** dialog. The dialog shows the file name above a divider, followed by **File details** with the image format, file size, and pixel dimensions when available. A divider precedes **Content Credentials (C2PA)** when that section is visible. **Close** or Escape returns to the image. See [image and video previews](../behaviour/file_view_pane.md#7-image-and-video-previews).

Command-F in the editor opens the same search panel as **Search**. Command-S in the editor saves changes, as does **Save** in the header. The editor leaves keyboard focus where it was when the file opens. Clicking the text gives the editor keyboard focus.

## 3. File content

The editor shows code and the source of Markdown and HTML files in Raw. The editor shows a **Read only** line above the text when the editing read fails but the file can still be displayed. An image shows its details above the picture. Audio and video files show the browser’s built-in playback controls. See [image and video previews](../behaviour/file_view_pane.md#7-image-and-video-previews) and [audio previews](../behaviour/file_view_pane.md#8-audio-previews). A PDF shows one page at a time. The toolbar offers **Fit to window** and **Fit to width**. For a document with multiple pages, the pane shows **Previous page**, **Next page**, and a page count. See [PDF previews](../behaviour/file_view_pane.md#9-pdf-previews). A read error takes the place of content that cannot be displayed. See [editability and saves](../behaviour/file_view_pane.md#2-editability-and-saves).

### 3.1. Markdown Preview

Markdown Preview renders the text across the width of the Pane. With **Wrap at 80 columns** on, the text stays in a centered column of about 80 characters. See [File view pane styling](../styling/panes_and_composition_bar.md#5-file-view-pane) for the Pane background and card appearance.

A [Front matter card](../glossary/workspaces_tabs_and_panes.md#24-front-matter-card) shows the text above the rendered body in a fixed-width font. It preserves indentation and line breaks, and long lines wrap. The opening and closing dashes of the Front matter do not appear in the card or as lines in the rendered text. See [Front matter and saved display choices](../behaviour/file_view_pane.md#3-front-matter-and-saved-display-choices).

### 3.2. HTML Preview

HTML Preview shows the rendered web page on a white background across the body of the Pane. A link to another file served by the preview opens in the frame. A link to a website outside the preview opens in the browser. See [HTML Preview behaviour](../behaviour/file_view_pane.md#5-html-preview).

### 3.3. Actions on selected lines

A bar under the end of the text selection shows the line or range, for example “lines 3–5”, and the buttons **Explain** and **Fix these lines**. The bar disappears when the selection is cleared or the text scrolls. See [asking a coding agent about selected lines](../behaviour/file_view_pane.md#6-asking-a-coding-agent-about-selected-lines).

## 4. Messages for changes on disk and unsaved edits

An automatic reload after a change shows **The file changed on disk** for three seconds. A conflict shows the same wording in a bar with **Load the new version** and **Keep my version**. A deletion shows **The file was deleted**. When the Pane still holds an editor version, the bar offers **Create it again with my version**. See [changes on disk](../behaviour/file_view_pane.md#4-changes-on-disk).

The close confirmation lists the number and names of affected files, asks “Close without saving?” and offers **Close without saving**. The quit confirmation lists the number and names of affected files and offers **Quit without saving**. See [closing with unsaved changes](../behaviour/file_view_pane.md#21-closing-with-unsaved-changes).
