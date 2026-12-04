import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getPostSlug, getPostUrl } from "@/utils/getPostPaths";
import { getSortedPosts } from "@/utils/getSortedPosts";
import config from "@/config";

export async function getStaticPaths() {
  const posts = await getCollection("posts");
  const sortedPosts = getSortedPosts(posts);

  return sortedPosts.map(post => ({
    params: { slug: getPostSlug(post.id, post.filePath) },
    props: { post },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const { post } = props;
  const canonicalUrl =
    post.data.canonicalURL ??
    new URL(
      getPostUrl(post.id, post.filePath, config.site.lang),
      config.site.url
    ).href;

  const lines = [
    `# ${post.data.title}`,
    "",
    `- Author: ${post.data.author}`,
    `- Published: ${post.data.pubDatetime.toISOString()}`,
    ...(post.data.modDatetime
      ? [`- Updated: ${post.data.modDatetime.toISOString()}`]
      : []),
    `- Tags: ${post.data.tags.join(", ")}`,
    `- Canonical: ${canonicalUrl}`,
    "",
    "---",
    "",
    (post.body ?? "").trim(),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
};
