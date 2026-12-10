# Shiplog

The portfolio of **Bobi Gunardi**, full-stack engineer, written as a release log: what shipped, when, and how it keeps running.

Live: https://bobigunardi.vercel.app

## What's on the page

- **Ask the log**: a Claude-powered assistant that answers recruiters' questions using only the facts in `lib/profile.ts`. It streams answers, caches the system prompt, opts into server-side refusal fallbacks, rate-limits per visitor, caps input and output length, and falls back to a local keyword index when no API key is set or the API is unavailable.
- **Agent replay**: an interactive, scripted replay of a human-in-the-loop browser agent's step protocol (allow-listed actions, owner approval at every step, a planted prompt injection it ignores).
- **Shipped**: products and projects, with role and stack for each.
- **How I ship**: the release flow and the operations behind it.
- **Open source**: merged pull requests, refreshed daily from the GitHub search API (`'use cache'` + `cacheLife('days')`), with a checked-in snapshot as fallback.
- **Changelog**: career as release notes.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · `@anthropic-ai/sdk` · Vercel.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: add ANTHROPIC_API_KEY to use Claude
npm run dev
```

Without `ANTHROPIC_API_KEY`, the assistant answers from the offline index.

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | no | Turns on Claude answers in "Ask the log". |
| `ANTHROPIC_MODEL` | no | Defaults to `claude-opus-5-5`. Set `claude-haiku-5-5` for lower cost. |
| `GITHUB_TOKEN` | no | Raises the GitHub API rate limit for the open-source section. |

## Editing content

Everything the page and the assistant say comes from `lib/profile.ts`. Change a fact there and both update. Keep every number checkable.
