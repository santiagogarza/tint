export type ThemeScale = Record<
	50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900,
	string
>;

export type TintTheme = {
	id: string;
	name: string;
	prompt: string;
	hue: number;
	chroma: number;
	lightness: number;
	accent: ThemeScale;
	gray: ThemeScale;
	fontDisplay: string;
	fontBody: string;
	createdAt: string;
};

const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

const HUE_KEYWORDS: Record<string, number> = {
	red: 25,
	coral: 35,
	orange: 55,
	sunset: 45,
	gold: 75,
	yellow: 95,
	lime: 120,
	green: 145,
	forest: 155,
	mint: 165,
	teal: 185,
	cyan: 200,
	ocean: 220,
	blue: 250,
	indigo: 265,
	purple: 290,
	violet: 305,
	lavender: 295,
	pink: 340,
	rose: 15,
	warm: 45,
	cool: 230,
	calm: 210,
	bold: 280,
	neon: 310,
	dark: 260,
	light: 240,
	desert: 55,
	midnight: 270,
	aurora: 175,
};

const FONT_PAIRS: Array<{ display: string; body: string; keywords: string[] }> =
	[
		{
			display: "Fraunces",
			body: "Source Sans 3",
			keywords: ["warm", "sunset", "desert", "gold", "cozy"],
		},
		{
			display: "Space Grotesk",
			body: "Inter",
			keywords: ["tech", "modern", "bold", "neon", "cyber"],
		},
		{
			display: "Playfair Display",
			body: "Lora",
			keywords: ["elegant", "luxury", "calm", "serene"],
		},
		{
			display: "DM Sans",
			body: "Inter",
			keywords: ["clean", "minimal", "light", "soft"],
		},
		{
			display: "Outfit",
			body: "Work Sans",
			keywords: ["playful", "fun", "bright", "vibrant"],
		},
	];

function hashString(input: string): number {
	let hash = 2166136261;
	for (let i = 0; i < input.length; i += 1) {
		hash ^= input.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return hash >>> 0;
}

function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}

function oklch(l: number, c: number, h: number): string {
	return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
}

function buildScale(hue: number, chroma: number, isGray: boolean): ThemeScale {
	const scale: Partial<ThemeScale> = {};
	for (const step of SCALE_STEPS) {
		const t = step / 900;
		const lightness = isGray ? 0.98 - t * 0.78 : 0.97 - t * 0.72;
		const stepChroma = isGray
			? clamp(chroma * 0.15 + 0.005, 0.005, 0.02)
			: clamp(chroma * (1 - Math.abs(t - 0.55) * 1.4), 0.04, chroma);
		scale[step] = oklch(lightness, stepChroma, hue);
	}
	return scale as ThemeScale;
}

function extractHue(prompt: string, seed: number): number {
	const words = prompt.toLowerCase().split(/\W+/).filter(Boolean);
	const matches = words
		.map((word) => HUE_KEYWORDS[word])
		.filter((value): value is number => value !== undefined);

	if (matches.length > 0) {
		const avg = matches.reduce((sum, value) => sum + value, 0) / matches.length;
		return (avg + (seed % 24) - 12 + 360) % 360;
	}

	return seed % 360;
}

function extractChroma(prompt: string, seed: number): number {
	const lower = prompt.toLowerCase();
	let chroma = 0.14 + (seed % 40) / 400;

	if (/bold|vibrant|neon|electric|saturated/.test(lower)) chroma += 0.06;
	if (/muted|soft|pastel|calm|subtle/.test(lower)) chroma -= 0.05;
	if (/dark|midnight|noir/.test(lower)) chroma -= 0.02;

	return clamp(chroma, 0.06, 0.22);
}

function pickFonts(prompt: string, seed: number): { display: string; body: string } {
	const lower = prompt.toLowerCase();
	for (const pair of FONT_PAIRS) {
		if (pair.keywords.some((keyword) => lower.includes(keyword))) {
			return { display: pair.display, body: pair.body };
		}
	}
	const index = seed % FONT_PAIRS.length;
	return {
		display: FONT_PAIRS[index].display,
		body: FONT_PAIRS[index].body,
	};
}

function titleCase(prompt: string): string {
	const trimmed = prompt.trim();
	if (!trimmed) return "Untitled Theme";
	return trimmed
		.split(/\s+/)
		.slice(0, 4)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
		.join(" ");
}

export function generateThemeFromPrompt(prompt: string): TintTheme {
	const normalized = prompt.trim().toLowerCase();
	const seed = hashString(normalized || "default");
	const hue = extractHue(normalized, seed);
	const chroma = extractChroma(normalized, seed);
	const fonts = pickFonts(normalized, seed);
	const name = titleCase(prompt);

	return {
		id: `theme-${seed.toString(16)}`,
		name,
		prompt: prompt.trim(),
		hue,
		chroma,
		lightness: 0.58,
		accent: buildScale(hue, chroma, false),
		gray: buildScale(hue, chroma * 0.3, true),
		fontDisplay: fonts.display,
		fontBody: fonts.body,
		createdAt: new Date().toISOString(),
	};
}

export function remixTheme(base: TintTheme, tweak: string): TintTheme {
	const combined = `${base.prompt} ${tweak}`.trim();
	const remixed = generateThemeFromPrompt(combined);
	return {
		...remixed,
		id: `theme-${hashString(`${base.id}-${tweak}`).toString(16)}`,
		name: `${base.name} Remix`,
		prompt: combined,
	};
}

export function applyThemeToDocument(theme: TintTheme): void {
	const root = document.documentElement;
	const setScale = (prefix: string, scale: ThemeScale) => {
		for (const step of SCALE_STEPS) {
			root.style.setProperty(`--${prefix}-${step}`, scale[step]);
		}
	};

	setScale("accent", theme.accent);
	setScale("gray", theme.gray);
	root.style.setProperty("--font-display", `"${theme.fontDisplay}", system-ui, sans-serif`);
	root.style.setProperty("--font-body", `"${theme.fontBody}", system-ui, sans-serif`);
	root.style.setProperty("--surface", theme.gray[50]);
	root.style.setProperty("--surface-elevated", theme.gray[100]);
	root.style.setProperty("--text-primary", theme.gray[900]);
	root.style.setProperty("--text-secondary", theme.gray[600]);
	root.style.setProperty("--border", theme.gray[200]);
}

export function themeToCssVariables(theme: TintTheme): string {
	const lines: string[] = [":root {"];
	for (const step of SCALE_STEPS) {
		lines.push(`  --accent-${step}: ${theme.accent[step]};`);
		lines.push(`  --gray-${step}: ${theme.gray[step]};`);
	}
	lines.push(`  --font-display: "${theme.fontDisplay}", system-ui, sans-serif;`);
	lines.push(`  --font-body: "${theme.fontBody}", system-ui, sans-serif;`);
	lines.push(`  --radius-card: 16px;`);
	lines.push(`  --radius-button: 10px;`);
	lines.push(`  --radius-input: 8px;`);
	lines.push("}");
	return lines.join("\n");
}
