import type { Lang } from '../i18n';

export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const labPath = (id: string) => `/labs/${id}/`;
export const postPath = (id: string) => `/blog/${id}/`;
