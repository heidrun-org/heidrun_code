<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import DialogCloseButton from "./DialogCloseButton.vue";
import Icon from "./Icon.vue";
import SettingsAgentsSection from "./settings/SettingsAgentsSection.vue";
import SettingsConfirmationsSection from "./settings/SettingsConfirmationsSection.vue";
import SettingsDynamicTopicsSection from "./settings/SettingsDynamicTopicsSection.vue";
import SettingsDesignSection from './settings/settings_design_section.vue';
import SettingsGeneralSection from "./settings/SettingsGeneralSection.vue";
import SettingsGuardsSection from "./settings/SettingsGuardsSection.vue";
import SettingsHeidrunCodeDashboardSection from "./settings/SettingsHeidrunCodeDashboardSection.vue";
import SettingsMobileAccessSection from "./settings/SettingsMobileAccessSection.vue";
import SettingsOptionHelp from './settings/SettingsOptionHelp.vue';
import SettingsNotificationsSection from "./settings/SettingsNotificationsSection.vue";
import SettingsSidebarsSection from "./settings/SettingsSidebarsSection.vue";
import SettingsTerminalSection from "./settings/SettingsTerminalSection.vue";
import SettingsTextDetectionSection from "./settings/SettingsTextDetectionSection.vue";
import SettingsVoiceInputSection from "./settings/SettingsVoiceInputSection.vue";
import { guardWindow } from "../stores/guard_window";
import { Settings, settingsModal, type SettingsSection } from '../stores/settings';
import { askConfirm, confirmDialog } from '../stores/confirm';
import { ThemePalette } from '../design/theme_palette';
import { antigravityLink, disableAntigravityLink, loadAntigravityLink } from '../stores/antigravity';
import { mobile, setMobile } from '../stores/mobile';
import {
  HeidrunCodeDashboardLocalNetworkSettings,
  heidrunCodeDashboardLocalNetworkSettingsState,
} from '../stores/heidrun_code_dashboard/heidrun_code_dashboard_local_network_settings';
import { t } from "../i18n/index";

const SECTIONS: { id: SettingsSection; icon: string; labelKey: string }[] = [
  { id: "general", icon: "sliders", labelKey: "settingsModal.general" },
  { id: "designReview", icon: "palette", labelKey: "settingsModal.designReview" },
  { id: "terminal", icon: "terminal", labelKey: "settingsModal.terminal" },
  { id: "textDetection", icon: "regex", labelKey: "settingsModal.textDetection" },
  { id: "agents", icon: "robot", labelKey: "settingsModal.agents" },
  { id: "heidrunCodeDashboard", icon: "bullseye", labelKey: "settingsModal.heidrunCodeDashboard" },
  { id: "confirmations", icon: "shield-check", labelKey: "settingsModal.confirmations" },
  { id: "guards", icon: "shield-exclamation", labelKey: "settingsModal.guards" },
  { id: "notifications", icon: "bell", labelKey: "settingsModal.notifications" },
  { id: "sidebars", icon: "layout-sidebar-inset-reverse", labelKey: "settingsModal.sidebars" },
  { id: "dynamicTopics", icon: "tags", labelKey: "settingsModal.dynamicTopics" },
  { id: "mobileAccess", icon: "phone", labelKey: "settingsModal.mobileAccess" },
  { id: "voiceInput", icon: "mic", labelKey: "settingsModal.voiceInput" },
];

const sectionLabel = computed(() =>
  t(SECTIONS.find(({ id }) => id === settingsModal.section)?.labelKey ?? 'settingsModal.title'),
);
const restoreSectionLabelKey = computed(() =>
  settingsModal.section === 'general' ? 'settingsModal.restoreGeneral' : 'settingsModal.restoreSection',
);
const restorableSections = SECTIONS.map(({ id }) => id).filter((id) => id !== 'guards');
const isRestoring = ref(false);

function isRestoreDisabled(sections: readonly SettingsSection[]): boolean {
  return isRestoring.value ||
    (sections.includes('mobileAccess') && mobile.busy) ||
    (sections.includes('agents') && antigravityLink.busy) ||
    (sections.includes('heidrunCodeDashboard') && heidrunCodeDashboardLocalNetworkSettingsState.isBusy);
}

async function restoreDefaults(isAll: boolean, event: MouseEvent): Promise<void> {
  const button = event.currentTarget as HTMLButtonElement;
  const sections = isAll ? restorableSections : [settingsModal.section];
  const question = isAll
    ? t('settingsModal.confirmRestoreAll')
    : t('settingsModal.confirmRestoreSection', {
      section: sectionLabel.value,
    });
  if (await askConfirm(question, t('settingsModal.restoreConfirm')) === false || isRestoreDisabled(sections)) {
    button.focus();
    return;
  }

  isRestoring.value = true;
  try {
    await Settings.restoreDefaults(sections);
    if (sections.includes('designReview')) {
      ThemePalette.selectTheme(ThemePalette.DEFAULT_THEME);
    }
    if (sections.includes('mobileAccess')) {
      await setMobile(false);
    }
    if (sections.includes('heidrunCodeDashboard')) {
      await HeidrunCodeDashboardLocalNetworkSettings.setEnabled(false);
    }
    if (sections.includes('agents')) {
      await loadAntigravityLink();
      if (antigravityLink.installed === true && antigravityLink.canChange === true) {
        await disableAntigravityLink();
      }
    }
  } finally {
    isRestoring.value = false;
    await nextTick();
    button.focus();
  }
}

