///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	DiffPaneLabel — writes and reads the label that marks a pane as a diff pane
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/** The text that starts the label of every diff pane. Herdr keeps the label, so it survives a restart of Heidrun Code. */
const LABEL_PREFIX = 'Heidrun diff: ';
const COMMIT_LABEL_PREFIX = 'Heidrun commit diff: ';

/** Writes and reads the label of a diff pane: the marker followed by the absolute path of the changed file. */
export class DiffPaneLabel {
	/**
	 * Writes the label of a diff pane.
	 * @param absolutePath The absolute path of the file whose changes the pane shows.
	 * @param commit The full commit identifier for a committed comparison, or null for working changes.
	 * @returns The label to give to the pane with the Herdr request `pane.rename`.
	 */
	static format(absolutePath: string, commit: string | null = null): string {
		if (commit !== null) {
			return `${COMMIT_LABEL_PREFIX}${commit} ${absolutePath}`;
		}
		return `${LABEL_PREFIX}${absolutePath}`;
	}

	/**
	 * Reads the absolute path of the file from the label of a pane.
	 * @param label The label of the pane, or null or undefined when the pane has no label.
	 * @returns The absolute path of the file, or null when the label does not mark a diff pane.
	 */
	static parse(label: string | null | undefined): string | null {
		if (label === null || label === undefined) {
			return null;
		}
		const commit = DiffPaneLabel.commit(label);
		if (commit !== null) {
			return label.slice(COMMIT_LABEL_PREFIX.length + commit.length + 1);
		}
		if (label.startsWith(LABEL_PREFIX) === false) {
			return null;
		}
		const absolutePath = label.slice(LABEL_PREFIX.length);
		if (absolutePath === '') {
			return null;
		}
		return absolutePath;
	}

	/**
	 * Reads the full object identifier in a committed comparison label.
	 * @param label The label kept by Herdr.
	 * @returns The commit identifier or null for other labels.
	 */
	static commit(label: string | null | undefined): string | null {
		if (label?.startsWith(COMMIT_LABEL_PREFIX) !== true) {
			return null;
		}
		const content = label.slice(COMMIT_LABEL_PREFIX.length);
		return /^(?:([0-9a-f]{40}|[0-9a-f]{64})) (?=\/)/i.exec(content)?.[1] ?? null;
	}

	/**
	 * Reads the name of the file from the label of a pane.
	 * @param label The label of the pane, or null or undefined when the pane has no label.
	 * @returns The last part of the absolute path, or null when the label does not mark a diff pane.
	 */
	static fileName(label: string | null | undefined): string | null {
		const absolutePath = DiffPaneLabel.parse(label);
		if (absolutePath === null) {
			return null;
		}
		const parts = absolutePath.split('/').filter((part) => part !== '');
		return parts[parts.length - 1] ?? absolutePath;
	}
}
