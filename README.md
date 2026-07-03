# Tint

Natural-language theme studio for the **Figma Plugin in Cursor** workshop demo.

## Quick start

```bash
npm install
npm run dev
```

App runs at http://localhost:5423

## Pages

- **Generate** — type a mood, get OKLCH color scales + font pairing + live component preview
- **Gallery** — browse seed themes, apply, remix
- **Export** — download Cursor rules + skill MD for the active theme

## Demo notes

- Card radius is intentionally **8px** in CSS (`--radius-card`) while Figma spec is **16px** — used in the Handshake QA section
- Seed themes reset via `localStorage.removeItem('tint-gallery-themes')` or preflight script

## Stack

Vite + React + TypeScript + Tailwind v4
