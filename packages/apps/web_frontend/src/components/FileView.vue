<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { invoke } from "@tauri-apps/api/core";
import { listen, type UnlistenFn } from "@tauri-apps/api/event";
import { openUrl, revealItemInDir } from "@tauri-apps/plugin-opener";
import { writeText } from "@tauri-apps/plugin-clipboard-manager";
import CodeEditor from "./CodeEditor.vue";
import PdfPreview from './PdfPreview.vue';
import FileViewMenu from "./FileViewMenu.vue";
import { FileViewLabel } from "../lib/file_view_label";
import { ImageMetadata } from "../lib/image_metadata";
import { FrontMatter } from "../lib/front_matter";
import { HtmlPreview } from "../lib/html_preview";
import { isMarkdown, renderMarkdown } from "../lib/markdown";
import { MarkdownLinks } from "../lib/markdown_links";
import { isImage } from "../stores/files";
import { fileViewEdits, FileViewEditState } from "../stores/file_view_edit_state";
import { FileViewEdits } from "../stores/file_view_edits";
import { fileViewAnchorRequests, fileViewLineRequests, FileViewPanes } from "../stores/file_view_panes";
import { FileViewAgentPrompt, type FileViewAgentRequest } from "../stores/file_view_agent_prompt";
import { toast } from "../stores/session";
import type { EditorSelection } from "../lib/editor";
import { settings } from "../stores/settings";
import { codeThemeClass } from "../stores/theme";
import type { AgentInfo } from "../lib/types";
import { locale, t } from "../i18n/index";

// The body of a file view pane: the file of the label of the pane. The developer types in a text file at once, and saves it
// with ⌘S or with the button "Save", which shows only while the file has unsaved changes. An image, a Markdown preview, and a
// file that cannot be edited (binary, too large, not UTF-8) stay read only. An HTML file in Preview is shown as a web page in
// a sandboxed frame, served by a small web server of the desktop application on the loopback address, so the page has its own
// web origin, loads the files next to it, and cannot reach the Tauri commands. The selected lines can go to the coding agent of
// the tab, to explain them or to fix them. The controls of the pane are written here, because they work on the state of the
// file, and they are shown in the header of the pane: the header gives the element `controlsHost`, and the controls are
// teleported into it. The backend watches the file, and the pane shows the new content when the file changes on the disk.
// Issues: https://github.com/heidrun-org/heidrun/issues/714, https://github.com/heidrun-org/heidrun/issues/784,
// https://github.com/heidrun-org/heidrun_code/issues/898, https://github.com/heidrun-org/heidrun_code/issues/899, and
// https://github.com/heidrun-org/heidrun_code/issues/901, https://github.com/heidrun-org/heidrun_code/issues/925,
// https://github.com/heidrun-org/heidrun_code/issues/930, and https://github.com/heidrun-org/heidrun_code/issues/931
const props = defineProps<{
  pane: AgentInfo;
  /** The element of the header of the pane that holds the controls, or null while the header is not drawn yet. */
  controlsHost: HTMLElement | null;
}>();

/** The project of the file and the path inside it, as the backend resolves them. */
type FileLocation = { root: string; path: string };
/** The fingerprint of a file on the disk now, or null when the file is gone. */
type FileStamp = { hash: string | null };
type FileImage = { url: string; camera: string | null; capturedAt: string | null };
/** The active Content Credentials record read from the preview bytes. */
type ImageProvenance = {
  /** The result of validating the credentials locally. */
  validation: 'Invalid' | 'Valid' | 'Trusted';
  /** The title declared in the credentials. */
  title: string | null;
  /** The application that wrote the credentials. */
  software: string | null;
  /** The certificate's named signer. */
  signer: string | null;
  /** The certificate's issuing authority. */
  issuer: string | null;
  /** The reported signature timestamp. */
  signedAt: string | null;
  /** The declared actions and their source types when present. */
  actions: string[];
};
type PreviewOpening = { key: string; address: string };

