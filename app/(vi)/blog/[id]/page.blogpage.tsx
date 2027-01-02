import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BackLink from '@/components/BackLink';
import PageShell from '@/components/PageShell';
import Prose from '@/components/Prose';
import styles from './page.module.css';
import { getPublishedPosts } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { postPath } from '@/lib/paths';

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ id: post.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = getPublishedPosts().find((item) => item.id === id);
  if (!post) return {};
  return pageMetadata({
    lang: 'vi',
    title: `${post.data.title.vi} | Trần Thanh Nam`,
    description: post.data.description!,
    path: postPath(id),
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const post = getPublishedPosts().find((item) => item.id === id);
  if (!post) notFound();

  const publishedAt = post.data.publishedAt!;
  // Ngày trong frontmatter là 00:00 UTC, định dạng theo UTC để không lệch ngày.
  const date = publishedAt.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <PageShell lang="vi" section="blog">
      <article>
        <BackLink section="blog" />
        <h1 className={styles.title}>{post.data.title.vi}</h1>
        <p className="muted">
          <time dateTime={publishedAt.toISOString().slice(0, 10)}>{date}</time>
        </p>
        <Prose html={post.html} />
      </article>
    </PageShell>
  );
}
