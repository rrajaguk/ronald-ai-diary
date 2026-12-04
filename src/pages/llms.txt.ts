import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getPostUrl } from "@/utils/getPostPaths";
import { getSortedPosts } from "@/utils/getSortedPosts";
import config from "@/config";

export const GET: APIRoute = async () => {
  const posts = await getCollection("posts");
  const sortedPosts = getSortedPosts(posts);
  const siteOrigin = config.site.url.replace(/\/+$/, "");

  const postLines = sortedPosts.map(post => {
    const postPath = getPostUrl(
      post.id,
      post.filePath,
      config.site.lang
    ).replace(/\/+$/, "");
    const mdUrl = `${siteOrigin}${postPath}/index.md`;
    const date = post.data.pubDatetime.toISOString().slice(0, 10);
    return `- [${post.data.title}](${mdUrl}) (${date}): ${post.data.description}`;
  });

  const body = [
    `# ${config.site.title}`,
    "",
    `> ${config.site.description}`,
    "",
    "## Feeds & Endpoints",
    `- Website: ${siteOrigin}/`,
    `- RSS Feed: ${siteOrigin}/rss.xml`,
    `- About: ${siteOrigin}/about`,
    "",
    "## Diary Entries (Markdown)",
    ...postLines,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
