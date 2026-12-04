# Ronald - AI Diary

A public build-in-public vibe coding and AI engineering diary built with [Astro](https://astro.build/) (based on MIT [AstroPaper](https://github.com/satnaing/astro-paper)), styled with Tailwind CSS, and deployed on Vercel.

## Features

- **Markdown & MDX Posts** with strict Zod frontmatter validation (`src/content.config.ts`)
- **Dual-theme Shiki syntax highlighting** (`min-light` / `night-owl`) with filenames, copy buttons, and diff notation
- **Obsidian-style callouts** (`> [!tip]`, `> [!note]`, etc.) and sandboxed `<LiveDemo />` embeds
- **Build-time dynamic OG images** (`/og.png` and `/posts/<slug>/index.png`)
- **Pagefind static search**, dark/light mode, reading time, and `J` / `K` keyboard navigation
- **Open & AI-friendly endpoints:** `/rss.xml`, `/llms.txt`, and `/posts/<slug>/index.md`

## Local Development

Requires Node.js `>= 22.23.4` and `pnpm`.

```bash
pnpm install --frozen-lockfile
pnpm run dev        # Start dev server at http://localhost:4321
pnpm run lint       # Run ESLint
pnpm run format     # Format with Prettier
pnpm run build      # Type-check (astro check), build, and index Pagefind search
pnpm run preview    # Preview the production build locally
```

See [AGENTS.md](./AGENTS.md) for the GitHub PR + Vercel Preview publishing workflow.

## License

Website code is MIT (upstream theme by [Sat Naing](https://github.com/satnaing/astro-paper)).
