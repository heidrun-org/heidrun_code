<script setup lang="ts">
import { invoke } from '@tauri-apps/api/core';
import { openUrl } from '@tauri-apps/plugin-opener';
import { computed, ref, watch } from 'vue';
import { writeToClipboard } from '../lib/clipboard';
import { agoText } from '../lib/chat_dates';
import { GitLogAuthors, type GitLogAuthor } from '../lib/git_log_authors';
import { refContext, type RefContext } from '../lib/refs';
import { locale, t } from '../i18n/index';
import { chatAboutReference } from '../stores/chat_open';
import { currentGit } from '../stores/git';
import { DiffPanes } from '../stores/diff_panes';
import { state, toast } from '../stores/session';
import GitLogChangedFiles from './GitLogChangedFiles.vue';
import Icon from './Icon.vue';
import InformationCard from './InformationCard.vue';

/** A commit row returned by Git. */
type GitLogCommit = {
	/** The full commit identifier. */
	id: string;
	/** The date and time of authorship. */
	date: string;
	/** The compact commit message. */
	subject: string;
};

/** The author, message and files of the open commit. */
type GitLogDetails = {
	/** The author's name. */
	author: string;
	/** The full commit message. */
	message: string;
	/** The paths of the changed files. */
	files: string[];
};

const root = computed(() => currentGit.value?.root ?? null);
const commits = ref<GitLogCommit[] | null>(null);
const commitId = ref<string | null>(null);
const details = ref<GitLogDetails | null>(null);
const logError = ref('');
const detailsError = ref('');
const context = ref<RefContext | null>(null);
const authors = ref(new Map<string, GitLogAuthor>());
const brokenAvatars = ref(new Set<string>());
const author = computed(() => authors.value.get(commitId.value ?? ''));

const commitPage = computed(() => {
	const repository = context.value;
	const commit = commitId.value;
	if (repository?.base == null || repository.forge === null || commit === null) {
		return null;
	}
	const commitPath = repository.forge === 'github' ? 'commit' : '-/commit';
	return {
		forge: repository.forge,
		url: `${repository.base}/${commitPath}/${encodeURIComponent(commit)}`,
	};
});

const openTitle = computed(() => {
	if (commitPage.value === null) {
		return t('gitLogPanel.noCommitAddress');
	}
	return t('chatsPanel.forgeTitle', {
		forge: commitPage.value.forge === 'github' ? 'GitHub' : 'GitLab',
	});
});

const fullDate = computed(() => new Intl.DateTimeFormat(locale.value, {
	dateStyle: 'medium',
	timeStyle: 'short',
}));
watch([root, () => state.selectedWorkspaceId, () => currentGit.value?.last_sha], async ([folder], _, onCleanup) => {
	commits.value = null;
	commitId.value = null;
	logError.value = '';
	context.value = null;
	authors.value = new Map();
	if (folder === null) {
		return;
	}
	const request = new AbortController();
	const isCurrent = (): boolean => request.signal.aborted === false;
	onCleanup(() => request.abort());
	try {
		const history = await invoke<GitLogCommit[]>('gitLog', {
			root: folder,
		});
		if (isCurrent() === false) {
			return;
		}
		commits.value = history;
		const repository = await refContext(folder);
		if (isCurrent() === false) {
			return;
		}
		context.value = repository;
		if (repository.base !== null && repository.forge !== null) {
			const accounts = await GitLogAuthors.load(
				folder, new URL(repository.base), repository.forge, history.map((commit) => commit.id),
			);
			if (isCurrent()) {
				authors.value = accounts;
			}
		}
	} catch (error) {
		if (isCurrent() && commits.value === null) {
			logError.value = String(error);
		}
	}
}, { immediate: true });

let detailRequest = 0;

/**
 * Loads the commit before the Information card opens.
 * @param commit The identifier of the commit to inspect.
 * @returns When the details or error are ready to display.
 */
async function prepareCommit(commit: string): Promise<void> {
	const folder = root.value;
	if (folder === null) {
		return;
	}
	const request = ++detailRequest;
	commitId.value = commit;
	details.value = null;
	detailsError.value = '';
	try {
		const response = await invoke<GitLogDetails>('gitLogDetails', {
			root: folder,
			commit,
		});
		if (request === detailRequest && root.value === folder && commitId.value === commit) {
			details.value = response;
		}
	} catch (error) {
		if (request === detailRequest && root.value === folder && commitId.value === commit) {
			detailsError.value = String(error);
		}
	}
}

