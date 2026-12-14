<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { invoke } from "@tauri-apps/api/core";
import { listen, type UnlistenFn } from '@tauri-apps/api/event';
import { revealItemInDir } from "@tauri-apps/plugin-opener";
import { writeText } from "@tauri-apps/plugin-clipboard-manager";
import DiffLines from "./DiffLines.vue";
import DiffPaneInformationCard from "./DiffPaneInformationCard.vue";
import FileViewMenu from "./FileViewMenu.vue";
import Icon from "./Icon.vue";
import SettingsSwitchRow from "./settings/SettingsSwitchRow.vue";
import { trailingDebounce } from '../lib/trailing_debounce';
import { DiffPaneLabel } from "../lib/diff_pane_label";
import { parseDiff, type DiffLine } from "../lib/diff";
import { highlightLine, languageFor } from "../lib/highlight";
import { isMarkdown } from '../lib/markdown';
import { MarkdownDiff } from '../lib/markdown_diff';
import { FileViewEdits } from '../stores/file_view_edits';
import { FileViewPanes } from "../stores/file_view_panes";
import { git, refreshGit } from "../stores/git";
import { toast } from "../stores/session";
import { settings } from "../stores/settings";
import { codeThemeClass } from "../stores/theme";
import type { AgentInfo } from "../lib/types";
import { t } from "../i18n/index";

// The body of a diff pane: the changes of the file of the label of the pane, compared to the last commit, shown read only.
// The controls of the pane are written here, because they work on the state of the diff, and they are shown in the header of
// the pane: the header gives the element `controlsHost`, and the controls are teleported into it.
// Issue: https://github.com/heidrun-org/heidrun_code/issues/885
const props = defineProps<{
  pane: AgentInfo;
  /** The element of the header of the pane that holds the controls, or null while the header is not drawn yet. */
  controlsHost: HTMLElement | null;
}>();

/** The number of lines that the pane shows at most. */
const MAX_ROWS = 6000;

const commit = computed(() => DiffPaneLabel.commit(props.pane.label));
const absolutePath = computed(() => DiffPaneLabel.parse(props.pane.label));
/** True when the Git status of the workspace of the pane is read: before, the pane cannot know the Git repository. */
const isStatusRead = computed(() => git.status[props.pane.workspace_id] !== undefined);
/** The root of the Git repository of the workspace of the pane, or null when there is no Git repository or no status yet. */
const root = computed(() => git.status[props.pane.workspace_id]?.root ?? null);
/** The path of the file inside the Git repository, or null when the file is not inside it. */
const path = computed(() => {
  if (absolutePath.value === null || root.value === null || absolutePath.value.startsWith(`${root.value}/`) === false) {
    return null;
  }
  return absolutePath.value.slice(root.value.length + 1);
});
const isDeleted = computed(() => {
  const file = git.status[props.pane.workspace_id]?.files.find((entry) => entry.path === path.value);
  return file?.status.includes("D") ?? false;
});
const lines = ref<DiffLine[]>([]);
const html = ref<string[]>([]);
const isTruncated = ref(false);
const error = ref("");
const isLoading = ref(false);
const canPreviewMarkdown = computed(() => commit.value === null && isMarkdown(path.value));
const markdownDisplay = ref<'raw' | 'preview'>('raw');
const isMarkdownPreview = computed(() => canPreviewMarkdown.value && markdownDisplay.value === 'preview');
const previewVersions = ref<{ before: string; after: string } | null>(null);
const previewError = ref('');
const previewHtml = computed(() => {
	if (isMarkdownPreview.value === false || previewVersions.value === null) {
		return null;
	}
	const { before, after } = previewVersions.value;
	return MarkdownDiff.render(before, after, settings.diffMode);
});
watch(isMarkdownPreview, (isPreview) => {
	if (isPreview) {
		previewVersions.value = null;
		previewError.value = '';
		void load();
	}
});
const diffModeName = `diff-pane-mode-${useId()}`;
const markdownDisplayName = `diff-pane-markdown-display-${useId()}`;
let sequence = 0;

// An answer that comes after a newer read or after the pane stops showing this file is dropped.
async function load() {
	const comparisonRoot = root.value;
	const comparisonPath = path.value;
	if (comparisonRoot === null || comparisonPath === null) {
		return;
	}
	const mine = ++sequence;
	isLoading.value = true;
	try {
		const comparisonCommit = commit.value;
		const text = comparisonCommit === null
			? await invoke<string>('git_diff', {
				root: comparisonRoot,
				path: comparisonPath,
			})
			: await invoke<string>('gitLogFileDiff', {
				root: comparisonRoot,
				commit: comparisonCommit,
				path: comparisonPath,
			});
		if (mine !== sequence) {
			return;
		}
		const parsed = parseDiff(text);
		const language = languageFor(comparisonPath);
		isTruncated.value = parsed.length > MAX_ROWS;
		lines.value = parsed.slice(0, MAX_ROWS);
		html.value = lines.value.map((line) => (line.kind === 'hunk' ? '' : highlightLine(line.text, language)));
		error.value = '';
		if (isMarkdownPreview.value && parsed.length > 0) {
			await loadPreview(comparisonRoot, comparisonPath, text, mine);
		}
	} catch (e) {
		if (mine === sequence) {
			lines.value = [];
			html.value = [];
			isTruncated.value = false;
			error.value = String(e);
		}
	} finally {
		if (mine === sequence) {
			isLoading.value = false;
		}
	}
}

