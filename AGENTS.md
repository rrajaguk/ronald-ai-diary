# Antigravity Publishing Guide — Ronald - AI Diary

This repository powers **Ronald - AI Diary**, a public build-in-public vibe coding journal built with Astro (AstroPaper v7) and deployed on Vercel.

## Publishing Workflow (Draft & Preview First)

When Ronald asks to write or publish a new diary entry:

1. **Kickoff check — offer a demo feature video:** Before drafting a new feature/build entry, ask Ronald whether he wants a **narrated walkthrough video with subtitles** (recorded on privacy-safe synthetic preview data) included alongside screenshots, or prefers to skip the video for this entry.
2. **Create a feature branch:** `git checkout -b post/YYYY-MM-DD-<slug>` (never push posts directly to `main` unless explicitly asked).
3. **Write the entry in `src/content/posts/`:**
   - File name: `YYYY-MM-DD-<slug>.mdx` (or `.md`).
   - Set `draft: false` on the PR branch so Vercel's isolated PR Preview renders the post for review (`main` stays untouched until merge).
   - Required frontmatter (validated by `src/content.config.ts`):
     - `title` (3–120 chars)
     - `description` (10–200 chars)
     - `pubDatetime` (ISO 8601 timestamp with timezone, e.g. `2026-12-04T18:00:00-08:00`)
     - `tags` (1–4 unique lowercase alphanumeric tags, each `<= 20` chars, e.g. `vibecoding`, `ai`, `astro`)
     - Optional: `featured`, `series`, `canonicalURL`, `ogImage` (PNG/JPG/WebP only — never `.svg`)
4. **Article Structure & Tone (Default Two-Section Collapsible Model):**
   - Keep posts **crisp and scannable**—avoid chatty walls of text and never repeat the same feature list across the intro and video caption.
   - Start with a tight **2-sentence intro** followed by a `> **Jump to:**` anchor line linking to both sections.
   - Split feature/build posts into **two `<CollapsibleSection>` cards** imported from `@/components/CollapsibleSection.astro`, **both collapsed by default** (clicking the top jump link, card header, or any nested TOC link auto-expands the target section), placing each Markdown `##` heading inside `<Fragment slot="heading">` so Astro's Table of Contents and `/posts/<slug>/index.md` remain intact:
     - **Part 1 (`badge="For Everyone"`, collapsed by default):** Focus strictly on **what it does and why it matters** in plain English—walkthrough video, screenshots, and user-facing features. **Keep out PR numbers, route paths, file names, library names, and backend/infrastructure jargon.**
     - **Part 2 (`badge="For Engineers"`, collapsed by default):** Focus on **how it's built**—PR references, engineering decisions and gotchas, architecture diagrams, `<SlideDeck />` decks, workflow evolution, and technical takeaways.
   - Reference template:
     ```mdx
     import CollapsibleSection from "@/components/CollapsibleSection.astro";

     Short 2-sentence intro summarizing the release.

     > **Jump to:** [Part 1: What's New (For Everyone)](#part-1-whats-new-for-everyone) · [Part 2: Under the Hood (For Engineers)](#part-2-under-the-hood-for-engineers)

     <CollapsibleSection
       panelId="part-1-panel"
       badge="For Everyone"
       subtitle="Walkthrough video, screenshots & what's new — no tech jargon"
     >
       <Fragment slot="heading">

     ## Part 1: What's New (For Everyone)

       </Fragment>

     ...plain-English feature tour + media...

     </CollapsibleSection>

     <CollapsibleSection
       panelId="part-2-panel"
       badge="For Engineers"
       subtitle="Architecture, PR decisions & technical notes"
     >
       <Fragment slot="heading">

     ## Part 2: Under the Hood (For Engineers)

       </Fragment>

     ...architecture, gotchas, PR numbers, diagrams & takeaways...

     </CollapsibleSection>
     ```
5. **Media & Assets:**
   - Store screenshots and diagrams under `public/media/<slug>/` (compressed WebP/PNG `< 300 KB` when possible) and reference them as `/media/<slug>/file.webp`.
   - For narrated walkthrough videos, store the H.264 `.mp4` (with burned-in subtitles), `.vtt` subtitle track, and `demo-poster.webp` under `public/media/<slug>/` (recorded on synthetic preview data so personal data stays private).
   - Use `<LiveDemo url="https://..." title="..." />` (imported from `@/components/LiveDemo.astro`) for embedding live interactive demos in `.mdx` posts.
   - Use `<SlideDeck title="..." slides={[...]} />` (imported from `@/components/SlideDeck.astro`) for multi-slide visual walkthroughs.
6. **Verify locally before opening a PR:**
   ```bash
   pnpm run format
   pnpm run lint
   pnpm run build
   ```
7. **Open a GitHub Pull Request & Pre-Publish Video Check:**
   - Push the branch and run `gh pr create`.
   - Share the **Vercel Preview URL** with Ronald for review.
   - **Pre-publish confirmation:** Before merging to `main` (or flipping `draft: false` to publish live), verify whether a narrated feature demo video is created and embedded in the post. If no video is included, do **one final confirmation** with Ronald to check whether he wants to create a demo video first or explicitly publish without one.
   - Wait for Ronald's approval before merging to `main`.

## Useful Endpoints

- RSS Feed: `/rss.xml`
- AI-agent index: `/llms.txt`
- Per-post raw Markdown: `/posts/<slug>/index.md`
- Site OG image: `/og.png` (and `/posts/<slug>/index.png` per post)
