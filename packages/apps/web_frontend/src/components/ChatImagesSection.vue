<script setup lang="ts">
import { computed, onMounted } from "vue";
import Icon from "./Icon.vue";
import InformationCardTooltip from "./InformationCardTooltip.vue";
import { ChatImages } from "../stores/chat_images";
import { ChatImagesFollower } from "../stores/chat_images_follower";
import { ChatImageLinks } from "../lib/chat_image_links";
import { t } from "../i18n/index";

// The image behind each text [Image #N] of the chat of the selected pane, at the bottom of the Clipboard sidebar section.
// Issues: https://github.com/heidrun-org/heidrun_code/issues/790 and https://github.com/heidrun-org/heidrun_code/issues/924

const imageName = ChatImageLinks.imageName;

const state = ChatImages.state;
const followed = ChatImagesFollower.state;
const newestImages = computed(() => [...state.images].reverse());
onMounted(() => ChatImagesFollower.start());
</script>

<template>
  <section class="chat-images d-flex flex-column gap-2" :aria-label="t('chatImagesSection.title')">
    <p v-if="followed.sessionId === null" class="empty text-body-secondary m-0">{{ t("chatImagesSection.noChat") }}</p>
    <p v-else-if="state.error !== ''" class="empty text-danger-emphasis m-0">{{ t("chatImagesSection.failed", { error: state.error }) }}</p>
    <p v-else-if="state.images.length === 0" class="empty text-body-secondary m-0">{{ t("chatImagesSection.noImage") }}</p>
    <ul v-else :key="state.sessionId ?? undefined" class="images">
      <li v-for="image in newestImages" :key="image.key" class="position-relative">
        <button
          class="btn thumbnail d-block p-0"
          type="button"
          :title="t('chatImagesSection.openLarge')"
          @click="ChatImages.openViewer(image.key)"
        >
          <img :src="image.source" :alt="imageName(image)" />
        </button>
        <InformationCardTooltip
          :title="t('chatImagesSection.imageName', { number: image.number })"
          :blocks="image.message === null ? [] : [{ title: t('chatImagesSection.messageName', { message: image.message }), text: '' }]"
          :open-delay="0"
          maximum-width="11rem"
          placement="side"
          center-side-arrow
          hide-heading-icon
          v-slot="{ triggerProps }"
        >
          <button
            v-bind="triggerProps"
            class="btn icon small solid-icon image-information position-absolute"
            type="button"
            :aria-label="t('chatImagesSection.imageDetails', { image: imageName(image) })"
          >
            <Icon name="info-circle-fill" />
          </button>
        </InformationCardTooltip>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.empty { font-size: var(--font-size); }
.chat-images { padding: 4px 14px 12px; }
.empty { line-height: 1.6; }
/* A grid of thumbnails that fills the width of the sidebar: Bootstrap has no utility class for it. */
.images { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 136px), 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
.thumbnail { width: 100%; height: auto; min-width: 0; }
.image-information.btn.icon {
  inset-block-start: 5px;
  inset-inline-end: 5px;
}
.images img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 6px; background: var(--bg); }
</style>
