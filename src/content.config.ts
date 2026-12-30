import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const localized = z.strictObject({ vi: text, en: text });
const order = z.number().int().positive();

const labs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/labs' }),
  schema: z
    .strictObject({
      order,
      title: localized,
      summary: localized,
      status: z.enum(['planned', 'learning', 'done']),
      scenario: localized,
      covers: z.array(localized).min(1),
      /** Ghi dạng 2026-01-31, không có dấu nháy. */
      completedAt: z.date().optional(),
    })
    .refine((lab) => lab.status !== 'done' || lab.completedAt, {
      message: 'Lab có status "done" thì bắt buộc có completedAt',
      path: ['completedAt'],
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z
    .strictObject({
      order,
      title: localized,
      status: z.enum(['todo', 'published']),
      publishedAt: z.date().optional(),
      description: text.optional(),
    })
    .refine((post) => post.status !== 'published' || post.publishedAt, {
      message: 'Bài có status "published" thì bắt buộc có publishedAt',
      path: ['publishedAt'],
    })
    .refine((post) => post.status !== 'published' || post.description, {
      message: 'Bài có status "published" thì bắt buộc có description',
      path: ['description'],
    }),
});

export const collections = { labs, blog };
