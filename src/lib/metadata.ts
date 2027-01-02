import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n';

/** Tên miền chính thức, dùng cho canonical, og:url và og:image. */
export const siteUrl = 'https://namtran.tech';

/** Thẻ dùng chung: gốc cho URL tuyệt đối và favicon. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
};

interface PageMeta {
  lang: Lang;
  title: string;
  description: string;
  /** Đường dẫn của trang này, ví dụ /labs/lab-01/ */
  path: string;
  /** Đường dẫn bản còn lại khi trang có cả hai ngôn ngữ. */
  alternates?: Record<Lang, string>;
}

export function pageMetadata({ lang, title, description, path, alternates }: PageMeta): Metadata {
  const siteName = profile.name[lang];
  const imageAlt = `${siteName} — IT Helpdesk · System Admin`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: alternates ? { vi: alternates.vi, en: alternates.en } : undefined,
    },
    openGraph: {
      type: 'website',
      siteName,
      title,
      description,
      url: path,
      locale: lang === 'en' ? 'en_US' : 'vi_VN',
      alternateLocale: lang === 'en' ? 'vi_VN' : 'en_US',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: '/og.png', alt: imageAlt }],
    },
  };
}
