<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import { invoke } from '@tauri-apps/api/core';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import workerAddress from 'pdfjs-dist/legacy/build/pdf.worker.mjs?url';
import { t } from '../i18n/index';

const props = defineProps<{
	/** The resolved folder containing the selected file. */
	root: string;
	/** The selected file's path relative to the resolved folder. */
	path: string;
}>();

const canvas = ref<HTMLCanvasElement>();
const pageBody = ref<HTMLElement>();
const pageNumber = ref(1);
const pageCount = ref(0);
type FitMode = 'window' | 'width';
const fitMode = ref<FitMode>('window');
const isLoading = ref(true);
const isFailed = ref(false);
let isClosed = false;
let loadingTask: PDFDocumentLoadingTask | undefined;
let renderTask: RenderTask | undefined;
let pdfDocument: PDFDocumentProxy | undefined;

/** Draws one page at a time to keep memory use independent of the page count. */
async function showPage(number: number) {
	if (pdfDocument === undefined || isClosed || number < 1 || number > pageCount.value) {
		return;
	}
	isLoading.value = true;
	try {
		const page = await pdfDocument.getPage(number);
		await nextTick();
		const target = canvas.value;
		if (isClosed || target === undefined) {
			return;
		}

		const size = page.getViewport({ scale: 1 });
		const scale = Math.min(1600 / size.width, 2400 / size.height);
		const viewport = page.getViewport({ scale });
		target.width = Math.ceil(viewport.width);
		target.height = Math.ceil(viewport.height);
		renderTask = page.render({
			canvas: target,
			viewport,
		});
		await renderTask.promise;
		pageNumber.value = number;
		if (pageBody.value !== undefined) {
			pageBody.value.scrollTop = 0;
		}
		page.cleanup();
	} catch {
		if (isClosed === false) {
			isFailed.value = true;
		}
	} finally {
		renderTask = undefined;
		isLoading.value = false;
	}
}

/** Keeps keyboard navigation available after a pointer click on a fit button. */
function setFitMode(mode: FitMode, event: MouseEvent) {
	fitMode.value = mode;
	if (event.currentTarget instanceof HTMLButtonElement) {
		event.currentTarget.focus({ preventScroll: true });
	}
}

/** Moves within this document and keeps the page viewport ready for the next key press. */
function movePage(step: -1 | 1) {
	if (isLoading.value || isFailed.value || pageCount.value < 2) {
		return;
	}
	pageBody.value?.focus({ preventScroll: true });
	void showPage(pageNumber.value + step);
}

/** Handles unmodified arrows while focus is inside the PDF viewer. */
function onPageKey(event: KeyboardEvent) {
	if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
		return;
	}
	if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
		return;
	}
	event.preventDefault();
	event.stopPropagation();
	movePage(event.key === 'ArrowLeft' ? -1 : 1);
}

onMounted(async () => {
	try {
		const [bytes, pdf] = await Promise.all([
			invoke<ArrayBuffer>('filePdf', {
				root: props.root,
				path: props.path,
			}),
			import('pdfjs-dist/legacy/build/pdf.mjs'),
		]);
		if (isClosed) {
			return;
		}
		pdf.GlobalWorkerOptions.workerSrc = workerAddress;
		const assets = new URL(import.meta.env.DEV ? '/node_modules/pdfjs-dist/' : '/pdf-assets/', window.location.href);
		loadingTask = pdf.getDocument({
			data: new Uint8Array(bytes),
			cMapUrl: new URL('cmaps/', assets).href,
			standardFontDataUrl: new URL('standard_fonts/', assets).href,
			wasmUrl: new URL('wasm/', assets).href,
		});
		pdfDocument = await loadingTask.promise;
		pageCount.value = pdfDocument.numPages;
		await showPage(1);
	} catch {
		if (isClosed === false) {
			isLoading.value = false;
			isFailed.value = true;
		}
	}
});

onBeforeUnmount(() => {
	isClosed = true;
	renderTask?.cancel();
	void loadingTask?.destroy().catch(() => {});
});
</script>

<template>
	<div class="pdf-preview" @keydown="onPageKey">
		<div v-if="isFailed" class="pdf-message" role="alert">{{ t('fileView.pdfLoadFailed') }}</div>
		<template v-else>
			<div v-if="pageCount > 0" class="pdf-toolbar">
				<div v-if="pageCount > 1" class="pdf-controls">
					<button type="button" class="btn small btn-outline theme-secondary" aria-keyshortcuts="ArrowLeft"
						:disabled="isLoading || pageNumber === 1" @click="movePage(-1)">
						{{ t('fileView.pdfPreviousPage') }}
					</button>
					<span aria-live="polite">{{ t('fileView.pdfPageNumber', { page: pageNumber, total: pageCount }) }}</span>
					<button type="button" class="btn small btn-outline theme-secondary" aria-keyshortcuts="ArrowRight"
						:disabled="isLoading || pageNumber === pageCount" @click="movePage(1)">
						{{ t('fileView.pdfNextPage') }}
					</button>
				</div>
				<div class="btn-group btn-group-sm" role="group" :aria-label="t('fileView.pdfSizing')">
					<button type="button" class="btn small btn-outline theme-secondary"
						:aria-pressed="fitMode === 'window'" @click="setFitMode('window', $event)">
						{{ t('fileView.pdfFitWindow') }}
					</button>
					<button type="button" class="btn small btn-outline theme-secondary"
						:aria-pressed="fitMode === 'width'" @click="setFitMode('width', $event)">
						{{ t('fileView.pdfFitWidth') }}
					</button>
				</div>
			</div>
			<div
				ref="pageBody"
				class="pdf-page"
				:class="{ 'fit-window': fitMode === 'window' }"
				tabindex="0"
				@pointerdown="pageBody?.focus({ preventScroll: true })"
			>
				<div v-if="isLoading" class="pdf-message" role="status">{{ t('fileView.loading') }}</div>
				<canvas v-show="isLoading === false" ref="canvas" role="img"
					:aria-label="t('fileView.pdfPageNumber', { page: pageNumber, total: pageCount })" />
			</div>
		</template>
	</div>
</template>

<style scoped>
.pdf-preview { position: absolute; inset: 0; display: flex; flex-direction: column; background: var(--bg); }
.pdf-toolbar {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 8px 16px;
	padding: 8px;
	font-family: var(--sans);
}
.pdf-controls { display: flex; align-items: center; gap: 12px; }
.pdf-page { flex: 1; min-height: 0; overflow: auto; padding: 12px; }
.pdf-page:focus-visible { outline: 2px solid var(--focus); outline-offset: -2px; }
.pdf-page canvas { display: block; width: 100%; height: auto; margin: 0 auto; }
.pdf-page.fit-window {
	display: grid;
	grid-template: minmax(0, 1fr) / minmax(0, 1fr);
	place-items: center;
	overflow: hidden;
}
.pdf-page.fit-window canvas { width: auto; max-width: 100%; max-height: 100%; }
.pdf-message { padding: 12px; }
</style>
