# File view pane behaviour

- Created: 28 November 2026
- Last updated: 23 December 2026
- Status: Transferred rules with source evidence
- Related framing: [Behaviour](README.md)
- Related issue: [issue 1149](https://github.com/heidrun-org/heidrun_code/issues/1149)

## 0. Introduction

### 0.1. Scope

These rules cover opening, reading, editing, and saving a file in the [File view pane](../glossary/workspaces_tabs_and_panes.md#14-file-view-pane), where a terminal would normally appear. The File view pane took over file viewing and editing from the former Files window. See the [File view pane controls](../user_interface/file_view_pane.md), the [Files window removal request](https://github.com/heidrun-org/heidrun_code/issues/886), and the [conversion record](../migration_reference/file_view_conversion.md).

## 1. Opening files and following Markdown links

An action that opens a file in Heidrun Code focuses the existing [File view pane](../glossary/workspaces_tabs_and_panes.md#14-file-view-pane) for the same absolute file path, even when the Pane is in another Workspace. If the file is closed, the action creates and focuses a new [Tab](../glossary/workspaces_tabs_and_panes.md#22-tab) with one File view pane. The original Tab keeps its Pane layout and any unsaved edits. The new Tab belongs to the [Workspace](../glossary/workspaces_tabs_and_panes.md#11-workspace) specified by the action, such as the Workspace of the Diff pane, or to the selected Workspace. An action without an available Workspace asks the developer to select one. A failure to open the file through Herdr shows the error in a notification. [File tab reuse request](https://github.com/heidrun-org/heidrun_code/issues/1242) · [Focused file opening request](https://github.com/heidrun-org/heidrun_code/issues/1120)

### 1.1. Project selection and requested lines

The search by file name uses the project of the selected Pane, or the repository of the selected Workspace when there is no selected Pane. If neither is available, Heidrun Code shows a message. An action that supplies a line number places the editor cursor on that line and centers the line when the editor is shown. Repeating a request for the same line still takes the developer to that line. [Project file search and line opening request](https://github.com/heidrun-org/heidrun_code/issues/898)

### 1.2. Markdown links

An HTTP or HTTPS link opens in the browser. A link to a heading in the current file scrolls the Pane to that heading. An anchor without a matching heading or named target leaves the scroll position where it is. A link to another file starts from the current file’s folder for a relative path, or from the project root for a path starting with a slash. The target file follows the same Tab reuse rules. A heading anchor follows GitHub heading names, and a line anchor such as `#L42` requests line 42 in the target editor. Other kinds of links, such as email links, open nothing. [Markdown link request](https://github.com/heidrun-org/heidrun_code/issues/928) · [Focused file opening request](https://github.com/heidrun-org/heidrun_code/issues/1120)

## 2. Editability and saves

Eligible text can be edited as soon as the editor has keyboard focus. Code and Markdown or HTML in Raw can be edited. Rendered previews, images, and videos are read-only. The editing read accepts text encoded in UTF-8 up to 5 mebibytes. When the editing read rejects a file, for example because its contents are binary, the Pane shows a read-only reason if the fallback read can display the file, or an error if it cannot. Writes inside `.git` are refused. See the [review of the earlier read-only wording and Git file scope](../migration_reference/file_view_conversion.md#4-review). [In-place editing request](https://github.com/heidrun-org/heidrun_code/issues/899)

Edits stay in the Pane until saved. A save checks the expected file contents using a fingerprint, which is a value calculated from the contents. If the file on disk still matches, the save writes the new contents and keeps existing file permissions. An ordinary replacement is written to a temporary file beside the original and renamed over the original as one operation. A file with multiple hard links is written in place to keep those links. A successful save reports the file name followed by “saved” and removes **Save** when there are no more unsaved changes. A save that finds a different version on disk writes nothing and shows a conflict. See [changes on disk](#4-changes-on-disk).

### 2.1. Closing with unsaved changes

The Pane close button, Command-W twice, closing the Tab, and closing the Workspace ask before discarding affected unsaved edits. Cancelling keeps the Pane and its changes. Heidrun Code also asks before quitting through Command-Q or closing its window if any File view pane has unsaved changes.

Unsaved edits survive redrawing a Pane, for example when entering or leaving Zen Mode. They are discarded when Herdr closes the underlying Pane. Opening another file follows the [file opening rules](#1-opening-files-and-following-markdown-links), so existing edits stay with the original Pane.

## 3. Front matter and saved display choices

A non-empty [Front matter](../glossary/workspaces_tabs_and_panes.md#23-front-matter) block appears in its card in Markdown Preview. The text is displayed as written, including malformed fields, and the remaining text is rendered as Markdown. If there is no opening block, the block is empty, or its closing line is missing, the whole file is rendered without a card. In Raw the editor shows the complete file without a card.

Heidrun Code reads the file when the Pane opens, when the Pane is assigned a different file, and when switching between Preview and Raw. Preview and Raw share one saved choice across Markdown and HTML, with Preview as the default. **Wrap lines** saves the editor’s line-wrapping choice. **Wrap at 80 columns** saves the separate Markdown width choice, also used when viewing a rendered skill file. Both wrapping settings are off by default. **Copy path** copies the project-relative path. Hold Option to copy the absolute path.

## 4. Changes on disk

Heidrun Code watches the file’s folder and checks the file 150 milliseconds after the last event in a series of changes. Watching the folder lets the Pane notice saves that replace the file by renaming another file over it. The watch stops when the Pane closes or shows a different file. Each drawing of a Pane has its own watch, so redrawing the Pane leaves the new watch active. [Changes on disk request](https://github.com/heidrun-org/heidrun_code/issues/931)

Code, rendered Markdown, and images with no unsaved changes reload automatically at the same scroll position when their contents change. Saving in the Pane does not trigger the change-on-disk message for that save. Markdown Preview shows the unsaved Markdown text from Raw. An external change detected while there are unsaved edits preserves those edits and shows the conflict in the editor and in Markdown Preview.

**Load the new version** reads the disk version and discards unsaved edits. **Keep my version** dismisses the conflict and keeps the editor version. The next save can replace the disk version shown in the conflict, subject to another fingerprint check. Deleting a file leaves the previous content visible. **Create it again with my version** can write the editor version back if the file is still missing.

## 5. HTML Preview

Preview is available for `.html` and `.htm` files in a project known to Heidrun Code. The rendered page reads the saved file from disk, including local images, style sheets, scripts, and data. The preview has a local web address, so module scripts, requests for nearby files from scripts, and browser storage work. Unsaved HTML edits stay in Raw. [HTML preview request](https://github.com/heidrun-org/heidrun_code/issues/925) · [Local web server request](https://github.com/heidrun-org/heidrun_code/issues/930)

The preview runs in a restricted frame with a web origin separate from the application window. Scripts can run without access to the parent window or desktop commands. The frame cannot open a new window or submit a form. The local server starts with the first preview and stops after the last preview closes. Switching to Raw, changing the file shown in the Pane, or closing the Pane ends that preview. See [HTML Preview implementation and evidence](../migration_reference/file_view_conversion.md#23-html-preview-service-and-isolation).

## 6. Asking a coding agent about selected lines

**Explain** and **Fix these lines** prepare a prompt for the coding agent in the same Tab that last had keyboard focus, or for the first coding agent in that Tab when none has focus history. Heidrun Code includes the project-relative path, line numbers, selected text in a code block, and the corresponding request, “Explain this code to me.” or “Fix these lines (explain what was wrong).” The coding agent’s Pane becomes selected. The developer can edit the prompt before sending it because Heidrun Code has only inserted the text. When the Tab contains no coding agent, Heidrun Code shows a notification and inserts nothing. [Selected-lines request](https://github.com/heidrun-org/heidrun_code/issues/901)

## 7. Image and video previews

The File view pane fits an entire image within the available width and height while preserving its proportions as the Pane changes size. The Pane shows the file name without its folder path and the original dimensions of images made of pixels. When available, embedded camera information and capture time appear with the image details.

**Show metadata** opens a read-only view over the image preview. The view shows the file size, image format, and pixel dimensions when available. Depending on the format and the information stored, the view also shows camera and capture details, descriptive information and credits, colour profile details, and PNG text fields. A message explains when embedded metadata is absent, unavailable for the format, or unreadable. The image preview stays open. [Image metadata request](https://github.com/heidrun-org/heidrun_code/issues/1253)

When a JPEG, PNG, or WebP image contains Content Credentials (C2PA), the **Image metadata** dialog shows the active record and its local validation result. The dialog shows the title, software, signer, certificate issuer, signature time, and declared actions when those fields are available. Reading uses the image in the preview and does not fetch remote credentials. If the credentials cannot be read, the dialog reports that separately and still displays any other readable metadata.

The browser’s built-in video player plays supported video files with controls for playing, pausing, seeking, and changing volume. The local preview address for a selected video can read only that file. A file that the browser cannot display or play shows a message in the Pane. [Image and video preview request](https://github.com/heidrun-org/heidrun_code/issues/1240)

## 8. Audio previews

The File view pane plays MP3, WAV, and audio-only WebM files in an audio player with controls for playing, pausing, moving to a different position, and changing volume. Playback starts when the developer presses Play. The local preview address can read only the selected audio file. If playback fails, the Pane shows a message. [Audio playback request](https://github.com/heidrun-org/heidrun_code/issues/1284)

## 9. PDF previews

Opening a PDF in the File view pane displays the document locally in a read-only preview. **Fit to window** is the default and fits the entire page inside the available preview area while keeping its proportions. **Fit to width** fits the page to the available width and lets the developer scroll vertically. For a document with multiple pages, the developer can move to the previous or next page and see the current page number and total page count. While focus is in the PDF viewer, the Left Arrow moves to the previous page and the Right Arrow moves to the next page. The pane displays an error if the document cannot be read or rendered, including when the file exceeds the 64 mebibyte preview limit. [PDF viewer request](https://github.com/heidrun-org/heidrun_code/issues/1286)
