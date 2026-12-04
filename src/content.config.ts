import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.coerce.date(),
      modDatetime: z.coerce.date().optional().nullable(),
      title: z.string().min(3).max(120),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      // POSSE-friendly tags: 1–4 unique lowercase alphanumeric tags (<=20 chars) for Dev.to compatibility
      tags: z
        .array(
          z
            .string()
            .regex(
              /^[a-z0-9]{1,20}$/,
              "Tags must be lowercase alphanumeric and <= 20 chars"
            )
        )
        .min(1)
        .max(4)
        .refine(arr => new Set(arr).size === arr.length, "Tags must be unique")
        .default(["vibecoding"]),
      series: z.string().optional(),
      ogImage: image()
        .or(
          z
            .string()
            .refine(
              val => !/\.svg([?#].*)?$/i.test(val),
              "SVG ogImage is rejected by social cards and Dev.to; use PNG/WebP/JPG"
            )
        )
        .optional(),
      description: z.string().min(10).max(200),
      canonicalURL: z.url().optional(),
      hideEditPost: z.boolean().optional(),
      hideToc: z.boolean().optional(),
      // An empty value means "not set", so the site timezone applies.
      timezone: z
        .string()
        .optional()
        .transform(tz => tz || undefined),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

export const collections = { posts, pages };
