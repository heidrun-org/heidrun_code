<script setup lang="ts">
import { computed } from 'vue';
import { t } from '../i18n/index';
import SourceControlMenu from './SourceControlMenu.vue';

const props = defineProps<{
	/** How the changed files are displayed. */
	view: 'list' | 'tree';
	/** Keeps the menu inside the Information card when it belongs to a commit. */
	isInInformationCard?: boolean;
}>();

const emit = defineEmits<{
	/** The selected view or folder action. */
	choose: [id: string];
}>();

const items = computed(() => [
	{
		id: 'list',
		label: t('sourceControlPanel.viewMenu.list'),
		icon: props.view === 'list' ? 'check2' : undefined,
	},
	{
		id: 'tree',
		label: t('sourceControlPanel.viewMenu.tree'),
		icon: props.view === 'tree' ? 'check2' : undefined,
	},
	{
		id: 'expandAll',
		label: t('sourceControlPanel.viewMenu.expandAll'),
		hasDividerBefore: true,
		isDisabled: props.view === 'list',
	},
	{
		id: 'collapseAll',
		label: t('sourceControlPanel.viewMenu.collapseAll'),
		isDisabled: props.view === 'list',
	},
]);
</script>

<template>
  <SourceControlMenu
    button-class="btn icon btn-sm icon-button"
    :icon="view === 'tree' ? 'diagram-3' : 'list-ul'"
    :label="t('sourceControlPanel.viewActions')"
    :items="items"
    :is-in-information-card="isInInformationCard"
    @choose="emit('choose', $event)"
  />
</template>