function close() {
  if (isRestoring.value === false) {
    settingsModal.open = false;
  }
}
function onKey(e: KeyboardEvent) {
  if (e.key === "Escape") {
    // The window above Settings handles Escape first.
    if (guardWindow.isOpen || confirmDialog.open) {
      return;
    }
    // An open information card closes first: the key reaches the card, which closes alone.
    if (e.target instanceof Element && e.target.closest(".information-card-part.is-open") !== null) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    close();
  }
}
onMounted(() => window.addEventListener("keydown", onKey, true));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey, true));
</script>

<template>
  <div class="overlay" @mousedown.self="close">
    <dialog class="dialog dialog-lg dialog-instant dialog-nonmodal h-75" :inert="isRestoring" open aria-labelledby="settings-title">
      <div class="dialog-header">
        <div id="settings-title" class="dialog-title me-auto" role="heading" aria-level="2">{{ t("settingsModal.title") }}</div>
        <DialogCloseButton :title="t('settingsModal.closeTitle')" :label="t('settingsModal.closeLabel')" @click="close" />
      </div>
      <div class="dialog-body d-flex gap-3 overflow-y-auto">
        <nav class="nav flex-column theme-secondary align-self-start" :aria-label="t('settingsModal.sectionsLabel')">
          <button
            v-for="s in SECTIONS"
            :key="s.id"
            type="button"
            class="navigation-action nav-link justify-content-start"
            :class="{ active: settingsModal.section === s.id }"
            :aria-current="settingsModal.section === s.id ? 'page' : undefined"
            @click="settingsModal.section = s.id"
          >
            <Icon :name="s.icon" />
            <span>{{ t(s.labelKey) }}</span>
          </button>
        </nav>
        <section class="flex-fill overflow-y-auto d-flex flex-column gap-3">
          <h3 class="m-0 fw-semibold">{{ sectionLabel }}</h3>
          <SettingsGeneralSection v-if="settingsModal.section === 'general'" />
          <SettingsDesignSection v-else-if="settingsModal.section === 'designReview'" />
          <SettingsTerminalSection v-else-if="settingsModal.section === 'terminal'" />
          <SettingsTextDetectionSection v-else-if="settingsModal.section === 'textDetection'" />
          <SettingsAgentsSection v-else-if="settingsModal.section === 'agents'" />
          <SettingsHeidrunCodeDashboardSection v-else-if="settingsModal.section === 'heidrunCodeDashboard'" />
          <SettingsConfirmationsSection v-else-if="settingsModal.section === 'confirmations'" />
          <SettingsGuardsSection v-else-if="settingsModal.section === 'guards'" />
          <SettingsNotificationsSection v-else-if="settingsModal.section === 'notifications'" />
          <SettingsSidebarsSection v-else-if="settingsModal.section === 'sidebars'" />
          <SettingsDynamicTopicsSection v-else-if="settingsModal.section === 'dynamicTopics'" />
          <SettingsMobileAccessSection v-else-if="settingsModal.section === 'mobileAccess'" />
          <SettingsVoiceInputSection v-else-if="settingsModal.section === 'voiceInput'" />
          <template v-if="settingsModal.section !== 'guards'">
            <div class="border-top" aria-hidden="true"></div>
            <div class="d-flex flex-column gap-2">
              <div class="d-flex align-items-center gap-2">
                <button
                  type="button"
                  class="btn"
                  data-action="restore-section-defaults"
                  :title="t('settingsModal.restoreSectionTitle')"
                  :disabled="isRestoreDisabled([settingsModal.section])"
                  @click="restoreDefaults(false, $event)"
                >{{ t(restoreSectionLabelKey, { section: sectionLabel }) }}</button>
                <SettingsOptionHelp
                  :title-key="restoreSectionLabelKey"
                  :params="{ section: sectionLabel }"
                  :blocks="[{ titleKey: 'settingsHelp.howTitle', textKey: 'settingsModal.restoreSectionHelp' }]"
                />
              </div>
              <div v-if="settingsModal.section === 'general'" class="d-flex align-items-center gap-2">
                <button
                  type="button"
                  class="btn"
                  data-action="restore-all-defaults"
                  :title="t('settingsModal.restoreAllTitle')"
                  :disabled="isRestoreDisabled(restorableSections)"
                  @click="restoreDefaults(true, $event)"
                >{{ t('settingsModal.restoreAll') }}</button>
                <SettingsOptionHelp
                  title-key="settingsModal.restoreAll"
                  :blocks="[{ titleKey: 'settingsHelp.howTitle', textKey: 'settingsModal.restoreAllHelp' }]"
                />
              </div>
            </div>
          </template>
        </section>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: 60; background: var(--overlay); }
</style>
