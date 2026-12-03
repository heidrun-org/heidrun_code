<script setup lang="ts" generic="Section extends { group: string }">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps<{
	sections: readonly Section[];
	isCollapsed: (section: Section) => boolean;
	sectionLabel: (section: Section) => string;
	resizeTitle?: string;
}>();

const emit = defineEmits<{
	emptyClick: [group: string | null];
}>();

// The optional saved height includes the lower section's header and controls. Zero uses automatic sizing.
const lowerSectionHeight = defineModel<number>('lowerSectionHeight');
const lowerSectionFixedHeight = ref(0);

const MINIMUM_CONTENT_HEIGHT = 24;
const KEYBOARD_STEP = 16;
const layout = ref<HTMLElement | null>(null);
const expanded = computed(() => props.sections.filter((section) => props.isCollapsed(section) === false));
const savedLowerSection = computed(() =>
	lowerSectionHeight.value !== undefined && props.sections.length === 2 && expanded.value.length === 2
		? expanded.value[1]
		: undefined,
);
const boundaries = computed(() => new Map(expanded.value.slice(0, -1).map((section, index) => [
	section.group, expanded.value[index + 1]!.group,
])));
const available = ref(0);
const naturalHeights = ref(new Map<string, number>());
const shares = ref(new Map<string, number>());
const drag = ref<{
	group: string;
	pointer: number;
	position: number;
	height: number;
} | null>(null);

const lowerSectionMinimumHeight = computed(() => lowerSectionFixedHeight.value + MINIMUM_CONTENT_HEIGHT);

const heights = computed(() => {
	const remaining = expanded.value.map(({ group }) => group);
	const result = new Map<string, number>();
	let space = available.value;
	if (shares.value.size === 0) {
		const lower = savedLowerSection.value;
		const savedHeight = lowerSectionHeight.value ?? 0;
		if (lower !== undefined && savedHeight > 0) {
			const lowerHeight = Math.min(space, Math.max(0, savedHeight - lowerSectionMinimumHeight.value));
			result.set(remaining[0]!, space - lowerHeight);
			result.set(lower.group, lowerHeight);
			return result;
		}
		const natural = (group: string) => naturalHeights.value.get(group) ?? 0;
		remaining.sort((first, second) => natural(first) - natural(second));
		while (remaining.length > 1 && natural(remaining[0]!) < space / remaining.length) {
			const group = remaining.shift()!;
			result.set(group, natural(group));
			space -= natural(group);
		}
	}
	const total = remaining.reduce((sum, group) => sum + (shares.value.get(group) ?? 1), 0);
	for (const group of remaining) {
		result.set(group, space * (shares.value.get(group) ?? 1) / total);
	}
	return result;
});

function measure() {
	const element = layout.value;
	if (element === null) {
		return;
	}
	const fixed = [...element.querySelectorAll<HTMLElement>(':scope > section > [data-fixed], :scope > .section-divider')];
	naturalHeights.value = new Map(
		[...element.querySelectorAll<HTMLElement>(':scope > section > .results > [data-contents]')].map((part) => [
			part.dataset.contents!, Math.max(0, part.getBoundingClientRect().height - MINIMUM_CONTENT_HEIGHT),
		]),
	);
	// Measure fractional heights so rounding each header cannot make the layout overflow by a pixel.
	const fixedHeight = fixed.reduce((sum, part) => sum + part.getBoundingClientRect().height, 0);
	lowerSectionFixedHeight.value = fixed.reduce((sum, part) =>
		part.parentElement?.dataset.group === savedLowerSection.value?.group && part.hasAttribute('data-fixed')
			? sum + part.getBoundingClientRect().height
			: sum,
	0);
	const remaining = element.getBoundingClientRect().height - fixedHeight - expanded.value.length * MINIMUM_CONTENT_HEIGHT;
	available.value = Math.max(0, Math.floor(remaining));
}

function resize(group: string, requested: number) {
	const next = boundaries.value.get(group);
	const upper = heights.value.get(group) ?? 0;
	const total = upper + (next === undefined ? 0 : heights.value.get(next) ?? 0);
	const height = Math.min(total, Math.max(0, requested));
	if (next === undefined || total === 0 || height === upper) {
		return;
	}
	const updated = new Map(shares.value);
	if (updated.size === 0) {
		for (const [key, pixels] of heights.value) {
			updated.set(key, Math.max(0.0001, pixels * expanded.value.length / available.value));
		}
	}
	const pair = (updated.get(group) ?? 1) + (updated.get(next) ?? 1);
	// A positive share lets a section use all available space when opened on its own.
	const ratio = Math.min(0.9999, Math.max(0.0001, height / total));
	updated.set(group, pair * ratio);
	updated.set(next, pair * (1 - ratio));
	shares.value = updated;
	if (drag.value === null) {
		saveLowerSectionHeight();
	}
}

