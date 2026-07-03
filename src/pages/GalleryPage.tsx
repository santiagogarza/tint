import { useState } from "react";
import { Badge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Input } from "../components/Input";
import { SwatchRow } from "../components/Swatch";
import { useThemeContext } from "../context/ThemeContext";
import { remixTheme } from "../lib/theme-engine";

export function GalleryPage() {
	const { gallery, activeTheme, selectTheme } = useThemeContext();
	const [remixTweak, setRemixTweak] = useState("warmer and softer");

	const handleRemix = () => {
		const remixed = remixTheme(activeTheme, remixTweak);
		selectTheme(remixed);
	};

	return (
		<div className="space-y-8">
			<section>
				<h1 className="font-display text-3xl font-semibold tracking-tight">Theme gallery</h1>
				<p className="mt-2 max-w-2xl text-[var(--text-secondary)]">
					Browse saved themes, apply one instantly, or remix the active theme with a quick tweak.
				</p>
			</section>

			<Card>
				<div className="flex flex-col gap-3 sm:flex-row sm:items-end">
					<div className="flex-1">
						<label className="block text-sm font-medium">Remix active theme</label>
						<Input
							className="mt-2"
							value={remixTweak}
							onChange={(event) => setRemixTweak(event.target.value)}
							placeholder="e.g. warmer accent, softer grays"
						/>
					</div>
					<Button onClick={handleRemix}>Remix</Button>
				</div>
				<p className="mt-2 text-xs text-[var(--text-secondary)]">
					Remix Studio (coming soon) will expand this into a full slider-based editor.
				</p>
			</Card>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{gallery.map((theme) => {
					const selected = theme.id === activeTheme.id;
					return (
						<button
							key={theme.id}
							type="button"
							onClick={() => selectTheme(theme)}
							className={`text-left transition-shadow ${
								selected ? "ring-2 ring-[var(--accent-400)]" : "hover:shadow-md"
							}`}
						>
							<Card className="h-full">
								<div className="mb-3 flex items-center justify-between">
									<p className="font-display font-semibold">{theme.name}</p>
									{selected ? <Badge tone="accent">Active</Badge> : null}
								</div>
								<p className="mb-4 line-clamp-2 text-sm text-[var(--text-secondary)]">
									{theme.prompt}
								</p>
								<SwatchRow
									colors={[
										{ color: theme.accent[500], label: "500" },
										{ color: theme.accent[300], label: "300" },
										{ color: theme.gray[700], label: "700" },
									]}
								/>
							</Card>
						</button>
					);
				})}
			</div>
		</div>
	);
}