const absolutePath = computed(() => FileViewLabel.parse(props.pane.label));
const isMarkdownFile = computed(() => isMarkdown(absolutePath.value));
const fileName = computed(() => absolutePath.value?.split('/').pop() ?? '');
const isPdfFile = computed(() => /\.pdf$/i.test(fileName.value));
const pdfRevision = ref(0);
const isAudioFile = computed(() => /\.(mp3|wav)$/i.test(fileName.value));
const isWebmFile = computed(() => /\.webm$/i.test(fileName.value));
const isVideoFile = computed(() => /\.(mp4|m4v|mov|ogv)$/i.test(fileName.value));
const isHtmlFile = computed(() => HtmlPreview.isHtml(absolutePath.value));
/** A Markdown file and an HTML file have the buttons "Preview" and "Raw" (issue #925). */
const hasPreview = computed(() => isMarkdownFile.value || isHtmlFile.value);
const isPreview = computed(() => hasPreview.value && settings.filesMdRead);
const location = ref<FileLocation | null>(null);
const text = ref("");
const rendered = ref("");
/** The front matter block of a Markdown file in Preview mode, shown in a card above the rendered text, or null. */
const frontMatter = ref<string | null>(null);
const image = ref<FileImage | null>(null);
const imageDimensions = ref('');
const metadataDialog = ref<HTMLDialogElement | null>(null);
const metadataTitleId = useId();
const isMetadataOpen = ref(false);
const metadataGroups = ref<Awaited<ReturnType<typeof ImageMetadata.read>>>([]);
const metadataStatus = ref<'loading' | 'ready' | 'unavailable' | 'unsupported'>('loading');
const provenance = ref<ImageProvenance | null>(null);
const isProvenanceUnavailable = ref(false);
const imageMime = computed(() => image.value?.url.split(';', 1)[0].slice('data:'.length) ?? '');
const imageFormat = computed(() => imageMime.value.slice('image/'.length)
  .replace('x-icon', 'ico').replace('svg+xml', 'svg').toUpperCase());
const provenanceFields = computed(() => Object.entries({
  title: provenance.value?.title,
  software: provenance.value?.software,
  signer: provenance.value?.signer,
  issuer: provenance.value?.issuer,
  signedAt: provenance.value?.signedAt,
}).filter(([, value]) => value !== null && value !== undefined && value.trim() !== ''));
const imageBytes = computed(() => image.value?.url.split(',', 2)[1] ?? '');
const imageSize = computed(() => {
  const encoded = imageBytes.value;
  const padding = encoded.endsWith('==') ? 2 : Number(encoded.endsWith('='));
  return Math.floor(encoded.length * 3 / 4) - padding;
});

async function showImageMetadata() {
  isMetadataOpen.value = true;
  await nextTick();
  if (isMetadataOpen.value) {
    metadataDialog.value?.showModal();
  }
}

watch([isMetadataOpen, image], async ([isOpen, fileImage], _, onCleanup) => {
  if (isOpen === false || fileImage === null) {
    return;
  }
  metadataGroups.value = [];
  provenance.value = null;
  isProvenanceUnavailable.value = false;
  if (['SVG', 'ICO', 'BMP', 'GIF'].includes(imageFormat.value)) {
    metadataStatus.value = 'unsupported';
    return;
  }

  metadataStatus.value = 'loading';
  const controller = new AbortController();
  onCleanup(() => controller.abort());
  const encodedImage = imageBytes.value;
  const [metadataResult, provenanceResult] = await Promise.allSettled([
    ImageMetadata.read(encodedImage),
    invoke<ImageProvenance | null>('fileImageProvenance', {
      imageFormat: imageMime.value,
      encodedImage,
    }),
  ]);
  if (controller.signal.aborted) {
    return;
  }
  if (metadataResult.status === 'fulfilled') {
    metadataGroups.value = metadataResult.value;
  }
  if (provenanceResult.status === 'fulfilled') {
    provenance.value = provenanceResult.value;
  }
  isProvenanceUnavailable.value = provenanceResult.status === 'rejected';
  metadataStatus.value = metadataResult.status === 'fulfilled' ? 'ready' : 'unavailable';
});

const isMediaFile = computed(() => isAudioFile.value || isVideoFile.value || isWebmFile.value);
const isAudioOnlyWebm = ref(false);
const isAudioPlayer = computed(() => isAudioFile.value || isAudioOnlyWebm.value);
const mediaAddress = ref('');
const mediaRevision = ref(0);
const mediaFailed = ref(false);
const imageDetails = computed(() => [
  fileName.value,
  imageDimensions.value,
  image.value?.camera,
  image.value?.capturedAt,
].filter(Boolean).join(' · '));

function readVideoDimensions(event: Event) {
  const video = event.currentTarget;
  if (isWebmFile.value && video instanceof HTMLVideoElement && video.videoWidth === 0 && video.videoHeight === 0) {
    isAudioOnlyWebm.value = true;
  }
}