function saveLowerSectionHeight() {
	const lower = savedLowerSection.value;
	if (lower === undefined || shares.value.size === 0) {
		return;
	}
	lowerSectionHeight.value = Math.round((heights.value.get(lower.group) ?? 0) + lowerSectionMinimumHeight.value);
	shares.value = new Map();
}

function finishDrag() {
	drag.value = null;
	saveLowerSectionHeight();
}

function resetHeight() {
	if (savedLowerSection.value !== undefined) {
		lowerSectionHeight.value = 0;
		shares.value = new Map();
	}
}

function startDrag(event: PointerEvent, group: string) {
	if (event.button !== 0 || drag.value !== null) {
		return;
	}
	const separator = event.currentTarget as HTMLElement;
	separator.focus();
	separator.setPointerCapture(event.pointerId);
	drag.value = {
		group,
		pointer: event.pointerId,
		position: event.clientY,
		height: heights.value.get(group) ?? 0,
	};
}

function moveDrag(event: PointerEvent, group: string) {
	const currentDrag = drag.value;
	if (currentDrag?.pointer === event.pointerId && currentDrag.group === group) {
		resize(group, currentDrag.height + event.clientY - currentDrag.position);
	}
}

function resizeWithKeyboard(event: KeyboardEvent, group: string) {
	if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
		event.preventDefault();
		resize(group, (heights.value.get(group) ?? 0) + (event.key === 'ArrowDown' ? KEYBOARD_STEP : -KEYBOARD_STEP));
	}
}

function separatorValue(group: string) {
	const next = boundaries.value.get(group);
	const upper = heights.value.get(group) ?? 0;
	const lower = next === undefined ? 0 : heights.value.get(next) ?? 0;
	return Math.round(100 * upper / (upper + lower || 1));
}

let observer: ResizeObserver | undefined;
function observeParts() {
	const element = layout.value;
	if (element === null) {
		return;
	}
	observer?.disconnect();
	observer?.observe(element);
	for (const part of element.querySelectorAll(':scope > section > [data-fixed], :scope > section > .results > [data-contents]')) {
		observer?.observe(part);
	}
	measure();
}

onMounted(() => {
	if (typeof ResizeObserver !== 'undefined') {
		observer = new ResizeObserver(measure);
	}
	observeParts();
});
watch(() => JSON.stringify(props.sections.map((section) => [section.group, props.isCollapsed(section)])), () => {
	if (lowerSectionHeight.value !== undefined && drag.value !== null) {
		shares.value = new Map();
	}
	drag.value = null;
	observeParts();
}, {
	flush: 'post',
});
onUnmounted(() => observer?.disconnect());
</script>

<template>
	<div ref="layout" class="section-layout" @click.self="emit('emptyClick', null)">
		<template v-for="(section, index) in sections" :key="section.group">
			<section :data-group="section.group">
				<div data-fixed><slot name="header" :section="section" /></div>
				<template v-if="isCollapsed(section) === false">
					<div data-fixed><slot name="controls" :section="section" /></div>
					<div class="results" @click.self="emit('emptyClick', section.group)" :style="{ height: `${MINIMUM_CONTENT_HEIGHT + (heights.get(section.group) ?? 0)}px` }">
						<div :data-contents="section.group"><slot name="contents" :section="section" /></div>
					</div>
				</template>
			</section>
			<div
				v-if="boundaries.has(section.group)"
				class="section-divider resize-separator"
				:class="{ 'is-dragging': drag?.group === section.group }"
				role="separator"
				tabindex="0"
				aria-orientation="horizontal"
				:aria-label="sectionLabel(section)"
				:aria-valuenow="separatorValue(section.group)"
				:title="resizeTitle"
				@pointerdown="startDrag($event, section.group)"
				@pointermove="moveDrag($event, section.group)"
				@lostpointercapture="finishDrag"
				@dblclick="resetHeight"
				@keydown="resizeWithKeyboard($event, section.group)"
			/>
			<div v-else-if="index < sections.length - 1" class="section-divider" aria-hidden="true" />
		</template>
	</div>
</template>

<style scoped>
.section-layout { flex: 1 1 auto; min-height: 0; overflow-y: auto; }
.results { overflow-y: auto; overscroll-behavior-y: contain; }
.results > div { display: flow-root; }
.section-divider {
	height: var(--pane-gap);
	background: linear-gradient(var(--line-strong), var(--line-strong)) center / 100% 2px no-repeat;
}
.resize-separator { cursor: row-resize; touch-action: none; }
.resize-separator:hover,
.resize-separator.is-dragging,
.resize-separator:focus-visible { background: var(--done); }
.resize-separator:focus-visible { outline: none; }
</style>
