<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import { writeText } from '@tauri-apps/plugin-clipboard-manager';
import SettingsOptionHelp from "./SettingsOptionHelp.vue";
import SettingsSwitchRow from "./SettingsSwitchRow.vue";
import SettingsVoiceWordsEditor from "./SettingsVoiceWordsEditor.vue";
import { VoiceInput } from "../../lib/voice_input";
import { settings, VOICE_RECORDING_MAX_MINUTES } from "../../stores/settings";
import { voiceWords } from "../../stores/voice_words";
import { voiceInput } from "../../stores/voice_input";
import { locale, t } from "../../i18n/index";

// The Settings section of the voice input (issue 662): the switch, the language of the speech, the Whisper model with the
// state of its download, and the word replacement list (issue 836).

/** The blocks of the information card of the option "Enable voice input", in the order of the card. */
const ENABLE_HELP_BLOCKS = [
  { titleKey: "settingsHelp.whatTitle", textKey: "settingsHelp.voiceInput.what" },
  { titleKey: "settingsHelp.onTitle", textKey: "settingsHelp.voiceInput.on" },
  { titleKey: "settingsHelp.offTitle", textKey: "settingsHelp.voiceInput.off" },
] as const;

/** The blocks of the information card of the language, in the order of the card. */
const LANGUAGE_HELP_BLOCKS = [
  { titleKey: "settingsHelp.whatTitle", textKey: "settingsHelp.voiceInputLanguage.what" },
  { titleKey: "settingsHelp.howTitle", textKey: "settingsHelp.voiceInputLanguage.how" },
] as const;

/** The blocks of the information card of the model, in the order of the card. */
const MODEL_HELP_BLOCKS = [
  { titleKey: "settingsHelp.whatTitle", textKey: "settingsHelp.voiceInputModel.what" },
  { titleKey: "settingsHelp.howTitle", textKey: "settingsHelp.voiceInputModel.how" },
] as const;

const copyAction = ref<'audit' | 'data' | null>(null);
const copyStatus = ref<'copied' | 'failed' | null>(null);
let copyAttempt = 0;

watch(copyStatus, (status, _previousStatus, onCleanup) => {
  if (status === 'copied') {
    const timeout = window.setTimeout(() => {
      copyStatus.value = null;
    }, 2500);
    onCleanup(() => window.clearTimeout(timeout));
  }
});

/**
 * Writes text to the clipboard and shows the result beside the button that was pressed.
 * @param action The button that was pressed.
 * @param text The text to copy.
 * @returns A promise that resolves after the copy attempt.
 */
async function copyText(action: 'audit' | 'data', text: string): Promise<void> {
  const attempt = ++copyAttempt;
  copyAction.value = action;
  copyStatus.value = null;
  let status: 'copied' | 'failed' = 'copied';
  try {
    await writeText(text);
  } catch {
    status = 'failed';
  }
  if (attempt === copyAttempt) {
    copyStatus.value = status;
  }
}

/**
 * Quotes a saved value and escapes Markdown syntax so that the value is shown literally.
 * @param value The saved text.
 * @returns A quoted value on one Markdown line.
 */
