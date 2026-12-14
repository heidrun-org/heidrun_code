<script setup lang="ts">
import { computed, ref } from 'vue';
import { t } from '../i18n/index';
import { fileFolder, fileIconName, fileName } from '../lib/chat_files';
import { buildTree, visibleRows, type TreeRow } from '../stores/files';
import { settings } from '../stores/settings';
import Icon from './Icon.vue';
import ChangedFilesViewMenu from './ChangedFilesViewMenu.vue';

const props = defineProps<{
	/** Paths changed in the selected commit. */
	files: string[];
}>();

const emit = defineEmits<{
	/** The selected path to open in the Diff pane. */
	open: [path: string];
}>();

const isTree = computed(() => settings.gitLogFilesView === 'tree');
const collapsed = ref(new Set<string>());
const tree = computed(() => buildTree([...props.files].sort()));
const folders = computed(() => {
	const paths = new Set<string>();
	for (const file of props.files) {
		let folder = fileFolder(file);
		while (folder !== '' && paths.has(folder) === false) {
			paths.add(folder);
			folder = fileFolder(folder);
		}
	}
	return paths;
});
const expanded = computed(() => new Set([...folders.value].filter((path) => collapsed.value.has(path) === false)));
const rows = computed<Pick<TreeRow, 'path' | 'name' | 'depth' | 'dir'>[]>(() => {
	if (isTree.value) {
		return visibleRows(tree.value, expanded.value, {});
	}
	return props.files.map((path) => ({
		path,
		name: fileName(path),
		depth: 0,
		dir: false,
	}));
});

/**
 * Applies the selection in the Changed files view menu.
 * @param id The selected menu item.
 * @returns Nothing.
 */
function chooseView(id: string): void {
	if (id === 'list' || id === 'tree') {
		settings.gitLogFilesView = id;
	} else if (id === 'expandAll') {
		collapsed.value.clear();
	} else if (id === 'collapseAll') {
		collapsed.value = new Set(folders.value);
	}
}

/**
 * Folds or unfolds the selected folder.
 * @param path The folder path relative to the repository.
 * @returns Nothing.
 */
function toggleFolder(path: string): void {
	if (collapsed.value.delete(path) === false) {
		collapsed.value.add(path);
	}
}
</script>

<template>
  <div class="d-flex align-items-center justify-content-between gap-2">
    <h3 class="changed-files-title fw-semibold mb-0">{{ t('gitLogPanel.files') }}</h3>
    <ChangedFilesViewMenu :view="settings.gitLogFilesView" is-in-information-card @choose="chooseView" />
  </div>
  <p v-if="rows.length === 0" class="mb-0">{{ t('gitLogPanel.noFiles') }}</p>
  <ul v-else class="changed-files" role="list">
    <li
      v-for="row in rows"
      :key="`${row.dir ? 'folder' : 'file'}:${row.path}`"
      :style="{ '--tree-depth': row.depth }"
    >
      <button
        v-if="row.dir"
        type="button"
        class="list-action changed-file tree-row d-flex align-items-center gap-2"
        :aria-expanded="expanded.has(row.path)"
        :title="row.path"
        @click="toggleFolder(row.path)"
      >
        <Icon :name="expanded.has(row.path) ? 'chevron-down' : 'chevron-right'" class="tree-icon" />
        <Icon :name="expanded.has(row.path) ? 'folder2-open' : 'folder2'" class="tree-icon" />
        <span class="text-truncate">{{ row.name }}</span>
      </button>
      <button
        v-else
        type="button"
        class="list-action changed-file d-flex align-items-center gap-2"
        :class="{ 'tree-row tree-file': isTree }"
        :title="row.path"
        @click="emit('open', row.path)"
      >
        <Icon :name="fileIconName(row.name)" class="tree-icon" />
        <span class="text-truncate">{{ row.name }}</span>
        <span v-if="isTree === false && fileFolder(row.path)" class="text-truncate text-body-secondary">
          {{ fileFolder(row.path) }}
        </span>
      </button>
    </li>
  </ul>
</template>

<style scoped>
.changed-files-title { font-size: inherit; }
.changed-files { list-style: none; margin: 0; padding: 0; }
.changed-file {
  width: 100%;
  min-width: 0;
  min-height: 24px;
  padding: 2px 6px;
  border-radius: var(--radius-5);
  font: inherit;
  cursor: pointer;
}
.tree-row {
  --tree-slot: calc(1em + 0.5rem);
  --file-offset: 0px;
  padding-inline-start: calc(6px + var(--tree-depth) * var(--tree-slot) + var(--file-offset));
}
.tree-file { --file-offset: var(--tree-slot); }
.tree-icon { flex: 0 0 1em; }
</style>
