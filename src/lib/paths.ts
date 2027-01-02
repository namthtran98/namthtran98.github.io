import type { Lang } from '../i18n';

export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const labPath = (id: string, lang: Lang) => `${homePath(lang)}labs/${id}/`;
export const projectPath = (id: string, lang: Lang) => `${homePath(lang)}projects/${id}/`;
export const postPath = (id: string) => `/blog/${id}/`;
