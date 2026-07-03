import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import type { TintTheme } from "../lib/theme-engine";
import { applyThemeToDocument, generateThemeFromPrompt } from "../lib/theme-engine";
import { SEED_THEMES } from "../lib/seed-themes";
import { addThemeToGallery, loadGalleryThemes } from "../lib/storage";

type ThemeContextValue = {
	activeTheme: TintTheme;
	gallery: TintTheme[];
	generate: (prompt: string) => TintTheme;
	selectTheme: (theme: TintTheme) => void;
	saveActiveToGallery: () => TintTheme[];
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [gallery, setGallery] = useState<TintTheme[]>(() => loadGalleryThemes());
	const [activeTheme, setActiveTheme] = useState<TintTheme>(() => {
		const initial = SEED_THEMES[0];
		applyThemeToDocument(initial);
		return initial;
	});

	const selectTheme = useCallback((theme: TintTheme) => {
		setActiveTheme(theme);
		applyThemeToDocument(theme);
	}, []);

	const generate = useCallback(
		(prompt: string) => {
			const theme = generateThemeFromPrompt(prompt);
			selectTheme(theme);
			return theme;
		},
		[selectTheme],
	);

	const saveActiveToGallery = useCallback(() => {
		const next = addThemeToGallery(activeTheme);
		setGallery(next);
		return next;
	}, [activeTheme]);

	const value = useMemo(
		() => ({ activeTheme, gallery, generate, selectTheme, saveActiveToGallery }),
		[activeTheme, gallery, generate, selectTheme, saveActiveToGallery],
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error("useThemeContext must be used within ThemeProvider");
	return ctx;
}
