<script setup lang="ts">
import { computed, onBeforeUnmount, useId } from "vue";
import SkillsHelpCard from "./SkillsHelpCard.vue";
import { findAddress, skills } from "../../stores/skills";
import { t } from "../../i18n/index";
import { parseSkillFolderAddress } from "../../lib/skill_folder_address";

// The field of the source Code hosting: the web address of a folder on GitHub or GitLab, either one skill folder or a folder
// that holds several skill folders. The address is checked 500 milliseconds after the last key typed, because the check asks
// GitHub or GitLab for the list of the files below the folder.

const CHECK_DELAY_MS = 500;
let checkTimer = 0;
const inputId = useId();
const helpId = useId();
const isGitHubAddress = computed(() => parseSkillFolderAddress(skills.address)?.host === "github");

function onAddressInput(event: Event) {
  const address = (event.target as HTMLInputElement).value;
  skills.address = address;
  skills.addressNotice = "";
  window.clearTimeout(checkTimer);
  checkTimer = window.setTimeout(() => findAddress(address), CHECK_DELAY_MS);
}

/** Refreshes the GitHub folder immediately, including when a check is queued for the input. */
function refreshGitHubFolder(): void {
  window.clearTimeout(checkTimer);
  void findAddress(skills.address, true);
}

onBeforeUnmount(() => window.clearTimeout(checkTimer));
</script>

<template>
  <div class="d-flex flex-column gap-1">
    <div class="d-flex align-items-center gap-2">
      <label class="form-label m-0" :for="inputId">{{ t("settingsSkills.help_address_title") }}</label>
      <SkillsHelpCard topic="address" />
    </div>
    <div :id="helpId" class="form-text m-0">{{ t("settingsSkills.addressHelp") }}</div>
    <div class="d-flex gap-2">
      <input
        :id="inputId"
        class="form-control"
        type="text"
        spellcheck="false"
        :value="skills.address"
        :placeholder="t('settingsSkills.addressPlaceholder')"
        :aria-describedby="helpId"
        @input="onAddressInput"
      />
      <button
        v-if="isGitHubAddress"
        class="btn btn-outline-secondary"
        type="button"
        :disabled="skills.searching"
        @click="refreshGitHubFolder"
      >
        {{ t("settingsSkills.refreshGitHubFolder") }}
      </button>
    </div>
  </div>
</template>
