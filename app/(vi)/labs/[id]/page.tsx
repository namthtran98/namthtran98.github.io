import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LabPage from '@/components/LabPage';
import { profile } from '@/data/profile';
import { getLabs } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import { labPath } from '@/lib/paths';

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getLabs().map((lab) => ({ id: lab.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const lab = getLabs().find((item) => item.id === id);
  if (!lab) return {};
  return pageMetadata({
    lang: 'vi',
    title: `${lab.data.title.vi} | ${profile.name.vi}`,
    description: lab.data.scenario.vi,
    path: labPath(id, 'vi'),
    alternates: { vi: labPath(id, 'vi'), en: labPath(id, 'en') },
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const lab = getLabs().find((item) => item.id === id);
  if (!lab) notFound();
  return <LabPage lab={lab} lang="vi" />;
}
