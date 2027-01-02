import type { Metadata } from 'next';
import HomePage from '@/components/HomePage';
import { profile } from '@/data/profile';
import { pageMetadata } from '@/lib/metadata';
import { homePath } from '@/lib/paths';

export const metadata: Metadata = pageMetadata({
  lang: 'en',
  title: `${profile.name.en} | IT Helpdesk, System Admin`,
  description: profile.intro.en,
  path: homePath('en'),
  alternates: { vi: homePath('vi'), en: homePath('en') },
});

export default function Page() {
  return <HomePage lang="en" />;
}
