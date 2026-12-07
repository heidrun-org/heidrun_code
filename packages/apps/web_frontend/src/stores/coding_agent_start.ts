import * as api from "../lib/api";
import { claudeObserverCommandFor, codexResumeCommandFor, startsNewInteractiveSession } from "../lib/launcher_agent_command";
import { settings } from "./settings";
import { t } from '../i18n/index';

// The start of a coding agent that Heidrun Code types in a pane: the observer mod of the Heidrun Code Dashboard for Claude Code, and the
// chat prepared on the shared Codex server for Codex (issue 969). Each free agent pane, each new tab or split that starts
// a coding agent, and each launcher that starts a coding agent goes through `prepareAgentCommand`, then, after the command
// is typed, through `reportPreparedCodexChat`.

/** The command line to type and the identifier of a prepared or reopened Codex chat, if known. */
export type PreparedAgentCommand = {
  /** The command line to type in the pane. */
  command: string;
  /** The native Codex chat identifier, or null when the command has no known Codex chat. */
  codexChatId: string | null;
};

/** The source that Herdr accepts for a Codex chat identifier. Herdr ignores another source, for example `heidrun:codex`. */
export const CODEX_AGENT_SESSION_SOURCE = "herdr:codex";

/**
 * The smallest step between two sequence numbers. A sequence number is a time in nanoseconds, larger than the largest
 * exact integer of JavaScript, so a step of 1 would be lost: near 2^61 the numbers are 256 apart.
 */
const REPORT_SEQUENCE_STEP = 1024;

/** The last sequence number of a report, so that two reports in the same millisecond still increase. */
let lastReportSequence = 0;

/**
 * Prepares the command line of a coding agent that Heidrun Code starts in a pane, just before it is typed.
 * - Claude Code: when the Settings option "Observe Claude Code for the Heidrun Code Dashboard" is on, the command loads the observer mod.
 *   When the mod is missing, Claude Code starts without it.
 * - Codex: Heidrun Code creates and names the chat on the shared Codex server, then the command is
 *   `codex resume '<chat identifier>'` with the other arguments. When the shared server cannot start the chat,
 *   preparation can use a temporary Codex process. If neither path can prepare the chat, an ordinary launch starts
 *   plain `codex`, and the Heidrun Code Dashboard shows the pane as unmatched.
 * Required tracking loads the Claude Code observer regardless of the global preference, retries a failed Codex
 * preparation once, and refuses an unprepared command. Other launches retain their existing fallback behavior.
 * @param command - The command line, already checked by the guards.
 * @param o - The folder, tab name, model, and whether this launch requires dashboard tracking.
 * @returns The command line to type, and the identifier of the prepared Codex chat, or null.
 */
export async function prepareAgentCommand(
  command: string,
  o: { cwd: string | null; name: string; model: string | null; isTrackingRequired?: boolean },
): Promise<PreparedAgentCommand> {
  const plain = { command, codexChatId: null };
  if ((settings.heidrunCodeDashboardClaudeObserver === true || o.isTrackingRequired === true)
    && startsNewInteractiveSession(command, "claude")) {
    try {
      const [modFolder, observationFolder] = await Promise.all([
        api.heidrunCodeDashboardClaudeObserverModPath(),
        api.heidrunCodeDashboardClaudeObservationFolder(),
      ]);
      if (typeof modFolder === "string" && typeof observationFolder === "string") {
        return { command: claudeObserverCommandFor(command, modFolder, observationFolder) ?? command, codexChatId: null };
      }
    } catch {
      // Claude Code starts without the observer mod.
    }
    if (o.isTrackingRequired === true) {
      throw new Error(t('agentsStore.trackingUnavailable'));
    }
    return plain;
  }
  if (o.cwd !== null && o.cwd !== "" && startsNewInteractiveSession(command, "codex")) {
    let chatId = await api.codexPrepareChat(o.cwd, o.name, o.model === "" ? null : o.model).catch(() => null);
    if (chatId === null && o.isTrackingRequired === true) {
      chatId = await api.codexPrepareChat(o.cwd, o.name, o.model === "" ? null : o.model).catch(() => null);
    }
    if (typeof chatId === "string") {
      const resumeCommand = codexResumeCommandFor(command, chatId);
      if (resumeCommand !== null) {
        return { command: resumeCommand, codexChatId: chatId };
      }
    }
  }
  if (o.isTrackingRequired === true) {
    throw new Error(t('agentsStore.trackingUnavailable'));
  }
  return plain;
}

/**
 * Tells Herdr the chat of a pane that started or reopened an identified Codex chat. Herdr reads the identifier
 * only for a coding agent that Herdr starts itself, and Heidrun Code types the command into the shell of the pane, so
 * Herdr needs this report to give the pane its `agent_session`. Required tracking throws when the report fails,
 * so the caller sends no issue prompt. Other launches keep the existing fallback behavior.
 * @param paneId - The pane where the command was typed.
 * @param prepared - What `prepareAgentCommand` gave.
 * @param isTrackingRequired - Whether a failed report must prevent the issue prompt from being sent.
 * @returns A promise that ends when the report is sent or has failed.
 */
export async function reportPreparedCodexChat(
  paneId: string,
  prepared: PreparedAgentCommand,
  isTrackingRequired = false,
): Promise<void> {
  if (prepared.codexChatId === null) {
    return;
  }
  lastReportSequence = Math.max(Date.now() * 1_000_000, lastReportSequence + REPORT_SEQUENCE_STEP);
  try {
    await api.request("pane.report_agent_session", {
      pane_id: paneId,
      source: CODEX_AGENT_SESSION_SOURCE,
      agent: "codex",
      seq: lastReportSequence,
      agent_session_id: prepared.codexChatId,
    });
  } catch (error) {
    console.warn(`Heidrun Code: Herdr did not record the Codex chat of the pane ${paneId}`, error);
    if (isTrackingRequired === true) {
      throw new Error(t('agentsStore.trackingUnavailable'));
    }
  }
}
