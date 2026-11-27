import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    question: z.string(),
    category: z.string(),
    summary: z.string(),
    contribution: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    imageCaption: z.string(),
    mobileImage: z.string().optional(),
    mobileCaption: z.string().optional(),
    sourceUrl: z.string().url(),
    sourceLabel: z.string(),
  }),
});

export const collections = { work };