function readImageDimensions(event: Event) {
  // A vector image has no fixed pixel resolution. WebKit can report its displayed size as naturalWidth.
  if (image.value?.url.startsWith('data:image/svg+xml;')) {
    return;
  }
  const element = event.currentTarget as HTMLImageElement;
  imageDimensions.value = element.naturalWidth > 0 && element.naturalHeight > 0
    ? `${element.naturalWidth} × ${element.naturalHeight}`
    : '';
}
/** The address of the HTML file in Preview, `http://127.0.0.1:<port>/<secret key>/<path>`, or an empty text. */
const htmlAddress = ref("");
/** The secret key of the open HTML or media preview, which the desktop application forgets when the preview closes, or null. */
let previewKey: string | null = null;
const htmlFrame = ref<HTMLIFrameElement | null>(null);
const error = ref("");
const isLoading = ref(false);
/** True when the file of a pane with no edit (a preview, an image, a read only file) was deleted on the disk. */
const isDeleted = ref(false);
/** True for a few seconds after the pane read the new content of a file that changed on the disk (issue #931). */
const isChangedOnDisk = ref(false);
const editor = ref<InstanceType<typeof CodeEditor> | null>(null);
/** "preview" or "raw": the display of a Markdown file or of an HTML file, saved in the setting `filesMdRead`. */
const markdownMode = computed({
  get: () => (settings.filesMdRead ? "preview" : "raw"),
  set: (mode: string) => {
    settings.filesMdRead = mode === "preview";
  },
});
const markdownModeName = `file-view-markdown-mode-${useId()}`;
/** The Markdown preview uses the whole width of the pane, or a column of about 80 characters (issue 897). */
const markdownWidthClass = computed(() => (settings.markdownWrapAt80Columns ? "wrap-at-80-columns" : "full"));
const isCodeShown = computed(() => isLoading.value === false && isPdfFile.value === false && error.value === "" && image.value === null && mediaAddress.value === '' && isPreview.value === false);
/** The reason why the file cannot be edited, for example a binary file, or an empty text when it can be edited. */
const readOnlyReason = ref("");
/** The edit of the pane, when the file of the pane can be edited and is shown as code. */
const edit = computed(() => {
  const current = fileViewEdits[props.pane.pane_id];
  if (current === undefined || location.value === null || current.path !== location.value.path || current.root !== location.value.root) {
    return null;
  }
  return current;
});
const isEditable = computed(() => isCodeShown.value && edit.value !== null);
const isDirty = computed(() => edit.value !== null && FileViewEditState.isDirty(props.pane.pane_id));
/** The line that the pane must show, from a file name in a terminal or from a search result (issue #898). */
const lineRequest = computed(() => (absolutePath.value === null ? null : fileViewLineRequests[absolutePath.value] ?? null));
/** The selected lines of the editor, with the place of the bar of actions in the body of the pane, or null. */
const selection = ref<{ fromLine: number; toLine: number; text: string; left: number; top: number } | null>(null);
const body = ref<HTMLElement>();
const markdownArticle = ref<HTMLElement>();
let sequence = 0;

// An answer that comes after the path or the mode changed again is dropped.
async function load() {
  const mine = ++sequence;
  text.value = "";
  rendered.value = "";
  frontMatter.value = null;
  metadataDialog.value?.close();
  isMetadataOpen.value = false;
  image.value = null;
  imageDimensions.value = '';
  mediaAddress.value = '';
  isAudioOnlyWebm.value = false;
  mediaRevision.value = 0;
  mediaFailed.value = false;
  htmlAddress.value = "";
  closePreview();
  error.value = "";
  isDeleted.value = false;
  isChangedOnDisk.value = false;
  readOnlyReason.value = "";
  selection.value = null;
  location.value = null;
  const path = absolutePath.value;
  if (path === null) {
    return;
  }
  isLoading.value = true;
  try {
    // The file view pane shows only a file that the developer chose to open, so a file outside the project opens too (issue #956).
    const resolved = await invoke<FileLocation>("files_resolve", { cwd: props.pane.cwd || props.pane.foreground_cwd, path, allowOutside: true });
    if (mine !== sequence) {
      return;
    }
    location.value = resolved;
    if (isPdfFile.value) {
      return;
    }
    if (isImage(resolved.path)) {
      const fileImage = await invoke<FileImage>('file_image', resolved);
      if (mine === sequence) {
        image.value = fileImage;
      }
      return;
    }
    if (isMediaFile.value || (isPreview.value && isHtmlFile.value)) {
      const opening = isMediaFile.value
        ? await invoke<PreviewOpening>('mediaPreviewOpen', resolved)
        : await invoke<PreviewOpening>('html_preview_open', { root: resolved.root });
      if (mine !== sequence) {
        void invoke("html_preview_close", { key: opening.key }).catch(() => {});
        return;
      }
      previewKey = opening.key;
      const address = HtmlPreview.fileAddress(opening.address, resolved.path);
      if (isMediaFile.value) {
        mediaAddress.value = address;
      } else {
        htmlAddress.value = address;
      }
      return;
    }
    if (isPreview.value) {
      // Unsaved changes of the same file show in the preview too.
      const kept = fileViewEdits[props.pane.pane_id];
      const isKept = kept !== undefined && kept.root === resolved.root && kept.path === resolved.path;
      const content = isKept ? kept.current : await invoke<string>("git_file", { root: resolved.root, path: resolved.path, rev: null });
      if (mine !== sequence) {
        return;
      }
      const split = FrontMatter.split(content.replace(/\n$/, ""));
      frontMatter.value = split.frontMatter;
      rendered.value = renderMarkdown(split.body);
      return;
    }
    try {
      await FileViewEdits.load(props.pane.pane_id, resolved.root, resolved.path);
      return;
    } catch (editError) {
      if (mine !== sequence) {
        return;
      }
      readOnlyReason.value = String(editError);
    }
    const content = (await invoke<string>("git_file", { root: resolved.root, path: resolved.path, rev: null })).replace(/\n$/, "");
    if (mine === sequence) {
      text.value = content;
    }
  } catch (e) {
    if (mine === sequence) {
      error.value = String(e);
    }
  } finally {
    if (mine === sequence) {
      isLoading.value = false;
    }
  }
}
watch([absolutePath, isPreview], load, { immediate: true });

