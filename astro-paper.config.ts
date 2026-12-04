import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://ronald-ai-diary.vercel.app/",
    title: "Ronald - AI Diary",
    description:
      "Documenting my vibe coding and AI engineering journey in public — prompts, prototypes, lessons, and tools.",
    author: "Ronald",
    profile: "https://github.com/rrajaguk",
    ogImage: "og.png",
    lang: "en",
    timezone: "America/Los_Angeles",
    dir: "ltr",
  },
  posts: {
    perPage: 10,
    perIndex: 6,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/rrajaguk/ronald-ai-diary/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/rrajaguk/ronald-ai-diary" },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});