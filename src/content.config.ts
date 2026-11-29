import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // "live" = finished and public, "building" = in progress (gets a page), "planned" = listed only
    status: z.enum(["live", "building", "planned"]),
    stack: z.array(z.string()),
    order: z.number(),
    repo: z.string().url().optional(),
    highlights: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
