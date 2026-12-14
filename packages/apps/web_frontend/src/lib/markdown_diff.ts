import { diffArrays, diffWordsWithSpace } from 'diff';
import { Diff } from './diff';
import { renderMarkdown } from './markdown';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	MarkdownDiff — compare the visible content of two Markdown documents
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/** Matching blocks from the committed and working versions. */
type BlockPair = {
	/** Committed block, when present. */
	before?: Element;
	/** Working block, when present. */
	after?: Element;
	/** True when the unified display only needs the working block. */
	isBeforeHiddenInUnified?: boolean;
};

export class MarkdownDiff {
	/**
	 * Render both documents before comparing them so the highlights preserve Markdown structure.
	 * @param before The committed Markdown.
	 * @param after The working copy Markdown.
	 * @param mode The display layout.
	 * @returns Sanitized HTML with highlights, or null if both documents render identically.
	 */
	static render(before: string, after: string, mode: 'unified' | 'split'): string | null {
		const previous = document.createElement('template');
		const current = document.createElement('template');
		previous.innerHTML = renderMarkdown(before);
		current.innerHTML = renderMarkdown(after);
		if (previous.innerHTML === current.innerHTML) {
			return null;
		}

		const result = document.createElement('template');
		const pairs = this.compareChildren(previous.content, current.content, mode);
		if (mode === 'unified') {
			this.appendUnified(result.content, pairs);
		} else {
			for (const { before, after } of pairs) {
				for (const block of [before, after]) {
					const cell = document.createElement('div');
					cell.className = 'markdown-preview-cell';
					if (block !== undefined) {
						cell.append(block);
					}
					result.content.append(cell);
				}
			}
		}
		return result.innerHTML;
	}

	/**
	 * Keep matching blocks as context and compare each run of changed blocks in place.
	 * @param before The committed document or block container.
	 * @param after The working document or block container.
	 * @param mode The display layout.
	 * @returns Block pairs in display order.
	 */
	private static compareChildren(before: ParentNode, after: ParentNode, mode: 'unified' | 'split'): BlockPair[] {
		const previous = this.blocks(before);
		const current = this.blocks(after);
		const changes = diffArrays(previous, current, {
			comparator: (left, right) => left.html === right.html,
			maxEditLength: 300,
		});
		if (changes === undefined) {
			return [
				...previous.map(({ element }) => ({
					before: this.markBlock(element, 'removed'),
				})),
				...current.map(({ element }) => ({
					after: this.markBlock(element, 'added'),
				})),
			];
		}

		const result: BlockPair[] = [];
		let removed: Element[] = [];
		let added: Element[] = [];
		for (const change of changes) {
			const elements = change.value.map(({ element }) => element);
			if (change.removed === true) {
				removed = elements;
			} else if (change.added === true) {
				added = elements;
			} else {
				result.push(...this.compareBlocks(removed, added, mode));
				for (const element of elements) {
					result.push({
						before: mode === 'split' ? element.cloneNode(true) as Element : undefined,
						after: element,
					});
				}
				removed = [];
				added = [];
			}
		}
		return result.concat(this.compareBlocks(removed, added, mode));
	}

	/**
	 * Give significant top-level text the same treatment as rendered elements.
	 * @param container The sanitized and detached document or block container.
	 * @returns Rendered blocks and their markup for comparison.
	 */
	private static blocks(container: ParentNode) {
		const elements: Element[] = [];
		for (const node of Array.from(container.childNodes)) {
			if (node instanceof Element) {
				elements.push(node);
			} else if (node instanceof Text && node.data.trim() !== '') {
				const paragraph = document.createElement('p');
				paragraph.textContent = node.data;
				elements.push(paragraph);
			}
		}
		return elements.map((element) => ({
			element,
			html: element.outerHTML,
		}));
	}

	/**
	 * Pair adjacent replacement blocks and keep their visible formatting.
	 * @param removed The blocks removed from this location.
	 * @param added The blocks added at this location.
	 * @param mode The display layout.
	 * @returns The changed block pairs in display order.
	 */
	private static compareBlocks(removed: Element[], added: Element[], mode: 'unified' | 'split'): BlockPair[] {
		const result: BlockPair[] = [];
		for (let index = 0; index < Math.max(removed.length, added.length); index++) {
			const before = removed[index];
			const after = added[index];
			if (before === undefined || after === undefined || before.tagName !== after.tagName) {
				result.push({
					before: before === undefined ? undefined : this.markBlock(before, 'removed'),
					after: after === undefined ? undefined : this.markBlock(after, 'added'),
				});
				continue;
			}
			if (['UL', 'OL', 'BLOCKQUOTE'].includes(after.tagName)
				&& before.cloneNode(false).isEqualNode(after.cloneNode(false))) {
				const pairs = this.compareChildren(before, after, mode);
				after.replaceChildren();
				if (mode === 'unified') {
					this.appendUnified(after, pairs);
					result.push({
						after,
					});
				} else {
					before.replaceChildren();
					for (const pair of pairs) {
						if (pair.before !== undefined) {
							before.append(pair.before);
						}
						if (pair.after !== undefined) {
							after.append(pair.after);
						}
					}
					result.push({
						before,
						after,
					});
				}
				continue;
			}

			const changes = diffWordsWithSpace(before.textContent ?? '', after.textContent ?? '', {
				maxEditLength: 200,
			});
			const hasAddedText = changes?.some((change) => change.added === true) ?? false;
			const hasRemovedText = changes?.some((change) => change.removed === true) ?? false;
			if (changes !== undefined) {
				Diff.highlightText(before, changes, 'removed', 'diff-text-removed');
				Diff.highlightText(after, changes, 'added', 'diff-text-added');
			}
			const isInsertion = hasAddedText && hasRemovedText === false;
			result.push({
				before: isInsertion ? before : this.markBlock(before, 'removed'),
				after: this.markBlock(after, 'added'),
				isBeforeHiddenInUnified: isInsertion,
			});
		}
		return result;
	}

	/**
	 * Append unified changes in reading order, showing shared content once.
	 * @param container The element or document receiving the display.
	 * @param pairs The paired comparison blocks.
	 * @returns Nothing.
	 */
	private static appendUnified(container: ParentNode, pairs: BlockPair[]): void {
		for (const { before, after, isBeforeHiddenInUnified } of pairs) {
			if (before !== undefined && isBeforeHiddenInUnified !== true) {
				container.append(before);
			}
			if (after !== undefined) {
				container.append(after);
			}
		}
	}

	/**
	 * Give a changed block its background color.
	 * @param element The sanitized block.
	 * @param side The change displayed by the block.
	 * @returns The decorated block.
	 */
	private static markBlock(element: Element, side: 'added' | 'removed'): Element {
		element.classList.add(`diff-block-${side}`);
		return element;
	}
}
