import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const leistungen = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/leistungen' }),
  schema: z.object({
    title: z.string(),
    preis: z.string(),
    reihenfolge: z.number(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const startseite = defineCollection({
  loader: file('./src/content/startseite/startseite.json', {
    parser: (text) => ({ startseite: JSON.parse(text) }),
  }),
  schema: z.object({
    titelbild: z.string(),
    titelbild_alt: z.string(),
  }),
});

export const collections = { leistungen, blog, startseite };
