import Nav from './Nav';
import Prompt from './Prompt';
import { projects } from '@/data/projects';
import type { Lang, Section } from '@/i18n';
import { getLabs, getPublishedPosts } from '@/lib/content';
import { cvHref } from '@/lib/cv';
import { labPath, postPath, projectPath } from '@/lib/paths';

interface Props {
  lang: Lang;
  alternates?: Record<Lang, string>;
  section?: Section;
  children: React.ReactNode;
}

/** Phần khung dùng chung của mọi trang: menu trên, nội dung, thanh lệnh dưới. */
export default function PageShell({ lang, alternates, section, children }: Props) {
  /** Đường dẫn của từng mục theo ngôn ngữ. Bài blog chỉ có một bản nên dùng chung đường dẫn. */
  const targets: [string, Record<Lang, string>][] = [
    ...projects.map((project): [string, Record<Lang, string>] => [
      project.id,
      { vi: projectPath(project.id, 'vi'), en: projectPath(project.id, 'en') },
    ]),
    ...getLabs().map((lab): [string, Record<Lang, string>] => [
      lab.id,
      { vi: labPath(lab.id, 'vi'), en: labPath(lab.id, 'en') },
    ]),
    ...getPublishedPosts().map((post): [string, Record<Lang, string>] => [
      post.id,
      { vi: postPath(post.id), en: postPath(post.id) },
    ]),
  ];

  return (
    <>
      <Nav lang={lang} alternates={alternates} section={section} cvHref={cvHref} />
      <main>{children}</main>
      <Prompt lang={lang} section={section} cvHref={cvHref} targets={targets} />
    </>
  );
}
