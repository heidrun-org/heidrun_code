import { invoke } from '@tauri-apps/api/core';
import { shallowRef } from 'vue';
import { topicWordsOf } from '../lib/dynamic_topic_words';
import type { PaneInfo, TabInfo } from '../lib/types';

/** The coding agents with a saved title that Heidrun Code can observe. */
type Agent = 'claude' | 'codex';

/** A chat attached to a Pane by its native session identifier. */
type Chat = {
	/** The coding agent that owns the chat. */
	agent: Agent;
	/** The native session identifier. */
	id: string;
};

/** The saved titles of currently observed chats, by agent and identifier. */
type Titles = Record<Agent, Record<string, string>>;

const titles = shallowRef<Titles>({
	claude: {},
	codex: {},
});

let areTitlesObserved = true;

const genericNames = new Set(['', 'claude', 'claude code', 'codex']);
const openingWords = /^(?:(?:please|investigate|implement|review|explore|check|diagnose|understand|discuss|update|why|how|to)\s+)+/iu;

/**
 * Finds the single chat that can supply a name to each Tab with a default name.
 * @param tabs The Tabs of all current Workspaces.
 * @param panes The Panes and their current agent information.
 * @returns Chats by Tab identifier.
 */
export function chatTabTargets(tabs: readonly TabInfo[], panes: readonly PaneInfo[]): Map<string, Chat> {
	const agentPanes = new Map<string, PaneInfo | null>();
	for (const pane of panes) {
		if (pane.agent || pane.agent_session?.agent) {
			agentPanes.set(pane.tab_id, agentPanes.has(pane.tab_id) ? null : pane);
		}
	}
	const targets = new Map<string, Chat>();
	for (const tab of tabs) {
		const pane = agentPanes.get(tab.tab_id);
		const storedName = tab.label?.trim().toLowerCase() ?? '';
		const isDefaultName = genericNames.has(storedName) || storedName === String(tab.number);
		if (pane === null || pane === undefined || isDefaultName === false) {
			continue;
		}
		const agent = pane.agent ?? pane.agent_session?.agent;
		let id: string | null | undefined;
		if (agent === 'codex') {
			id = pane.agent_session?.agent === agent ? pane.agent_session.value : null;
		} else if (agent === 'claude') {
			id = pane.tokens?.hd_sid ?? (pane.agent_session?.agent === agent ? pane.agent_session.value : null);
		} else {
			continue;
		}
		if (id) {
			targets.set(tab.tab_id, {
				agent,
				id,
			});
		}
	}
	return targets;
}

/**
 * Makes a short label from the main phrase of a saved title, preserving its spelling.
 * @param title The full saved title.
 * @returns A compact label using up to four words from the title.
 */
export function shortChatTitle(title: string): string {
	const words = title.split(' ');
	const subject = title.replace(openingWords, '')
		.split(/[;:!?]|\s+(?:because|when|while|after)\s+/iu)[0].trim();
	const subjectWords = subject.split(' ');
	const topic = subjectWords.filter((word) => topicWordsOf(word).length > 0
		|| /^(?:[A-Z]{2,}|#\d+)$/.test(word));
	const label = words.length <= 4 ? title : (topic.length >= 2 ? topic : words).slice(0, 4).join(' ');
	const letters = Array.from(label);
	return letters.length <= 32 ? label : `${letters.slice(0, 31).join('').trimEnd()}…`;
}

/**
 * Returns the saved title when there is a specific name for this chat.
 * @param chat The chat whose saved name the Tab can display.
 * @returns The full name, or null until there is a specific saved name.
 */
export function savedChatTitle(chat: Chat | undefined): string | null {
	if (chat === undefined) {
		return null;
	}
	const title = titles.value[chat.agent][chat.id]?.replace(/\s+/gu, ' ').trim() ?? '';
	return genericNames.has(title.toLowerCase()) ? null : title;
}

/**
 * Reads changed titles and synchronizes the desktop file watches with the active chats.
 * @param targets The active chats that can supply Tab names.
 * @returns When the titles have been read.
 */
export async function refreshChatTabNames(targets: ReadonlyMap<string, Chat>): Promise<void> {
	const codex = new Set<string>();
	const claude = new Set<string>();
	for (const chat of targets.values()) {
		(chat.agent === 'codex' ? codex : claude).add(chat.id);
	}
	if (targets.size === 0 && areTitlesObserved === false) {
		return;
	}
	const next = await invoke<Titles>('chatTitles', {
		codex: Array.from(codex),
		claude: Array.from(claude),
	});
	areTitlesObserved = targets.size > 0;
	const current = titles.value;
	const changed = (['claude', 'codex'] as const).some((agent) => {
		const entries = Object.entries(next[agent]);
		return entries.length !== Object.keys(current[agent]).length
			|| entries.some(([id, title]) => current[agent][id] !== title);
	});
	if (changed) {
		titles.value = next;
	}
}
