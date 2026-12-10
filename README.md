# Shiplog

The portfolio of **Bobi Gunardi**, full-stack engineer, written as a release log: what shipped, when, and how it keeps running.

Live: https://bobigunardi.vercel.app

## What's on the page

- **Ask the log**: an assistant that answers recruiters' questions using only the facts in `lib/profile.ts`. With `ANTHROPIC_API_KEY` it streams Claude (prompt caching, server-side refusal fallbacks); with `OPENROUTER_API_KEY` it uses free open models on OpenRouter, trying several in turn; with neither, or when a model fails, it answers from a local keyword index. Per-visitor rate limits and input/output caps on every path.
- **Agent replay**: an interactive, scripted replay of a human-in-the-loop browser agent's step protocol (allow-listed actions, owner approval at every step, a planted prompt injection it ignores).
- **Shipped**: products and projects, with role and stack for each.
- **How I ship**: the release flow and the operations behind it.
- **Open source**: merged pull requests, refreshed daily from the GitHub search API (`'use cache'` + `cacheLife('days')`), with a checked-in snapshot as fallback.
- **Changelog**: career as release notes.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · `@anthropic-ai/sdk` · OpenRouter (optional, free models) · Vercel.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: add OPENROUTER_API_KEY (free) or ANTHROPIC_API_KEY
npm run dev
```

Without a key, the assistant answers from the offline index.

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `OPENROUTER_API_KEY` | no | Free: turns on answers from free open models on OpenRouter. |
| `OPENROUTER_MODELS` | no | Comma-separated free models to try in order. Default: `nvidia/nemotron-3.5-lightning:free,nvidia/nemotron-3-ultra-550b-a55b:free,google/gemma-4-31b-it:free`. |
| `ANTHROPIC_API_KEY` | no | Paid: uses Claude instead (takes priority when set). |
| `ANTHROPIC_MODEL` | no | Defaults to `claude-opus-5-5`. Set `claude-haiku-5-5` for lower cost. |
| `GITHUB_TOKEN` | no | Raises the GitHub API rate limit for the open-source section. |

## Editing content

Everything the page and the assistant say comes from `lib/profile.ts`. Change a fact there and both update. Keep every number checkable.