/**
 * Finds an avatar that can be displayed in a row or the Information card.
 * @param profile The hosted author, if one was found.
 * @returns The avatar address or null when it is unavailable.
 */
function avatarFor(profile: GitLogAuthor | undefined): string | null {
	const address = profile?.avatarUrl ?? null;
	return address !== null && brokenAvatars.value.has(address) === false ? address : null;
}

/**
 * Clears the selection when the matching Information card closes.
 * @param commit The identifier of the dismissed commit.
 * @returns Nothing.
 */
function dismissCommit(commit: string): void {
	if (commitId.value === commit) {
		detailRequest++;
		commitId.value = null;
	}
}

/**
 * Opens the current commit on the repository's hosting service.
 * @returns When the browser open request finishes.
 */
async function openCommitPage(): Promise<void> {
	if (commitPage.value === null) {
		return;
	}
	try {
		await openUrl(commitPage.value.url);
	} catch (error) {
		toast(String(error), 'error');
	}
}

/**
 * Copies the full identifier, including the part omitted in abbreviated displays.
 * @param commit The identifier to copy.
 * @returns When the copy succeeds or reports an error.
 */
async function copyCommit(commit: string): Promise<void> {
	try {
		await writeToClipboard(commit);
		toast(t('gitLogPanel.commitCopied'));
	} catch {
		toast(t('gitLogPanel.commitCopyFailed'), 'error');
	}
}

/**
 * Starts a coding-agent chat about the commit's web address.
 * @param commit The identifier used to label the new tab.
 * @param close The Information card's close function.
 * @returns When the launch attempt finishes.
 */
async function chatAboutCommit(commit: string, close: () => void): Promise<void> {
	const folder = root.value;
	const page = commitPage.value;
	if (folder === null || page === null || commit !== commitId.value) {
		return;
	}
	close();
	await chatAboutReference(page.url, commit.slice(0, 7), folder);
}

/**
 * Opens the selected commit's comparison in the Viewport.
 * @param commit The full commit identifier.
 * @param file The repository-relative path selected in the card.
 * @returns When the Diff pane has opened or reported an error.
 */
async function openFileDiff(commit: string, file: string): Promise<void> {
	const workspace = state.selectedWorkspaceId;
	const folder = root.value;
	if (workspace === null || folder === null || commit !== commitId.value) {
		return;
	}
	await DiffPanes.openInNewTab(workspace, `${folder}/${file}`, commit);
}
</script>

