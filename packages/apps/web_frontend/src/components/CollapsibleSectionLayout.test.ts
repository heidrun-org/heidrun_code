import { mount } from '@vue/test-utils';
import { afterEach, expect, it, vi } from 'vitest';
import CollapsibleSectionLayout from './CollapsibleSectionLayout.vue';

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Tests for section order, height allocation, and keyboard resizing
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

afterEach(() => vi.restoreAllMocks());

it('keeps three sections in order while folding, resizing, and changing the available height', async () => {
	let sidebarHeight = 300;
	let headerHeight = 20;
	let measure = () => {};
	vi.stubGlobal('ResizeObserver', class {
		constructor(callback: () => void) {
			measure = callback;
		}
		observe() {}
		disconnect() {}
	});
	vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
		if (this.matches('.section-layout')) {
			return new DOMRect(0, 0, 0, sidebarHeight);
		}
		if (this.matches('.section-divider')) {
			return new DOMRect(0, 0, 0, 5);
		}
		if (this.hasAttribute('data-contents')) {
			return new DOMRect(0, 0, 0, this.dataset.contents === 'first' ? 40 : 400);
		}
		return new DOMRect(0, 0, 0, this.textContent === '' ? 0 : headerHeight);
	});

	const sections = ['first', 'middle', 'last'].map((group) => ({
		group,
	}));
	const wrapper = mount(CollapsibleSectionLayout, {
		props: {
			sections,
			isCollapsed: () => true,
			sectionLabel: ({ group }) => group,
		},
		slots: {
			header: '<span>{{ params.section.group }}</span>',
			contents: '<span>Results</span>',
		},
	});
	const fold = async (...open: string[]) => wrapper.setProps({
		isCollapsed: ({ group }) => open.includes(group) === false,
	});
	const heights = () => wrapper.findAll('.results').map(({ element }) => (element as HTMLElement).style.height);
	const separators = () => wrapper.findAll('.resize-separator');
	try {
		expect(heights()).toEqual([]);
		expect(wrapper.findAll('.section-divider')).toHaveLength(2);
		expect(separators()).toHaveLength(0);

		await fold('middle');
		expect(heights()).toEqual(['230px']);
		expect(separators()).toHaveLength(0);

		await fold('first', 'middle');
		expect(heights()).toEqual(['40px', '190px']);
		expect(wrapper.element.lastElementChild?.getAttribute('data-group')).toBe('last');

		await fold('first', 'middle', 'last');
		expect(heights()).toEqual(['40px', '95px', '95px']);
		expect(separators()).toHaveLength(2);

		await fold('first', 'last');
		expect(separators()).toHaveLength(1);
		expect(separators()[0]?.element.nextElementSibling?.getAttribute('data-group')).toBe('middle');
		await separators()[0]?.trigger('keydown', {
			key: 'ArrowDown',
		});
		expect(heights()).toEqual(['56px', '174px']);
		const separator = separators()[0]!;
		const capture = vi.fn();
		Object.defineProperty(separator.element, 'setPointerCapture', {
			value: capture,
		});
		await separator.trigger('pointerdown', {
			pointerId: 1,
			button: 0,
			clientY: 100,
		});
		expect(capture).toHaveBeenCalledWith(1);
		expect(separator.classes()).toContain('is-dragging');
		await separator.trigger('pointermove', {
			pointerId: 1,
			clientY: 80,
		});
		expect(heights()).toEqual(['36px', '194px']);
		await separator.trigger('pointermove', {
			pointerId: 1,
			clientY: 100,
		});
		await separator.trigger('lostpointercapture');
		expect(separator.classes()).not.toContain('is-dragging');
		expect(heights()).toEqual(['56px', '174px']);

		await fold('last');
		expect(heights()).toEqual(['230px']);
		await fold('first', 'last');
		expect(heights()).toEqual(['56px', '174px']);

		sidebarHeight = 80;
		measure();
		await wrapper.vm.$nextTick();
		expect(heights()).toEqual(['24px', '24px']);
		expect(wrapper.findAll('section').map((section) => section.attributes('data-group'))).toEqual([
			'first', 'middle', 'last',
		]);

		sidebarHeight = 300;
		measure();
		await wrapper.vm.$nextTick();
		expect(heights()).toEqual(['56px', '174px']);

		sidebarHeight = 300.4;
		headerHeight = 20.25;
		await fold('first');
		const occupiedHeight = Number.parseFloat(heights()[0]!) + 3 * headerHeight + 10;
		expect(occupiedHeight).toBeLessThanOrEqual(sidebarHeight);
		expect(sidebarHeight - occupiedHeight).toBeLessThan(1);
	} finally {
		wrapper.unmount();
		vi.unstubAllGlobals();
	}
});
