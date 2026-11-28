import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const news = defineCollection({
 loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
 schema: z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  updatedDate: z.preprocess(
   (value) => value instanceof Date ? value.toISOString().slice(0, 10) : value,
   z.string().date().optional(),
  ),
  draft: z.boolean().default(true),
  category: z.string(),
  author: z.string().default('Swoovr team'),
 }).refine(({ date, updatedDate }) => !updatedDate || updatedDate >= date.toISOString().slice(0, 10), {
  message: 'The update date must be on or after the publication date.',
  path: ['updatedDate'],
 }),
});
export const collections = { news };
