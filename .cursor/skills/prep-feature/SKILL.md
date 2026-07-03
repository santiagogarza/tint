---
name: prep-feature
description: >-
  For a given Linear ticket in the Tint demo workspace, gather full feature context from
  Linear, Slack (#tint-design, #tint-features), Granola meeting notes, and the codebase
  before planning or designing. Use when starting work on a Tint demo feature, when the
  user invokes /prep-feature, or when they ask to pull context for a Linear issue.
---

# Prep feature context

Gather everything needed before designing or implementing a Tint feature.

## Inputs

Accept any of:

- Issue identifier: `TNT-1`, `tnt-1` (or whatever prefix the tint-demo Linear team uses)
- Linear URL from https://linear.app/tint-demo
- Verbal reference: "the Remix Studio ticket"

## Workflow

### 1. Load the Linear issue

Call Linear MCP `get_issue` (server: `plugin-linear-linear`) with the identifier.

Capture: `id`, `identifier`, `title`, `description`, `priority`, `status`, `labels`, `url`, `createdAt`.

If ambiguous, call `list_issues` with `query` scoped to the tint-demo team.

Authenticate with `mcp_auth` on `plugin-linear-linear` if needed.

### 2. Choose Slack channel(s)

| Linear labels | Search channel |
|---------------|----------------|
| Contains `Bug` | `#tint-design` only |
| Contains `Feature` | `#tint-features` only |
| Both or neither | **Both** channels |

Fixed channel names: `tint-design`, `tint-features`.

### 3. Resolve channel IDs (if search fails)

If `in:#channel-name` searches return nothing:

1. `slack_search_channels` with query `tint-design` or `tint-features`
2. Retry using `in:<#C123456>` from the resolved ID

Read Slack MCP tool schemas under `plugin-slack-slack` before calling.

### 4. Search Slack (parallel)

Run **separate** search calls per channel (`limit: 20`, `sort: timestamp`, `sort_dir: desc`).

**Tool choice:**

- Prefer `slack_search_public_and_private` when available
- Fallback to `slack_search_public`

**Query set** (per channel):

| Priority | Query pattern |
|----------|----------------|
| 1 | `in:#<channel> "<issue-id>"` |
| 2 | `in:#<channel> <issue-id>` without quotes |
| 3 | `in:#<channel> <distinct title words>` — 3–5 words from title |
| 4 | Natural language paraphrase of the title |

Search window: up to **12 months** back. Set `include_bots: false`.

### 5. Expand threads

For each hit with replies, call `slack_read_thread` with `channel_id` and parent `message_ts`.

Do **not** post to Slack unless explicitly asked.

### 6. Granola meeting notes (optional)

Search Granola MCP for meetings titled or mentioning:

- "Tint — Remix Studio design sync"
- The Linear issue title or identifier
- "Remix Studio"

If Granola MCP is unavailable or no meeting exists, note the gap and continue — this source is optional for the demo.

### 7. Codebase recon

Search the Tint repo for related code:

- `src/pages/` — existing pages and routes
- `src/lib/theme-engine.ts` — theme generation and remix logic
- `src/components/` — shared UI components
- `.cursor/rules/tint-brand-guidelines.mdc` — brand tokens and voice

Summarize: what exists today, what's missing for the ticket, and which files would change.

### 8. Synthesize output

```markdown
## Feature brief: [TNT-N: title](linear-url)

**Sources:** Linear, Slack (#tint-design, #tint-features), Granola (if found), codebase

### Summary
[2–4 sentences: what we're building, why, current state]

### Acceptance criteria (from Linear)
- [Bullets from ticket]

### Slack decisions and constraints
- [Decisions from threads; omit if none]

### Meeting notes (Granola)
- [Key decisions; omit section if none]

### Codebase starting point
- [Existing files/patterns to extend]

### Open questions
- [Gaps or conflicts]
```

**Rules:**

- Quote short Slack phrases verbatim for decisions
- Flag conflicts between Slack and Linear
- Do not invent messages or meeting content
- If Granola has no hits, say so — do not block the brief

## MCP checklist

| Step | Tool | Server |
|------|------|--------|
| Issue details | `get_issue` | `plugin-linear-linear` |
| Channel lookup | `slack_search_channels` | `plugin-slack-slack` |
| Message search | `slack_search_public_and_private` or `slack_search_public` | `plugin-slack-slack` |
| Full thread | `slack_read_thread` | `plugin-slack-slack` |
| Meeting notes | Granola MCP tools (if connected) | Granola |

## Example

**User:** `/prep-feature TNT-1`

1. `get_issue` → Remix Studio feature ticket
2. Search `#tint-features` for issue ID + title keywords
3. Search `#tint-design` for design feedback threads
4. Check Granola for "Tint — Remix Studio design sync"
5. Scan `src/pages/GalleryPage.tsx` and theme-engine for remix hooks
6. Emit unified feature brief
