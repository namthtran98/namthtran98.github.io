import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { z } from 'zod';

// Nội dung vẫn là Markdown có frontmatter như bản Astro; chỉ đổi cách đọc.
// Chạy lúc build vì site xuất tĩnh, nên đọc thẳng tệp trong src/content.

const contentDir = join(process.cwd(), 'src', 'content');

const text = z.string().trim().min(1);
const localized = z.strictObject({ vi: text, en: text });
const order = z.number().int().positive();

const labSchema = z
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
  });

const blogSchema = z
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
  });

type LabData = z.infer<typeof labSchema>;
type PostData = z.infer<typeof blogSchema>;

export interface Lab {
  id: string;
  data: LabData;
  body: string;
  /** Thân Markdown đã render; chuỗi rỗng khi lab chưa có bằng chứng. */
  html: string;
}

export interface Post {
  id: string;
  data: PostData;
  body: string;
  html: string;
}

interface Entry {
  id: string;
  data: unknown;
  body: string;
  html: string;
}

function readFolder(folder: string): Entry[] {
  const dir = join(contentDir, folder);
  return readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf8');
      const { data, content } = matter(raw);
      const body = content.trim();
      const html = body ? (marked.parse(body, { async: false }) as string) : '';
      return { id: file.replace(/\.md$/, ''), data, body, html };
    });
}

function parse<S extends z.ZodType>(folder: string, schema: S, entry: Entry): z.infer<S> {
  const parsed = schema.safeParse(entry.data);
  if (!parsed.success) {
    throw new Error(
      `Frontmatter của src/content/${folder}/${entry.id}.md không hợp lệ: ${parsed.error.issues
        .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
        .join('; ')}`,
    );
  }
  return parsed.data;
}

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export function getLabs(): Lab[] {
  const labs = readFolder('labs').map((entry) => ({
    id: entry.id,
    data: parse('labs', labSchema, entry),
    body: entry.body,
    html: entry.html,
  }));
  for (const lab of labs) {
    if (lab.data.status === 'done' && !lab.body) {
      throw new Error(
        `Lab "${lab.id}" có status "done" nhưng phần Evidence (thân file src/content/labs/${lab.id}.md) còn trống.`,
      );
    }
  }
  return labs.sort(byOrder);
}

export function getPublishedPosts(): Post[] {
  return readFolder('blog')
    .map((entry) => ({ id: entry.id, data: parse('blog', blogSchema, entry), body: entry.body, html: entry.html }))
    .filter((post) => post.data.status === 'published')
    .sort((a, b) => b.data.publishedAt!.getTime() - a.data.publishedAt!.getTime());
}

/** Bài đã đăng (mới nhất trước), rồi tới bài todo theo order. */
export function getPosts(): Post[] {
  const posts = readFolder('blog').map((entry) => ({
    id: entry.id,
    data: parse('blog', blogSchema, entry),
    body: entry.body,
    html: entry.html,
  }));
  return [
    ...posts
      .filter((post) => post.data.status === 'published')
      .sort((a, b) => b.data.publishedAt!.getTime() - a.data.publishedAt!.getTime()),
    ...posts.filter((post) => post.data.status === 'todo').sort(byOrder),
  ];
}
