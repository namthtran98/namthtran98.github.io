import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { profile } from '@/data/profile';
import { pageMetadata } from '@/lib/metadata';
import { homePath } from '@/lib/paths';

export const metadata: Metadata = pageMetadata({
  lang: 'vi',
  title: `${profile.name.vi} | IT Helpdesk, System Admin`,
  description: profile.intro.vi,
  path: homePath('vi'),
  alternates: { vi: homePath('vi'), en: homePath('en') },
});

export default function Page() {
  return <HomePage lang="vi" />;
}
