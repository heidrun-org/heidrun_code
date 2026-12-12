import { computed, ref, watch } from "vue";
import { ThemePalette } from '../design/theme_palette';
import { settings, SETTINGS_STORAGE_KEY } from './settings';

export const THEME_OPTIONS = [
  { id: "system", labelKey: "themeMenu.system", icon: "circle-half" },
  { id: "dark", labelKey: "themeMenu.dark", icon: "moon-stars" },
  { id: "light", labelKey: "themeMenu.light", icon: "sun" },
] as const;

const query = window.matchMedia("(prefers-color-scheme: dark)");
const systemIsDark = ref(query.matches);
const sharedAppearance = ref<typeof settings.theme | null>(null);
query.addEventListener("change", (event) => {
  systemIsDark.value = event.matches;
});

/** The theme in use: "light" or "dark" (the operating system's choice when the setting is "system"). */
export const resolvedTheme = computed<"light" | "dark">(() => {
	const appearance = sharedAppearance.value ?? settings.theme;
	if (appearance === 'system') {
		return systemIsDark.value ? 'dark' : 'light';
	}
	return appearance;
});

/** Follows shared appearance preferences in the Separate Heidrun Code Dashboard window. */
export class Theme {
	/**
	 * Reads shared preferences and listens for changes made by the main window.
	 * @returns Nothing.
	 */
	static followSharedPreferences(): void {
		window.addEventListener('storage', Theme._onStorage);
		Theme._reloadAppearance();
		ThemePalette.reloadSavedTheme();
	}

	/**
	 * Updates only the local appearance state so a read does not write settings back to the main window.
	 * @returns Nothing.
	 */
	private static _reloadAppearance(): void {
		let appearance: unknown;
		try {
			const saved = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) ?? 'null');
			appearance = saved?.theme;
		} catch {
			appearance = null;
		}
		sharedAppearance.value = appearance === 'light' || appearance === 'dark' ? appearance : 'system';
	}

	/**
	 * Refreshes the appearance or Color theme when the corresponding shared preference changes.
	 * @param event - Storage change from another window.
	 * @returns Nothing.
	 */
	private static _onStorage(event: StorageEvent): void {
		if (event.storageArea !== localStorage) {
			return;
		}
		if (event.key === SETTINGS_STORAGE_KEY || event.key === null) {
			Theme._reloadAppearance();
		}
		if (event.key === ThemePalette.STORAGE_KEY || event.key === null) {
			ThemePalette.reloadSavedTheme();
		}
	}
}

/** CSS class of the code colours (diff pane, file view pane): the one matching the theme of the application (issue #446). */
export const codeThemeClass = computed(() => (resolvedTheme.value === "light" ? "github-light" : "github-dark"));

/** True when the code colours are dark (the file editor uses it for its own base colours). */
export const codeIsDark = computed(() => codeThemeClass.value !== "github-light");

watch(
  resolvedTheme,
  (theme) => {
    document.documentElement.dataset.theme = theme;
    // Bootstrap reads the theme from this attribute, for the close button, the arrow of a select, and the check box.
    document.documentElement.dataset.bsTheme = theme;
    ThemePalette.activate(theme);
  },
  { immediate: true },
);