// A link of another Markdown preview asked for a heading of this file: the preview shows it once the text is rendered (issue #928).
watch(
  [rendered, isLoading, () => (absolutePath.value === null ? undefined : fileViewAnchorRequests[absolutePath.value])],
  async () => {
    const path = absolutePath.value;
    if (path === null || isLoading.value === true || rendered.value === "") {
      return;
    }
    const anchor = fileViewAnchorRequests[path];
    if (anchor === undefined) {
      return;
    }
    delete fileViewAnchorRequests[path];
    await nextTick();
    scrollToAnchor(anchor);
  },
  { flush: "post" },
);

// A line asked again for the file that the pane shows already: the editor goes to it.
watch(
  () => lineRequest.value?.sequence,
  () => {
    if (lineRequest.value !== null) {
      editor.value?.goToLine(lineRequest.value.line);
    }
  },
);

// The backend watches the file of the pane, and says when it changes on the disk: a coding agent may write it (issue #931).
const watchId = FileViewEdits.newWatchId();
const watchedFile = computed(() => (location.value === null ? null : `${location.value.root}\n${location.value.path}`));
watch(watchedFile, () => {
  if (location.value === null) {
    void invoke("file_watch_stop", { watchId }).catch(() => {});
    return;
  }
  void invoke("file_watch_start", { watchId, root: location.value.root, path: location.value.path }).catch(() => {});
});
let unlistenFileChanged: UnlistenFn | null = null;
let isUnmounted = false;
let fileChangedTimer = 0;
let changedOnDiskTimer = 0;
onMounted(async () => {
  const unlisten = await listen<{ watchId: string }>("file-changed", (event) => {
    if (event.payload.watchId !== watchId) {
      return;
    }
    // One write gives several events: the pane looks at the disk once, when they stop.
    window.clearTimeout(fileChangedTimer);
    fileChangedTimer = window.setTimeout(() => void onFileChanged(), 150);
  });
  if (isUnmounted) {
    unlisten();
    return;
  }
  unlistenFileChanged = unlisten;
});
onBeforeUnmount(() => {
  isUnmounted = true;
  unlistenFileChanged?.();
  window.clearTimeout(fileChangedTimer);
  window.clearTimeout(changedOnDiskTimer);
  void invoke("file_watch_stop", { watchId }).catch(() => {});
});

// A file without unsaved changes shows the new content, at the same place, with a short message. A file with unsaved
// changes keeps the text of the developer and shows the conflict. A save of the pane shows nothing, because the disk
// holds the fingerprint of the save.
async function onFileChanged() {
  const resolved = location.value;
  if (resolved === null || isLoading.value) {
    return;
  }
  if (isPdfFile.value) {
    pdfRevision.value++;
    showChangedOnDisk(true);
    return;
  }
  if (mediaAddress.value !== '') {
    // Reload through the media player without reading or hashing the whole file.
    mediaFailed.value = false;
    isAudioOnlyWebm.value = false;
    mediaRevision.value++;
    showChangedOnDisk(true);
    return;
  }
  let isChanged = false;
  if (edit.value !== null) {
    isChanged = (await FileViewEdits.check(props.pane.pane_id)) === "reloaded";
    if (isPreview.value === false) {
      showChangedOnDisk(isChanged);
      return;
    }
  } else {
    const stamp = await invoke<FileStamp>('file_stat', resolved).catch(() => null);
    if (stamp === null) {
      return;
    }
    isDeleted.value = stamp.hash === null;
    if (isDeleted.value) {
      return;
    }
  }
  showChangedOnDisk((await refresh()) || isChanged);
}

