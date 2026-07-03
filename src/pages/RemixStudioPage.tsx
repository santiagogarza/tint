import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ThemePreview } from "../components/ThemePreview";
import { useThemeContext } from "../context/ThemeContext";
import type { TintTheme } from "../lib/theme-engine";
import { addThemeToGallery } from "../lib/storage";

type Sliders = { warmth: number; contrast: number; saturation: number };

function applySliders(base: TintTheme, sliders: Sliders): TintTheme {
	const hueShift = (sliders.warmth - 50) * 0.3;
	const chromaScale = 0.6 + (sliders.saturation / 100) * 0.8;
	const lightShift = (sliders.contrast - 50) * 0.002;

	const adjust = (oklch: string, step: number): string => {
		const match = oklch.match(/oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/);
		if (!match) return oklch;
		let l = parseFloat(match[1]) + lightShift * (step > 500 ? -1 : 1);
		let c = parseFloat(match[2]) * chromaScale;
		let h = (parseFloat(match[3]) + hueShift + 360) % 360;
		l = Math.min(0.98, Math.max(0.15, l));
		c = Math.min(0.25, Math.max(0.04, c));
		return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
	};

	const accent = { ...base.accent };
	const gray = { ...base.gray };
	for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const) {
		accent[step] = adjust(base.accent[step], step);
		gray[step] = adjust(base.gray[step], step);
	}

	return {
		...base,
		id: `${base.id}-studio-${sliders.warmth}-${sliders.contrast}-${sliders.saturation}`,
		name: `${base.name} Remix`,
		accent,
		gray,
	};
}

function SliderControl({
	label,
	value,
	onChange,
}: {
	label: string;
	value: number;
	onChange: (value: number) => void;
}) {
	return (
		<div>
			<div className="mb-2 flex justify-between text-sm">
				<span className="font-medium">{label}</span>
				<span className="text-[var(--text-secondary)]">{value}</span>
			</div>
			<input
				type="range"
				min={0}
				max={100}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
				className="w-full accent-[var(--accent-500)]"
			/>
		</div>
	);
}

export function RemixStudioPage() {
	const { activeTheme, selectTheme } = useThemeContext();
	const [sliders, setSliders] = useState<Sliders>({
		warmth: 50,
		contrast: 50,
		saturation: 55,
	});
	const [saved, setSaved] = useState(false);

	const previewTheme = useMemo(
		() => applySliders(activeTheme, sliders),
		[activeTheme, sliders],
	);

	const handleSave = () => {
		addThemeToGallery(previewTheme);
		selectTheme(previewTheme);
		setSaved(true);
	};

	return (
		<div className="space-y-8">
			<section>
				<h1 className="font-display text-3xl font-semibold tracking-tight">Remix Studio</h1>
				<p className="mt-2 max-w-2xl text-[var(--text-secondary)]">
					Tweak warmth, contrast, and saturation with live preview — then save back to your gallery.
				</p>
			</section>

			<div className="grid gap-8 lg:grid-cols-[1fr_360px]">
				<ThemePreview theme={previewTheme} />
				<Card>
					<h2 className="font-display text-lg font-semibold">Controls</h2>
					<div className="mt-6 space-y-6">
						<SliderControl
							label="Warmth"
							value={sliders.warmth}
							onChange={(warmth) => setSliders((s) => ({ ...s, warmth }))}
						/>
						<SliderControl
							label="Contrast"
							value={sliders.contrast}
							onChange={(contrast) => setSliders((s) => ({ ...s, contrast }))}
						/>
						<SliderControl
							label="Saturation"
							value={sliders.saturation}
							onChange={(saturation) => setSliders((s) => ({ ...s, saturation }))}
						/>
					</div>
					<div className="mt-8 flex flex-col gap-3">
						<Button onClick={handleSave}>Save remix</Button>
						<Link to="/gallery" className="text-center text-sm text-[var(--accent-600)]">
						 View gallery
						</Link>
						{saved ? (
							<span className="text-sm text-[var(--accent-600)]">Saved to gallery</span>
						) : null}
					</div>
				</Card>
			</div>
		</div>
	);
}
