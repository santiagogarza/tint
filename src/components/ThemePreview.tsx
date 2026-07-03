import type { TintTheme } from "../lib/theme-engine";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";
import { Input } from "./Input";
import { SwatchRow } from "./Swatch";

export function ThemePreview({ theme }: { theme: TintTheme }) {
	const swatches = [
		{ color: theme.accent[500], label: "500" },
		{ color: theme.accent[300], label: "300" },
		{ color: theme.accent[700], label: "700" },
		{ color: theme.gray[200], label: "gray" },
		{ color: theme.gray[900], label: "text" },
	];

	return (
		<Card>
			<div className="mb-4 flex items-start justify-between gap-4">
				<div>
					<p className="font-display text-xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>
						{theme.name}
					</p>
					<p className="mt-1 text-sm text-[var(--text-secondary)]">"{theme.prompt}"</p>
				</div>
				<Badge tone="accent">Live preview</Badge>
			</div>

			<SwatchRow colors={swatches} />

			<div className="mt-6 grid gap-4 md:grid-cols-2">
				<div className="space-y-3">
					<Input placeholder="Sample input" defaultValue="Theme-aware field" />
					<div className="flex gap-2">
						<Button>Primary</Button>
						<Button variant="secondary">Secondary</Button>
					</div>
				</div>
				<div
					className="flex items-center justify-center p-6 text-sm text-[var(--text-secondary)]"
					style={{
						borderRadius: "var(--radius-card)",
						background: `linear-gradient(135deg, ${theme.accent[100]}, ${theme.gray[100]})`,
					}}
				>
					Gradient surface using accent + gray scales
				</div>
			</div>
		</Card>
	);
}