/**
 * Read the complete versions to preserve Markdown structure outside the Git comparison context.
 * @param root The Git repository.
 * @param path The repository-relative file path.
 * @param patch The comparison, whose header identifies a new or deleted file.
 * @param request The sequence number of the comparison that requested these versions.
 * @returns Nothing.
 */
async function loadPreview(root: string, path: string, patch: string, request: number): Promise<void> {
	const firstHunk = patch.indexOf('\n@@ ');
	const header = patch.slice(0, firstHunk).split(/\r?\n/);
	try {
		const [before, after] = await Promise.all([
			header.includes('--- /dev/null') ? '' : invoke<string>('git_file', { root, path, rev: 'HEAD' }),
			header.includes('+++ /dev/null') ? '' : invoke<string>('git_file', { root, path, rev: null }),
		]);
		if (request === sequence && isMarkdownPreview.value) {
			previewVersions.value = {
				before,
				after,
			};
			previewError.value = '';
		}
	} catch (error) {
		if (request === sequence && isMarkdownPreview.value) {
			previewError.value = String(error);
		}
	}
}

// A routine Git status poll with the same root leaves the comparison and its file watch in place.
watch([absolutePath, root, isStatusRead, commit], async ([file, comparisonRoot, isReady, comparisonCommit], _, onCleanup) => {
	sequence++;
	markdownDisplay.value = 'raw';
	previewVersions.value = null;
	previewError.value = '';
	lines.value = [];
	html.value = [];
	isTruncated.value = false;
	error.value = '';
	isLoading.value = false;
	if (file === null || isReady === false) {
		return;
	}
	if (comparisonRoot === null) {
		error.value = t('diffPane.noRepository');
		return;
	}
	const comparisonPath = path.value;
	if (comparisonPath === null) {
		error.value = t('diffPane.outsideRepository', {
			path: file,
		});
		return;
	}

	if (comparisonCommit !== null) {
		await load();
		return;
	}

	const watchId = FileViewEdits.newWatchId();
	let isCurrent = true;
	const refreshAfterChanges = trailingDebounce(() => void load(), 150);
	let unlisten: UnlistenFn | undefined;
	isLoading.value = true;

	// Subscribe before the first read so a save during opening can trigger another read.
	const starting = listen<{ watchId: string }>('file-changed', (event) => {
		if (event.payload.watchId !== watchId || isCurrent === false) {
			return;
		}
		refreshAfterChanges.call();
	}).then(async (removeListener) => {
		if (isCurrent === false) {
			removeListener();
			return;
		}
		unlisten = removeListener;
		await invoke('file_watch_start', {
			watchId,
			root: comparisonRoot,
			path: comparisonPath,
		});
	}).catch(() => {});

	onCleanup(() => {
		isCurrent = false;
		sequence++;
		refreshAfterChanges.cancel();
		if (unlisten !== undefined) {
			unlisten();
			// A start still in progress must finish before the backend watch can stop.
			void starting.then(() => invoke('file_watch_stop', {
				watchId,
			})).catch(() => {});
		}
	});

	await starting;
	if (isCurrent) {
		await load();
	}
}, { immediate: true });

async function refreshDiff() {
  await Promise.all([load(), refreshGit(props.pane.workspace_id)]);
}
function openFile() {
  if (absolutePath.value !== null) {
    void FileViewPanes.openInWorkspace(props.pane.workspace_id, absolutePath.value);
  }
}
async function copyPath(isAbsolute: boolean) {
  const copied = isAbsolute ? absolutePath.value : path.value;
  if (copied === null) {
    return;
  }
  await writeText(copied).catch(() => {});
  toast(t("diffPane.copied", { path: copied }));
}
function showInFinder() {
  if (absolutePath.value !== null) {
    revealItemInDir(absolutePath.value).catch((e) => toast(String(e)));
  }
}
async function openInVisualStudioCode() {
  if (root.value === null || path.value === null) {
    return;
  }
  await invoke("file_open_external", { root: root.value, path: path.value }).catch((e) => toast(String(e)));
}
</script>