<template>
  <section class="git-log" :aria-label="t('gitLogPanel.title')">
    <h2 class="git-log-title fw-semibold mb-0">{{ t('gitLogPanel.title') }}</h2>
    <div class="git-log-body">
      <p v-if="root === null" class="git-log-status">{{ t('gitLogPanel.noRepository') }}</p>
      <p v-else-if="logError" class="git-log-status" role="alert">{{ logError }}</p>
      <p v-else-if="commits === null" class="git-log-status" role="status">{{ t('gitLogPanel.loading') }}</p>
      <p v-else-if="commits.length === 0" class="git-log-status">{{ t('gitLogPanel.empty') }}</p>
      <ul v-else class="git-log-commits" role="list">
        <li v-for="commit in commits" :key="commit.id" class="git-log-commit">
          <InformationCard
            class="git-log-card"
            placement="end"
            :label="commit.subject || t('gitLogPanel.noMessage')"
            :prepare="() => prepareCommit(commit.id)"
            @dismiss="dismissCommit(commit.id)"
          >
            <div class="git-log-row d-flex align-items-center gap-2">
              <img
                v-if="avatarFor(authors.get(commit.id))"
                class="git-log-avatar"
                :src="avatarFor(authors.get(commit.id)) ?? undefined"
                :title="authors.get(commit.id)?.handle"
                alt=""
                referrerpolicy="no-referrer"
                @error="brokenAvatars.add(authors.get(commit.id)?.avatarUrl ?? '')"
              />
              <Icon v-else name="person-circle" class="git-log-avatar text-body-secondary" />
              <div class="git-log-row-text">
                <span class="git-log-subject">{{ commit.subject || t('gitLogPanel.noMessage') }}</span>
                <time
                  class="git-log-relative-date text-body-secondary"
                  :datetime="commit.date"
                  :title="fullDate.format(new Date(commit.date))"
                >{{ agoText(Date.parse(commit.date), Date.now()) }}</time>
              </div>
            </div>
            <template #card="{ close }">
              <div v-if="commitId === commit.id" class="git-log-details">
                <p v-if="detailsError" role="alert">{{ detailsError }}</p>
                <p v-else-if="details === null" role="status">{{ t('gitLogPanel.loading') }}</p>
                <template v-else>
                  <header class="git-log-header d-flex align-items-start justify-content-between gap-2">
                    <div class="git-log-byline d-flex flex-column gap-2">
                      <time class="text-body-secondary" :datetime="commit.date">
                        {{ fullDate.format(new Date(commit.date)) }}
                      </time>
                      <div class="git-log-author d-flex align-items-center gap-2 text-body-secondary">
                        <img
                          v-if="avatarFor(author)"
                          class="git-log-avatar"
                          :src="avatarFor(author) ?? undefined"
                          alt=""
                          referrerpolicy="no-referrer"
                          @error="brokenAvatars.add(author?.avatarUrl ?? '')"
                        />
                        <Icon v-else name="person-circle" />
                        <span :title="details.author">{{ author?.handle ?? details.author }}</span>
                      </div>
                    </div>
                    <div class="btn-group flex-shrink-0" role="group" :aria-label="t('gitLogPanel.actions')">
                      <button
                        type="button"
                        class="btn"
                        :disabled="commitPage === null"
                        :title="openTitle"
                        :aria-label="openTitle"
                        @click="openCommitPage"
                      >
                        <Icon :name="commitPage?.forge ?? 'box-arrow-up-right'" />
                      </button>
                      <button
                        type="button"
                        class="btn"
                        :title="t('gitLogPanel.copyCommit')"
                        :aria-label="t('gitLogPanel.copyCommit')"
                        @click="copyCommit(commit.id)"
                      >
                        <Icon name="clipboard" />
                      </button>
                      <button
                        type="button"
                        class="btn"
                        :disabled="commitPage === null"
                        data-commit-chat
                        :title="t('gitLogPanel.chatAboutCommit')"
                        :aria-label="t('gitLogPanel.chatAboutCommit')"
                        @click="chatAboutCommit(commit.id, close)"
                      >
                        <Icon name="chat-dots" />
                      </button>
                    </div>
                  </header>
                  <hr class="git-log-divider">
                  <h3 class="git-log-section-title fw-semibold mb-1">{{ t('gitLogPanel.message') }}</h3>
                  <p class="git-log-message user-select-text mb-0">{{ details.message || t('gitLogPanel.noMessage') }}</p>
                  <hr class="git-log-divider">
                  <GitLogChangedFiles :files="details.files" @open="openFileDiff(commit.id, $event)" />
                </template>
              </div>
            </template>
          </InformationCard>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.git-log { flex: 1; min-height: 0; display: flex; flex-direction: column; font-size: var(--font-size); }
.git-log-title { padding: 8px 14px; font-size: inherit; }
.git-log-body { flex: 1; min-height: 0; overflow-y: auto; }
.git-log-status { padding: 8px 14px; }
.git-log-commits { list-style: none; margin: 0; padding: 0; }
.git-log-commit { list-style: none; }
.git-log-card.information-card-part { margin: 0; padding: 0; border-radius: 0; }
.git-log-card:focus-visible { outline-offset: -2px; }
.git-log-row { min-width: 0; padding: 4px 14px; white-space: nowrap; }
/* The date wraps as a whole and is clipped below the first line when space runs out. */
.git-log-row-text {
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  column-gap: 0.5rem;
  height: 1.5em;
  line-height: 1.5em;
  overflow: hidden;
}
.git-log-subject { max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
.git-log-relative-date { flex: 0 0 auto; font-size: 0.85em; }
.git-log-details { padding: 12px 16px; max-height: 70vh; overflow: auto; }
.git-log-byline { min-width: 0; overflow-wrap: anywhere; }
.git-log-message { white-space: pre-wrap; overflow-wrap: anywhere; }
.git-log-divider { border: 0; border-top: 1px solid var(--line); opacity: 1; margin: 12px 0; }
.git-log-section-title { font-size: inherit; }
.git-log-avatar { width: 1.25em; height: 1.25em; flex-shrink: 0; border-radius: 50%; object-fit: cover; }
</style>