// Reads the content again without the state "Loading…", so the pane keeps its content and its scroll position. An edit
// is read by `FileViewEdits.check`. An answer that comes after a new load is dropped.
async function refresh(): Promise<boolean> {
  const resolved = location.value;
  const mine = sequence;
  if (resolved === null) {
    return false;
  }
  const scrollTop = body.value?.scrollTop ?? 0;
  try {
    if (image.value !== null) {
      const fileImage = await invoke<FileImage>('file_image', resolved);
      if (mine !== sequence || fileImage.url === image.value?.url) {
        return false;
      }
      imageDimensions.value = '';
      mediaFailed.value = false;
      image.value = fileImage;
    } else if (isPreview.value) {
      const kept = edit.value;
      const content = kept !== null ? kept.current : await invoke<string>("git_file", { root: resolved.root, path: resolved.path, rev: null });
      const split = FrontMatter.split(content.replace(/\n$/, ""));
      const html = renderMarkdown(split.body);
      if (mine !== sequence || (html === rendered.value && split.frontMatter === frontMatter.value)) {
        return false;
      }
      frontMatter.value = split.frontMatter;
      rendered.value = html;
    } else if (edit.value === null) {
      const content = (await invoke<string>("git_file", { root: resolved.root, path: resolved.path, rev: null })).replace(/\n$/, "");
      if (mine !== sequence || content === text.value) {
        return false;
      }
      text.value = content;
    } else {
      return false;
    }
  } catch {
    return false;
  }
  await nextTick();
  if (body.value !== undefined) {
    body.value.scrollTop = scrollTop;
  }
  return true;
}

function showChangedOnDisk(isChanged: boolean) {
  if (isChanged === false) {
    return;
  }
  isChangedOnDisk.value = true;
  window.clearTimeout(changedOnDiskTimer);
  changedOnDiskTimer = window.setTimeout(() => {
    isChangedOnDisk.value = false;
  }, 3000);
}

// A click on a link to a web site in the HTML preview comes as a message of the frame, and opens in the browser.
function onFrameMessage(event: MessageEvent) {
  if (htmlFrame.value === null || event.source !== htmlFrame.value.contentWindow) {
    return;
  }
  const url = HtmlPreview.openUrlOf(event.data);
  if (url !== null) {
    openUrl(url).catch(() => {});
  }
}
onMounted(() => window.addEventListener("message", onFrameMessage));
onBeforeUnmount(() => window.removeEventListener("message", onFrameMessage));

// The desktop application stops its web server when the last preview closes.
function closePreview() {
  if (previewKey === null) {
    return;
  }
  void invoke("html_preview_close", { key: previewKey }).catch(() => {});
  previewKey = null;
}
// A preview that is still opening when the pane closes is dropped too.
onBeforeUnmount(() => {
  sequence++;
  closePreview();
});

function onEditorChange(newText: string) {
  if (edit.value !== null) {
    edit.value.current = newText;
  }
}
function save(isOverwrite = false) {
  if (edit.value !== null) {
    void FileViewEdits.save(props.pane.pane_id, isOverwrite);
  }
}
async function reloadFromDisk() {
  await FileViewEdits.reload(props.pane.pane_id);
  if (isPreview.value) {
    await refresh();
  }
}
function keepMine() {
  FileViewEdits.keepMine(props.pane.pane_id);
}

// The bar of actions on the selected lines sits under the end of the selection, inside the body of the pane.
function onEditorSelection(editorSelection: EditorSelection | null) {
  const box = body.value?.getBoundingClientRect();
  if (editorSelection === null || box === undefined) {
    selection.value = null;
    return;
  }
  selection.value = {
    fromLine: editorSelection.fromLine,
    toLine: editorSelection.toLine,
    text: editorSelection.text,
    left: Math.max(8, Math.min(editorSelection.left - box.left, box.width - 330)),
    top: editorSelection.bottom - box.top + 6,
  };
}
async function askCodingAgent(request: FileViewAgentRequest) {
  const current = selection.value;
  if (current === null || location.value === null) {
    return;
  }
  const isWritten = await FileViewAgentPrompt.ask(props.pane, { path: location.value.path, fromLine: current.fromLine, toLine: current.toLine, text: current.text }, request);
  if (isWritten) {
    selection.value = null;
  }
}

async function copyPath(isAbsolute: boolean) {
  const path = isAbsolute ? absolutePath.value : location.value?.path;
  if (path === null || path === undefined) {
    return;
  }
  await writeText(path).catch(() => {});
  toast(t("fileView.copied", { path }));
}
function showInFinder() {
  if (absolutePath.value !== null) {
    revealItemInDir(absolutePath.value).catch((e) => toast(String(e)));
  }
}
async function openInVisualStudioCode() {
  if (location.value === null) {
    return;
  }
  await invoke("file_open_external", { root: location.value.root, path: location.value.path }).catch((e) => toast(String(e)));
}
// A web link of the rendered Markdown opens in the browser. A link to a heading shows the heading, and a link to a file of the
// disk opens the file in this pane, as a browser follows a link (issue #928).
function onMarkdownClick(event: MouseEvent) {
  const linkElement = (event.target as HTMLElement).closest("a");
  if (linkElement === null) {
    return;
  }
  event.preventDefault();
  const path = absolutePath.value;
  if (path === null || location.value === null) {
    return;
  }
  const target = MarkdownLinks.resolve(linkElement.getAttribute("href") ?? "", path, location.value.root);
  if (target === null) {
    return;
  }
  if (target.kind === "web") {
    openUrl(target.url).catch(() => {});
    return;
  }
  if (target.kind === "heading") {
    scrollToAnchor(target.anchor);
    return;
  }
  if (target.absolutePath === path) {
    if (target.anchor !== null) {
      scrollToAnchor(target.anchor);
    }
    return;
  }
  const line = target.anchor === null ? null : MarkdownLinks.lineOfAnchor(target.anchor);
  void FileViewPanes.open(target.absolutePath, line, line === null ? target.anchor : null);
}
// The heading of an anchor goes to the top of the pane. An anchor with no heading leaves the text where it is. Only the body
// of the pane scrolls: `scrollIntoView` also moved the window by one pixel.
function scrollToAnchor(anchor: string) {
  if (markdownArticle.value === undefined || body.value === undefined) {
    return;
  }
  const element = MarkdownLinks.findAnchor(markdownArticle.value, anchor);
  if (element !== null) {
    body.value.scrollTop += element.getBoundingClientRect().top - body.value.getBoundingClientRect().top;
  }
}
</script>

