import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectPage from '@/components/ProjectPage';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/metadata';
import { projectPath } from '@/lib/paths';

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};
  return pageMetadata({
    lang: 'vi',
    title: `${project.name.vi} | ${profile.name.vi}`,
    description: project.tagline.vi,
    path: projectPath(id, 'vi'),
    alternates: { vi: projectPath(id, 'vi'), en: projectPath(id, 'en') },
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return <ProjectPage project={project} lang="vi" />;
}
