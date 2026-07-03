import type { TintTheme } from "./theme-engine";
import { generateThemeFromPrompt } from "./theme-engine";

export const SEED_THEMES: TintTheme[] = [
	generateThemeFromPrompt("desert sunrise warm and calm"),
	generateThemeFromPrompt("midnight ocean cool and bold"),
	generateThemeFromPrompt("forest mint soft and natural"),
	generateThemeFromPrompt("neon violet electric and vibrant"),
	generateThemeFromPrompt("sunset coral cozy and elegant"),
];
