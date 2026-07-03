import type { TintTheme } from "./theme-engine";
import { SEED_THEMES } from "./seed-themes";

const STORAGE_KEY = "tint-gallery-themes";

export function loadGalleryThemes(): TintTheme[] {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [...SEED_THEMES];
		const parsed = JSON.parse(raw) as TintTheme[];
		if (!Array.isArray(parsed) || parsed.length === 0) return [...SEED_THEMES];
		return parsed;
	} catch {
		return [...SEED_THEMES];
	}
}

export function saveGalleryThemes(themes: TintTheme[]): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(themes));
}

export function addThemeToGallery(theme: TintTheme): TintTheme[] {
	const existing = loadGalleryThemes();
	const withoutDuplicate = existing.filter((item) => item.id !== theme.id);
	const next = [theme, ...withoutDuplicate].slice(0, 24);
	saveGalleryThemes(next);
	return next;
}

export function resetGalleryToSeed(): TintTheme[] {
	saveGalleryThemes([...SEED_THEMES]);
	return [...SEED_THEMES];
}