function quoteWord(value: string): string {
  return JSON.stringify(value).replace(/[\\`*_{}<>\[\]~&]/g, '\\$&');
}

/** Copies the saved Word replacement list as Markdown. */
function copyWordData(): void {
  const title = t('settingsVoiceInput.wordsTitle');
  const whisperWrites = t('settingsVoiceInput.wordsWhisperWrites');
  const heidrunWrites = t('settingsVoiceInput.wordsHeidrunWrites');
  const rows = voiceWords.list.map((word) =>
    `- ${whisperWrites}: ${quoteWord(word.whisper_writes)} → ${heidrunWrites}: ${quoteWord(word.heidrun_writes)}`,
  );
  const body = rows.length > 0 ? rows.join('\n') : t('settingsVoiceInput.wordsNone');
  void copyText('data', `# ${title}\n\n${body}\n`);
}

/** The options of the language: the automatic choice, then each language with its name in the language of the window. */
const languageOptions = computed(() => {
  const names = new Intl.DisplayNames([locale.value], { type: "language" });
  const codes = voiceInput.options?.languages ?? [];
  return [
    { code: "auto", name: t("settingsVoiceInput.languageAutomatic") },
    ...codes.map((code) => {
      const name = names.of(code) ?? code;
      return { code, name: name.charAt(0).toLocaleUpperCase(locale.value) + name.slice(1) };
    }),
  ];
});

/** A size in bytes, written in megabytes or in gigabytes, like Finder writes it. */
function size(bytes: number): string {
  if (bytes >= 1_000_000_000) {
    return t("settingsVoiceInput.sizeGigabytes", { value: (bytes / 1_000_000_000).toFixed(1) });
  }
  return t("settingsVoiceInput.sizeMegabytes", { value: Math.round(bytes / 1_000_000) });
}

/** The options of the model: its identifier, its size, and a note for a model that understands only English. */
const modelOptions = computed(() =>
  (voiceInput.options?.models ?? []).map((model) => ({
    id: model.id,
    text: t(model.isEnglishOnly ? "settingsVoiceInput.modelEnglishOnly" : "settingsVoiceInput.model", { name: model.id, size: size(model.sizeBytes) }),
  })),
);

const chosenModel = computed(() => VoiceInput.chosenModel());
const isDownloading = computed(() => voiceInput.download.modelId !== null);
const percent = computed(() => VoiceInput.downloadPercent());

// The developer turns the option on or off. Turning it off throws away a recording that runs. Turning it on downloads the model.
watch(
  () => settings.voiceInput,
  (isOn) => {
    if (isOn === false) {
      void VoiceInput.cancel();
      return;
    }
    void VoiceInput.loadOptions()
      .then(() => VoiceInput.ensureChosenModel())
      .catch(() => {});
  },
);

/** The developer chooses another model: it downloads at once when it is not on the disk. */
function onModelChange(): void {
  voiceInput.download.error = null;
  void VoiceInput.ensureChosenModel();
}

onMounted(() => {
  if (voiceInput.options === null) {
    void VoiceInput.loadOptions().catch(() => {});
  }
});
function saveRecordingMinutes(event: Event, field: 'voiceRecordingMaxMinutes' | 'voiceRecordingWarningMinutes'): void {
  const input = event.target as HTMLInputElement;
  const minutes = input.valueAsNumber;
  if (Number.isFinite(minutes)) {
    if (field === 'voiceRecordingMaxMinutes') {
      settings.voiceRecordingMaxMinutes = Math.max(2, Math.min(VOICE_RECORDING_MAX_MINUTES, Math.round(minutes)));
      settings.voiceRecordingWarningMinutes = Math.min(
        settings.voiceRecordingWarningMinutes, settings.voiceRecordingMaxMinutes - 1,
      );
    } else {
      settings.voiceRecordingWarningMinutes = Math.max(1, Math.min(
        settings.voiceRecordingMaxMinutes - 1, Math.round(minutes),
      ));
    }
  }
  input.value = String(settings[field]);
}
</script>

<template>
  <div class="d-flex flex-column gap-3">
    <SettingsSwitchRow v-model="settings.voiceInput" :label="t('settingsVoiceInput.enableLabel')" data-option="voiceInput">
      <SettingsOptionHelp title-key="settingsVoiceInput.enableLabel" :blocks="ENABLE_HELP_BLOCKS" />
    </SettingsSwitchRow>

    <div class="d-flex flex-column gap-2" data-option="voiceInputLanguage">
      <div class="d-flex align-items-center gap-2">
        <label class="form-label m-0" for="voice-input-language">{{ t("settingsVoiceInput.languageTitle") }}</label>
        <SettingsOptionHelp title-key="settingsVoiceInput.languageTitle" :blocks="LANGUAGE_HELP_BLOCKS" />
      </div>
      <select id="voice-input-language" v-model="settings.voiceInputLanguage" class="form-control" :disabled="settings.voiceInput === false">
        <option v-for="option in languageOptions" :key="option.code" :value="option.code">{{ option.name }}</option>
      </select>
    </div>

    <div class="d-flex flex-column gap-2" data-option="voiceInputModel">
      <div class="d-flex align-items-center gap-2">
        <label class="form-label m-0" for="voice-input-model">{{ t("settingsVoiceInput.modelTitle") }}</label>
        <SettingsOptionHelp title-key="settingsVoiceInput.modelTitle" :blocks="MODEL_HELP_BLOCKS" />
      </div>
      <select id="voice-input-model" v-model="settings.voiceInputModel" class="form-control" :disabled="settings.voiceInput === false || isDownloading" @change="onModelChange">
        <option v-for="option in modelOptions" :key="option.id" :value="option.id">{{ option.text }}</option>
      </select>
      <template v-if="settings.voiceInput && chosenModel !== null">
        <div v-if="isDownloading" class="d-flex flex-column gap-1" role="status">
          <div class="form-text">{{ t("settingsVoiceInput.downloading", { percent: percent ?? 0 }) }}</div>
          <div class="progress" role="progressbar" :aria-label="t('settingsVoiceInput.downloadingLabel')" :aria-valuenow="percent ?? 0" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar" :style="{ width: `${percent ?? 0}%` }"></div>
          </div>
        </div>
        <div v-else-if="voiceInput.download.error !== null" class="d-flex align-items-center gap-2" role="alert">
          <span class="form-text m-0">{{ t("settingsVoiceInput.downloadFailed") }}</span>
          <button type="button" class="btn" @click="onModelChange">{{ t("settingsVoiceInput.tryAgain") }}</button>
        </div>
        <div v-else-if="chosenModel.isDownloaded" class="form-text" role="status">{{ t("settingsVoiceInput.modelDownloaded") }}</div>
        <div v-else class="d-flex align-items-center gap-2">
          <span class="form-text m-0">{{ t("settingsVoiceInput.modelMissing") }}</span>
          <button type="button" class="btn" @click="onModelChange">{{ t("settingsVoiceInput.download") }}</button>
        </div>
      </template>
    </div>

    <div class="d-flex flex-column gap-2" data-option="voiceRecordingMaxMinutes">
      <div class="d-flex align-items-center gap-2">
        <label class="form-label m-0" for="recordingMaximum">{{ t('settingsVoiceInput.recordingMaximum') }}</label>
        <SettingsOptionHelp
          title-key="settingsVoiceInput.recordingMaximum"
          :blocks="[
            { titleKey: 'settingsHelp.whatTitle', textKey: 'settingsVoiceInput.recordingMaximumHelp' },
            { titleKey: 'settingsHelp.howTitle', textKey: 'settingsHelp.recordingMaximum.how' },
          ]"
        />
      </div>
      <input
        id="recordingMaximum"
        type="number"
        class="form-control"
        min="2"
        :max="VOICE_RECORDING_MAX_MINUTES"
        :value="settings.voiceRecordingMaxMinutes"
        :disabled="settings.voiceInput === false"
        @change="saveRecordingMinutes($event, 'voiceRecordingMaxMinutes')"
      />
    </div>

    <div class="d-flex flex-column gap-2" data-option="voiceRecordingWarningMinutes">
      <div class="d-flex align-items-center gap-2">
        <label class="form-label m-0" for="recordingWarning">{{ t('settingsVoiceInput.recordingWarning') }}</label>
        <SettingsOptionHelp
          title-key="settingsVoiceInput.recordingWarning"
          :blocks="[
            { titleKey: 'settingsHelp.whatTitle', textKey: 'settingsVoiceInput.recordingWarningHelp' },
            { titleKey: 'settingsHelp.howTitle', textKey: 'settingsHelp.recordingWarning.how' },
          ]"
        />
      </div>
      <input
        id="recordingWarning"
        type="number"
        class="form-control"
        min="1"
        :max="settings.voiceRecordingMaxMinutes - 1"
        :value="settings.voiceRecordingWarningMinutes"
        :disabled="settings.voiceInput === false"
        @change="saveRecordingMinutes($event, 'voiceRecordingWarningMinutes')"
      />
    </div>

    <section class="d-flex flex-column gap-2" aria-labelledby="voice-words-copy-heading">
      <h4 id="voice-words-copy-heading" class="form-label m-0">{{ t('settingsVoiceInput.wordsCopyTitle') }}</h4>
      <div class="d-flex flex-wrap align-items-center gap-3">
        <div class="d-flex flex-wrap align-items-center gap-2" data-option="voiceWordsAudit">
          <button type="button" class="btn small" @click="copyText('audit', t('settingsVoiceInput.auditPrompt'))">
            {{ t('settingsVoiceInput.auditCopy') }}
          </button>
          <SettingsOptionHelp
            title-key="settingsVoiceInput.auditCopy"
            :blocks="[
              { titleKey: 'settingsHelp.howTitle', textKey: 'settingsVoiceInput.auditHelp' },
              { titleKey: 'settingsVoiceInput.auditWordsTitle', textKey: 'settingsVoiceInput.auditWordsHelp' },
              { titleKey: 'settingsVoiceInput.auditConversationsTitle', textKey: 'settingsVoiceInput.auditConversationsHelp' },
            ]"
          />
          <span role="status">
            <template v-if="copyAction === 'audit' && copyStatus === 'copied'">{{ t('settingsVoiceInput.copied') }}</template>
            <template v-else-if="copyAction === 'audit' && copyStatus === 'failed'">{{ t('settingsVoiceInput.auditCopyFailed') }}</template>
          </span>
        </div>
        <div class="d-flex align-items-center gap-2" data-option="voiceWordsCopy">
          <button
            type="button"
            class="btn small"
            :disabled="voiceWords.isRead === false || voiceWords.fileError !== null"
            @click="copyWordData"
          >
            {{ t('settingsVoiceInput.wordsCopy') }}
          </button>
          <SettingsOptionHelp
            title-key="settingsVoiceInput.wordsCopy"
            :blocks="[{ titleKey: 'settingsHelp.whatTitle', textKey: 'settingsVoiceInput.wordsCopyHelp' }]"
          />
          <span role="status">
            <template v-if="copyAction === 'data' && copyStatus === 'copied'">{{ t('settingsVoiceInput.copied') }}</template>
            <template v-else-if="copyAction === 'data' && copyStatus === 'failed'">{{ t('settingsVoiceInput.wordsCopyFailed') }}</template>
          </span>
        </div>
      </div>
    </section>

    <SettingsVoiceWordsEditor />
  </div>
</template>