<template>
  <div class="diff-pane">
    <Teleport v-if="controlsHost !== null" :to="controlsHost">
      <DiffPaneInformationCard :lines="lines" :path="path" :git-status="git.status[pane.workspace_id] ?? null" :commit="commit" />
      <div class="btn-group btn-group-sm" role="group" :aria-label="t('diffPane.display')">
        <label class="btn small btn-check btn-outline theme-secondary" :title="t('diffPane.unifiedTitle')">
          <input v-model="settings.diffMode" type="radio" :name="diffModeName" autocomplete="off" value="unified" />
          {{ t("diffPane.unified") }}
        </label>
        <label class="btn small btn-check btn-outline theme-secondary text-nowrap" :title="t('diffPane.splitTitle')">
          <input v-model="settings.diffMode" type="radio" :name="diffModeName" autocomplete="off" value="split" />
          {{ t("diffPane.split") }}
        </label>
      </div>
      <div v-if="canPreviewMarkdown" class="btn-group btn-group-sm" role="group" :aria-label="t('diffPane.markdownDisplay')">
        <label class="btn small btn-check btn-outline theme-secondary" :title="t('diffPane.previewTitle')">
          <input v-model="markdownDisplay" type="radio" :name="markdownDisplayName" autocomplete="off" value="preview" />
          {{ t('diffPane.preview') }}
        </label>
        <label class="btn small btn-check btn-outline theme-secondary" :title="t('diffPane.rawTitle')">
          <input v-model="markdownDisplay" type="radio" :name="markdownDisplayName" autocomplete="off" value="raw" />
          {{ t('diffPane.raw') }}
        </label>
      </div>
      <SettingsSwitchRow v-if="!isMarkdownPreview" v-model="settings.codeWrap" class="text-nowrap" :label="t('diffPane.wrap')" :title="t('diffPane.wrapTitle')" />
      <FileViewMenu
        :is-search-shown="false"
        @copy-path="copyPath"
        @show-in-finder="showInFinder"
        @open-in-visual-studio-code="openInVisualStudioCode"
      >
        <template #default="{ choose }">
          <button
            type="button"
            class="menu-item d-flex align-items-center gap-2"
            role="menuitem"
            data-action="refresh"
            :title="t('diffPane.refreshTitle')"
            @click="choose(refreshDiff)"
          >
            <Icon name="arrow-clockwise" />
            {{ t("diffPane.refresh") }}
          </button>
          <button
            v-if="isDeleted === false"
            type="button"
            class="menu-item d-flex align-items-center gap-2"
            role="menuitem"
            data-action="open-file"
            :title="t('diffPane.openFileTitle')"
            @click="choose(openFile)"
          >
            <Icon name="file-earmark" />
            {{ t("diffPane.openFile") }}
          </button>
        </template>
      </FileViewMenu>
    </Teleport>
    <div class="code" :class="codeThemeClass">
      <div v-if="error !== ''" class="empty err">{{ error }}</div>
      <div v-else-if="isStatusRead === false || (isLoading && lines.length === 0)" class="empty">{{ t("diffPane.loading") }}</div>
      <div v-else-if="lines.length === 0" class="empty">{{ t("diffPane.noChange") }}</div>
      <template v-else-if="isMarkdownPreview">
        <div v-if="previewError !== ''" class="empty err">{{ previewError }}</div>
        <article
          v-else-if="previewHtml !== null"
          class="md-doc markdown-preview"
          :class="{ 'markdown-preview-split full': settings.diffMode === 'split' }"
          :style="{ '--markdown-split-ratio': settings.splitRatio }"
          v-html="previewHtml"
          @click.prevent
          @auxclick.prevent
        ></article>
        <div v-else-if="isLoading" class="empty">{{ t('diffPane.loading') }}</div>
        <div v-else class="empty">{{ t('diffPane.noMarkdownChange') }}</div>
      </template>
      <DiffLines v-else :lines="lines" :html="html" :mode="settings.diffMode" :is-wrap="settings.codeWrap" />
      <div v-if="isTruncated && !isMarkdownPreview" class="empty">{{ t("diffPane.truncated", { count: MAX_ROWS }) }}</div>
    </div>
  </div>
</template>

<style scoped>
.diff-pane { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.code { flex: 1; min-height: 0; overflow: auto; font-family: var(--mono); line-height: 1.55; }
.empty { padding: 24px; color: var(--muted); font-family: var(--sans); font-size: var(--font-size); }
.err { color: var(--fail); }
.markdown-preview { padding: 24px 36px 60px; overflow-wrap: anywhere; }
.markdown-preview-split {
  display: grid;
  grid-template-columns: minmax(0, calc(var(--markdown-split-ratio) * 100%)) minmax(0, 1fr);
  padding: 18px 0 48px;
}
.markdown-preview-split :deep(.markdown-preview-cell) { min-width: 0; padding: 0 20px; }
.markdown-preview-split :deep(.markdown-preview-cell:nth-child(even)) { border-left: 1px solid var(--line-strong); }
.markdown-preview :deep(.diff-block-added) { background: var(--c-add); }
.markdown-preview :deep(.diff-block-removed) { background: var(--c-del); }
.markdown-preview:not(.markdown-preview-split) :deep(ol > li.diff-block-removed) { counter-increment: list-item 0; list-style: none; }
.markdown-preview :deep(.diff-text-added) { background: var(--c-add-strong); }
.markdown-preview :deep(.diff-text-removed) { background: var(--c-del-strong); text-decoration: line-through; }
</style>