<template>
  <div class="file-view">
    <Teleport v-if="controlsHost !== null" :to="controlsHost">
      <button
        v-if="isDirty"
        type="button"
        class="btn small theme-primary text-nowrap"
        data-action="save"
        :disabled="edit?.isSaving === true"
        :title="t('fileView.saveTitle')"
        @click="save()"
      >
        {{ t("fileView.save") }}
      </button>
      <div
        v-if="hasPreview"
        class="btn-group btn-group-sm"
        role="group"
        :aria-label="isHtmlFile ? t('fileView.htmlLabel') : t('fileView.markdownLabel')"
      >
        <label class="btn small btn-check btn-outline theme-secondary" :title="isHtmlFile ? t('fileView.previewHtmlTitle') : t('fileView.previewTitle')">
          <input v-model="markdownMode" type="radio" :name="markdownModeName" autocomplete="off" value="preview" />
          {{ t("fileView.preview") }}
        </label>
        <label class="btn small btn-check btn-outline theme-secondary" :title="t('fileView.rawTitle')">
          <input v-model="markdownMode" type="radio" :name="markdownModeName" autocomplete="off" value="raw" />
          {{ t("fileView.raw") }}
        </label>
      </div>
      <FileViewMenu
        :is-search-shown="isCodeShown"
        @search="editor?.openSearch()"
        @copy-path="copyPath"
        @show-in-finder="showInFinder"
        @open-in-visual-studio-code="openInVisualStudioCode"
      >
        <template #options="{ choose }">
          <button
            v-if="image !== null"
            type="button"
            class="menu-item"
            role="menuitem"
            data-action="show-metadata"
            @click="choose(showImageMetadata)"
          >
            {{ t('fileView.metadata.show') }}
          </button>
          <template v-else>
            <button
              type="button"
              class="menu-item d-flex align-items-center gap-2"
              role="menuitemcheckbox"
              :aria-checked="settings.codeWrap"
              data-action="wrap-lines"
              @click="settings.codeWrap = !settings.codeWrap"
            >
              <span class="switch pe-none"><input type="checkbox" tabindex="-1" aria-hidden="true" :checked="settings.codeWrap" /></span>
              {{ t("fileView.wrap") }}
            </button>
            <button
              v-if="isMarkdownFile"
              type="button"
              class="menu-item d-flex align-items-center gap-2"
              role="menuitemcheckbox"
              :aria-checked="settings.markdownWrapAt80Columns"
              data-action="wrap-at-80-columns"
              @click="settings.markdownWrapAt80Columns = !settings.markdownWrapAt80Columns"
            >
              <span class="switch pe-none">
                <input type="checkbox" tabindex="-1" aria-hidden="true" :checked="settings.markdownWrapAt80Columns" />
              </span>
              {{ t("fileView.wrapAt80Columns") }}
            </button>
          </template>
        </template>
      </FileViewMenu>
    </Teleport>
    <Teleport to="body">
      <dialog v-if="image !== null" ref="metadataDialog" class="image-metadata-dialog" :aria-labelledby="metadataTitleId"
        @close="isMetadataOpen = false">
        <header v-if="isMetadataOpen" class="image-metadata-header">
          <h2 :id="metadataTitleId">{{ t('fileView.metadata.title') }}</h2>
          <form method="dialog">
            <button type="submit" class="btn" autofocus>{{ t('fileView.metadata.close') }}</button>
          </form>
        </header>
        <div v-if="isMetadataOpen" class="image-metadata-content">
          <p>{{ fileName }}</p>
          <hr class="image-metadata-divider" />
          <h3>{{ t('fileView.metadata.fileDetails') }}</h3>
          <dl>
            <dt>{{ t('fileView.metadata.format') }}</dt><dd>{{ imageFormat }}</dd>
            <dt>{{ t('fileView.metadata.size') }}</dt>
            <dd>{{ t('fileView.metadata.bytes', { size: imageSize.toLocaleString(locale) }) }}</dd>
            <template v-if="imageDimensions !== ''">
              <dt>{{ t('fileView.metadata.dimensions') }}</dt><dd>{{ imageDimensions }}</dd>
            </template>
          </dl>
          <section v-if="provenance !== null">
            <hr class="image-metadata-divider" />
            <h3>{{ t('fileView.provenance.title') }}</h3>
            <dl>
              <dt>{{ t('fileView.provenance.validation') }}</dt>
              <dd>{{ t(`fileView.provenance.state${provenance.validation}`) }}</dd>
              <template v-for="[field, value] in provenanceFields" :key="field">
                <dt>{{ t(`fileView.provenance.field.${field}`) }}</dt><dd>{{ value }}</dd>
              </template>
              <template v-if="provenance.actions.length > 0">
                <dt>{{ t('fileView.provenance.actions') }}</dt>
                <dd>{{ provenance.actions.join('\n') }}</dd>
              </template>
            </dl>
          </section>
          <p v-else-if="isProvenanceUnavailable" role="status">{{ t('fileView.provenance.unavailable') }}</p>
          <section v-for="{ group, fields } in metadataGroups" :key="group">
            <h3>{{ t(`fileView.metadata.${group}`) }}</h3>
            <dl>
              <template v-for="{ name, value } in fields" :key="name">
                <dt>{{ name }}</dt><dd>{{ value }}</dd>
              </template>
            </dl>
          </section>
          <p v-if="metadataStatus !== 'ready' || (metadataGroups.length === 0 && provenance === null && !isProvenanceUnavailable)" role="status">
            {{ t(`fileView.metadata.${metadataStatus}`) }}
          </p>
        </div>
      </dialog>
    </Teleport>
    <div v-if="edit !== null && edit.isConflict" class="banner warn" role="alert">
      <template v-if="edit.diskHash === null && edit.diskText === null">
        <span>{{ t("fileView.conflict.deleted") }}</span>
        <button type="button" class="btn small" data-action="recreate" :title="t('fileView.conflict.recreateTitle')" @click="save(true)">
          {{ t("fileView.conflict.recreate") }}
        </button>
      </template>
      <template v-else>
        <span>{{ t("fileView.conflict.modified") }}</span>
        <button type="button" class="btn small" data-action="reload" :title="t('fileView.conflict.reloadTitle')" @click="reloadFromDisk">
          {{ t("fileView.conflict.reload") }}
        </button>
        <button type="button" class="btn small" data-action="keep-mine" :title="t('fileView.conflict.keepMineTitle')" @click="keepMine">
          {{ t("fileView.conflict.keepMine") }}
        </button>
      </template>
    </div>
    <div v-if="isDeleted && edit === null" class="banner warn" role="alert" data-state="deleted">{{ t("fileView.conflict.deleted") }}</div>
    <div v-if="isChangedOnDisk" class="banner info" role="status" data-state="changed-on-disk">{{ t("fileView.changedOnDisk") }}</div>
    <div v-if="readOnlyReason !== '' && isCodeShown" class="banner info">{{ t("fileView.readOnly", { reason: readOnlyReason }) }}</div>
    <div ref="body" class="code" :class="[codeThemeClass, { editing: isCodeShown, preview: isPreview }]" @scroll.capture="selection = null">
      <div v-if="error !== ''" class="empty err">{{ error }}</div>
      <div v-else-if="isLoading" class="empty">{{ t("fileView.loading") }}</div>
      <PdfPreview
        v-else-if="isPdfFile && location !== null"
        :key="`${absolutePath}:${pdfRevision}`"
        :root="location.root"
        :path="location.path"
      />
      <div v-else-if="image !== null" class="media-view">
        <div class="media-details" :title="imageDetails">{{ imageDetails }}</div>
        <div v-if="mediaFailed" class="empty err" role="alert">{{ t('fileView.imageLoadFailed') }}</div>
        <div v-else class="img">
          <img :key="image.url" :src="image.url" :alt="fileName" @load="readImageDimensions" @error="mediaFailed = true" />
        </div>
      </div>
      <div v-else-if="mediaAddress !== ''" class="media-view">
        <div v-if="mediaFailed" class="empty err" role="alert">{{ t(isAudioPlayer ? 'fileView.audioLoadFailed' : 'fileView.videoLoadFailed') }}</div>
        <component
          v-else
          :is="isAudioPlayer ? 'audio' : 'video'"
          :src="`${mediaAddress}?revision=${mediaRevision}`"
          :aria-label="fileName"
          controls
          playsinline
          preload="metadata"
          @loadedmetadata="readVideoDimensions"
          @error="mediaFailed = true"
        />
      </div>
      <iframe
        v-else-if="htmlAddress !== ''"
        ref="htmlFrame"
        class="html-preview"
        sandbox="allow-scripts allow-same-origin"
        :src="htmlAddress"
        :title="absolutePath ?? ''"
      ></iframe>
      <article v-else-if="isPreview" ref="markdownArticle" class="md-doc" :class="markdownWidthClass" @click="onMarkdownClick">
        <section v-if="frontMatter !== null" class="front-matter-card" :aria-label="t('fileView.frontMatterLabel')">
          <pre>{{ frontMatter }}</pre>
        </section>
        <div v-html="rendered"></div>
      </article>
      <CodeEditor
        v-else
        ref="editor"
        :key="absolutePath ?? ''"
        :path="location?.path ?? absolutePath ?? ''"
        :text="edit !== null ? edit.current : text"
        :wrap="settings.codeWrap"
        :line="lineRequest?.line ?? null"
        :read-only="isEditable === false"
        :auto-focus="false"
        @change="onEditorChange"
        @save="save()"
        @selection="onEditorSelection"
      />
      <div
        v-if="selection !== null && isCodeShown"
        class="selection-bar"
        role="toolbar"
        :aria-label="t('fileView.selectionLabel')"
        :style="{ left: `${selection.left}px`, top: `${selection.top}px` }"
        @mousedown.prevent
      >
        <span class="text-body-secondary">
          {{ selection.fromLine === selection.toLine ? t("fileView.selection.line", { line: selection.fromLine }) : t("fileView.selection.lines", { from: selection.fromLine, to: selection.toLine }) }}
        </span>
        <button type="button" class="btn small" data-action="explain" :title="t('fileView.explainTitle')" @click="askCodingAgent('explain')">{{ t("fileView.explain") }}</button>
        <button type="button" class="btn small" data-action="fix" :title="t('fileView.fixTitle')" @click="askCodingAgent('fix')">{{ t("fileView.fix") }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.file-view { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.code { position: relative; flex: 1; min-height: 0; overflow: auto; font-family: var(--mono); line-height: 1.55; }
.code.editing { overflow: hidden; }
/* The Markdown preview is text, not code: it has the background of a pane, not the background of the code theme (issue #928). */
.code.preview { background: var(--bg); }
.media-view { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); }
.image-metadata-dialog {
  width: min(36rem, calc(100vw - 2rem)); max-height: calc(100vh - 2rem); overflow: hidden;
  padding: 0; border: 1px solid var(--line); border-radius: 0.6rem; background: var(--raised);
  color: var(--text); overflow-wrap: anywhere;
}
.image-metadata-dialog::backdrop { background: var(--overlay); }
.image-metadata-dialog[open] { display: flex; flex-direction: column; }
.image-metadata-header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem; }
.image-metadata-header h2 { margin: 0; font-size: 1.15em; }
.image-metadata-content { overflow: auto; padding: 0 1rem 1rem; }
.image-metadata-divider { margin: 0.75rem 0; border: 0; border-top: 1px solid var(--line); opacity: 1; }
.image-metadata-dialog h3 { font-size: 1em; }
.image-metadata-dialog dl { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 0.3rem 1rem; }
.image-metadata-dialog dd { margin: 0; white-space: pre-wrap; user-select: text; }
.media-details { padding: 4px 12px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; color: var(--text-2); font-family: var(--sans); }
.img { flex: 1; min-height: 0; display: grid; place-items: center; grid-template: minmax(0, 1fr) / minmax(0, 1fr); background: repeating-conic-gradient(var(--image-checker-light) 0% 25%, var(--image-checker-dark) 0% 50%) 50% / 20px 20px; }
.img img { max-width: 100%; max-height: 100%; object-fit: contain; }
.media-view audio { width: 100%; }
.media-view video { width: 100%; height: 100%; min-height: 0; object-fit: contain; }
.md-doc { padding: 24px 36px 60px; }
/* The web page fills the body of the pane, on a white page as in a browser. */
.html-preview { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: var(--web-page-bg); }
/* The front matter is not a part of the text: the card has its own background and rounded corners, and shows the block as it is. */
.front-matter-card { margin-bottom: 1.5em; padding: 12px 16px; border: 1px solid var(--line); border-radius: 8px; background: var(--code-block-bg); }
.front-matter-card pre { margin: 0; font-family: var(--mono); font-size: 0.82em; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }
.banner { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 6px 12px; font-family: var(--sans); font-size: var(--font-size); border-bottom: 1px solid var(--line); }
.banner.warn { background: var(--tint-warn); color: var(--level-warn); }
.banner.info { background: var(--tint-done); color: var(--text-2); }
/* The bar of actions on the selected lines floats over the code, under the end of the selection. */
.selection-bar { position: absolute; z-index: 3; display: flex; align-items: center; gap: 6px; padding: 5px 6px 5px 10px; border-radius: 9px; background: var(--raised); border: 1px solid var(--line-strong); box-shadow: 0 10px 28px var(--shadow); font-family: var(--sans); font-size: var(--font-size); white-space: nowrap; }
.empty { padding: 24px; color: var(--muted); font-family: var(--sans); font-size: var(--font-size); }
.err { color: var(--fail); }
</style>
