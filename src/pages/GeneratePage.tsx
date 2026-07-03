import { useState } from "react";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { ThemePreview } from "../components/ThemePreview";
import { useThemeContext } from "../context/ThemeContext";

export function GeneratePage() {
	const { activeTheme, generate, saveActiveToGallery } = useThemeContext();
	const [prompt, setPrompt] = useState("desert sunrise warm and calm");
	const [saved, setSaved] = useState(false);

	const handleGenerate = () => {
		generate(prompt);
		setSaved(false);
	};

	const handleSave = () => {
		saveActiveToGallery();
		setSaved(true);
	};

	return (
		<div className="space-y-8">
			<section>
				<h1 className="font-display text-3xl font-semibold tracking-tight">Generate a theme</h1>
				<p className="mt-2 max-w-2xl text-[var(--text-secondary)]">
					Describe a mood in natural language. Tint builds color scales, gray ramps, and font
					pairings — then previews them on real components instantly.
				</p>
			</section>

			<Card>
				<label className="block text-sm font-medium">Theme prompt</label>
				<div className="mt-2 flex flex-col gap-3 sm:flex-row">
					<Input
						value={prompt}
						onChange={(event) => setPrompt(event.target.value)}
						placeholder="e.g. midnight ocean cool and bold"
						onKeyDown={(event) => {
							if (event.key === "Enter") handleGenerate();
						}}
					/>
					<Button onClick={handleGenerate} className="shrink-0">
						Generate
					</Button>
				</div>
				<p className="mt-3 text-xs text-[var(--text-secondary)]">
					Try audience suggestions live: "neon violet electric", "forest mint soft", "sunset coral
					cozy"
				</p>
			</Card>

			<ThemePreview theme={activeTheme} />

			<div className="flex items-center gap-3">
				<Button variant="secondary" onClick={handleSave}>
					Save to gallery
				</Button>
				{saved ? (
					<span className="text-sm text-[var(--accent-600)]">Saved to gallery</span>
				) : null}
			</div>
		</div>
	);
}
