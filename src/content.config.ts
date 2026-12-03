import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const porady = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/porady' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['vzuttia', 'remintsi', 'smartfony', 'planshety', 'pk', 'pryntery', 'heneratory', 'soniachni-paneli', 'invertory', 'batarei', 'benzotekhnika']),
    answer: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    order: z.number().default(50),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { porady };
