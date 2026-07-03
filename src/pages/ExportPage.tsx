import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ThemePreview } from "../components/ThemePreview";
import { useThemeContext } from "../context/ThemeContext";
import {
	downloadTextFile,
	exportRulesMarkdown,
	exportSkillMarkdown,
} from "../lib/export";

export function ExportPage() {
	const { activeTheme } = useThemeContext();

	const slug = activeTheme.name.toLowerCase().replace(/\s+/g, "-");

	return (
		<div className="space-y-8">
			<section>
				<h1 className="font-display text-3xl font-semibold tracking-tight">Export for agents</h1>
				<p className="mt-2 max-w-2xl text-[var(--text-secondary)]">
					Download Cursor rules and skill files so your agent inherits the active theme's tokens,
					typography, and voice.
				</p>
			</section>

			<ThemePreview theme={activeTheme} />

			<div className="grid gap-4 sm:grid-cols-2">
				<Card>
					<h2 className="font-display text-lg font-semibold">Rules file</h2>
					<p className="mt-2 text-sm text-[var(--text-secondary)]">
						Short always-on guidance for token usage and UI voice.
					</p>
					<Button
						className="mt-4"
						onClick={() =>
							downloadTextFile(`tint-${slug}.mdc`, exportRulesMarkdown(activeTheme))
						}
					>
						Download rules
					</Button>
				</Card>
				<Card>
					<h2 className="font-display text-lg font-semibold">Skill file</h2>
					<p className="mt-2 text-sm text-[var(--text-secondary)]">
						On-demand skill with full CSS variable block for implementation work.
					</p>
					<Button
						className="mt-4"
						variant="secondary"
						onClick={() =>
							downloadTextFile(`tint-theme-${slug}-SKILL.md`, exportSkillMarkdown(activeTheme))
						}
					>
						Download skill
					</Button>
				</Card>
			</div>
		</div>
	);
}
