# Antigravity Publishing Guide — Ronald - AI Diary

This repository powers **Ronald - AI Diary**, a public build-in-public vibe coding journal built with Astro (AstroPaper v7) and deployed on Vercel.

## Publishing Workflow (Draft & Preview First)

When Ronald asks to write or publish a new diary entry:

1. **Create a feature branch:** `git checkout -b post/YYYY-MM-DD-<slug>` (never push posts directly to `main` unless explicitly asked).
2. **Write the entry in `src/content/posts/`:**
   - File name: `YYYY-MM-DD-<slug>.mdx` (or `.md`).
   - Set `draft: false` on the PR branch so Vercel's isolated PR Preview renders the post for review (`main` stays untouched until merge).
   - Required frontmatter (validated by `src/content.config.ts`):
     - `title` (3–120 chars)
     - `description` (10–200 chars)
     - `pubDatetime` (ISO 8601 timestamp with timezone, e.g. `2026-12-04T18:00:00-08:00`)
     - `tags` (1–4 unique lowercase alphanumeric tags, each `<= 20` chars, e.g. `vibecoding`, `ai`, `astro`)
     - Optional: `featured`, `series`, `canonicalURL`, `ogImage` (PNG/JPG/WebP only — never `.svg`)
3. **Media & Assets:**
   - Store screenshots and diagrams under `public/media/<slug>/` (compressed WebP/PNG `< 300 KB` when possible) and reference them as `/media/<slug>/file.webp`.
   - Use `<LiveDemo url="https://..." title="..." />` (imported from `@/components/LiveDemo.astro`) for embedding live interactive demos in `.mdx` posts.
4. **Verify locally before opening a PR:**
   ```bash
   pnpm run format
   pnpm run lint
   pnpm run build
   ```
5. **Open a GitHub Pull Request:**
   - Push the branch and run `gh pr create`.
   - Share the **Vercel Preview URL** with Ronald for review.
   - Wait for Ronald's approval before merging to `main`.

## Useful Endpoints

- RSS Feed: `/rss.xml`
- AI-agent index: `/llms.txt`
- Per-post raw Markdown: `/posts/<slug>/index.md`
- Site OG image: `/og.png` (and `/posts/<slug>/index.png` per post)
