import { getCollection, type CollectionEntry } from 'astro:content';

export type Lab = CollectionEntry<'labs'>;
export type Post = CollectionEntry<'blog'>;

const byOrder = (a: Lab | Post, b: Lab | Post) => a.data.order - b.data.order;

export async function getLabs(): Promise<Lab[]> {
  const labs = await getCollection('labs');
  for (const lab of labs) {
    if (lab.data.status === 'done' && !lab.body?.trim()) {
      throw new Error(
        `Lab "${lab.id}" có status "done" nhưng phần Evidence (thân file src/content/labs/${lab.id}.md) còn trống.`,
      );
    }
  }
  return labs.sort(byOrder);
}

const newestFirst = (a: Post, b: Post) => b.data.publishedAt!.getTime() - a.data.publishedAt!.getTime();

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => data.status === 'published');
  return posts.sort(newestFirst);
}

/** Bài đã đăng (mới nhất trước), rồi tới bài todo theo order. */
export async function getPosts(): Promise<Post[]> {
  const todo = await getCollection('blog', ({ data }) => data.status === 'todo');
  return [...(await getPublishedPosts()), ...todo.sort(byOrder)];
}
