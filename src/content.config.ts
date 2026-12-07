import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tag: z.string(),
    description: z.string(),
    problem: z.string(),
    built: z.string(),
    result: z.string(),
    stack: z.string(),
    url: z.string().optional(),
    hero: z.string().optional(),
    heroAlt: z.string().optional(),
    order: z.number().default(0),
  }),
});

const labNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab-notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    number: z.number(),
    excerpt: z.string(),
    // The editor may save an empty tags field as nothing.
    tags: z.array(z.string()).nullish().transform((t) => t ?? []),
    cover: z.string().nullish(),
    coverAlt: z.string().nullish(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, 'lab-notes': labNotes };
