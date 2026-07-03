import type { TintTheme } from "./theme-engine";
import { themeToCssVariables } from "./theme-engine";

export function exportRulesMarkdown(theme: TintTheme): string {
	return `---
description: Tint theme "${theme.name}" — colors, typography, and radius tokens for UI work
alwaysApply: false
---

# Tint theme: ${theme.name}

Generated from prompt: "${theme.prompt}"

## Color tokens

Use CSS variables from the active theme. Primary accent is \`--accent-500\`; surfaces use \`--gray-50\` through \`--gray-900\`.

## Typography

- Display: ${theme.fontDisplay}
- Body: ${theme.fontBody}

## Radius

- Cards: 16px (\`--radius-card\`)
- Buttons: 10px (\`--radius-button\`)
- Inputs: 8px (\`--radius-input\`)

## Voice

Calm, confident, minimal. No emojis in UI copy.
`;
}

export function exportSkillMarkdown(theme: TintTheme): string {
	return `---
name: tint-theme-${theme.id}
description: Apply the "${theme.name}" Tint theme when building or reviewing UI in this project.
---

# Tint theme skill: ${theme.name}

When implementing UI, use these tokens:

\`\`\`css
${themeToCssVariables(theme)}
\`\`\`

## Guidelines

- Accent actions use \`--accent-500\` with hover at \`--accent-600\`
- Page background: \`--gray-50\`; elevated cards: white or \`--gray-100\`
- Text hierarchy: \`--gray-900\` primary, \`--gray-600\` secondary
- Font display for headings, body for everything else
`;
}

export function downloadTextFile(filename: string, content: string): void {
	const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement("a");
	anchor.href = url;
	anchor.download = filename;
	anchor.click();
	URL.revokeObjectURL(url);
}
