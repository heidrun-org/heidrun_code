import { DiffPaneLabel } from '../lib/diff_pane_label';
import { allPanes, selectPane } from './session';
import { ViewPanes } from './view_panes';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	DiffPanes — opens the changes of a file in a diff pane
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

const pendingOpens = new Map<string, Promise<boolean>>();

/** Opens the changes of a file in a diff pane: a pane that shows the diff, read only, over a terminal that only waits. */
export class DiffPanes {
	/**
	 * Focuses the existing diff tab or opens a tab in the given workspace.
	 * @param workspaceId The workspace of Source Control.
	 * @param absolutePath The absolute path of the changed file.
	 * @param commit The full commit identifier for a committed comparison, or null for working changes.
	 * @returns True when the diff opens, or false when Herdr fails.
	 */
	static async openInNewTab(
		workspaceId: string,
		absolutePath: string,
		commit: string | null = null,
	): Promise<boolean> {
		const label = DiffPaneLabel.format(absolutePath, commit);
		const key = JSON.stringify([workspaceId, label]);
		const pending = pendingOpens.get(key);
		if (pending !== undefined) {
			return pending;
		}

		const pane = allPanes.value.find((pane) => pane.workspace_id === workspaceId && pane.label === label);
		if (pane !== undefined) {
			selectPane(pane);
			return true;
		}

		const opening = ViewPanes.openInNewTab(
			workspaceId,
			DiffPaneLabel.fileName(label) ?? absolutePath,
			label,
			'Below the diff pane of Heidrun',
		);
		pendingOpens.set(key, opening);
		try {
			return await opening;
		} finally {
			pendingOpens.delete(key);
		}
	}
}
