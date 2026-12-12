import { describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";

describe("the theme", () => {
  it("is written in data-theme for the application, and in data-bs-theme for Bootstrap", async () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: () => {} }));
    const { settings } = await import("./settings");
    await import("./theme");

    settings.theme = "light";
    await nextTick();
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement.dataset.bsTheme).toBe("light");

    settings.theme = "dark";
    await nextTick();
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.dataset.bsTheme).toBe("dark");
  });

  it("gives the code colors of the same theme as the application, and no other choice exists", async () => {
    vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener: () => {} }));
    const { settings } = await import("./settings");
    const { codeThemeClass, codeIsDark } = await import("./theme");

    settings.theme = "light";
    await nextTick();
    expect(codeThemeClass.value).toBe("github-light");
    expect(codeIsDark.value).toBe(false);

    settings.theme = "dark";
    await nextTick();
    expect(codeThemeClass.value).toBe("github-dark");
    expect(codeIsDark.value).toBe(true);
  });
});

it('follows changes to shared appearance and Color theme without changing the local settings store', async () => {
	const { settings, SETTINGS_STORAGE_KEY } = await import('./settings');
	const { ThemePalette } = await import('../design/theme_palette');
	const { Theme } = await import('./theme');

	settings.theme = 'dark';
	await nextTick();
	localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({
		theme: 'light',
	}));
	Theme.followSharedPreferences();
	await nextTick();
	const root = document.documentElement;
	expect(root.dataset.theme).toBe('light');

	localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({
		theme: 'dark',
	}));
	window.dispatchEvent(new StorageEvent('storage', {
		key: SETTINGS_STORAGE_KEY,
		storageArea: localStorage,
	}));
	await nextTick();
	expect(root.dataset.theme).toBe('dark');
	expect(root.dataset.bsTheme).toBe('dark');

	localStorage.setItem(ThemePalette.STORAGE_KEY, 'forest');
	window.dispatchEvent(new StorageEvent('storage', {
		key: ThemePalette.STORAGE_KEY,
		storageArea: localStorage,
	}));
	expect(root.style.getPropertyValue('--bg')).toBe('#1d2620');

	const systemSettings = JSON.stringify({
		theme: 'system',
	});
	localStorage.setItem(SETTINGS_STORAGE_KEY, systemSettings);
	window.dispatchEvent(new StorageEvent('storage', {
		key: SETTINGS_STORAGE_KEY,
		storageArea: localStorage,
	}));
	await nextTick();
	expect(root.dataset.theme).toBe('light');
	expect(root.style.getPropertyValue('--bg')).toBe('#f2f6f1');
	expect(settings.theme).toBe('dark');
	expect(localStorage.getItem(SETTINGS_STORAGE_KEY)).toBe(systemSettings);
});
