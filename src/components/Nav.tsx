'use client';

import { useEffect, useRef } from 'react';
import { sections, ui, type Lang, type Section } from '@/i18n';
import { homePath } from '@/lib/paths';
import styles from './Nav.module.css';

interface Props {
  lang: Lang;
  alternates?: Record<Lang, string>;
  section?: Section;
  cvHref: string | null;
}

export default function Nav({ lang, alternates, section, cvHref }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const t = ui[lang];
  const other: Lang = lang === 'vi' ? 'en' : 'vi';
  // Trang một ngôn ngữ mặc định trỏ về bản tiếng Việt, đoạn dưới đổi theo ngôn ngữ đã xem.
  const menuLang: Lang = alternates ? lang : 'vi';
  const switchLang: Lang = alternates ? other : 'en';
  const switchText = ui[alternates ? lang : 'vi'];

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    function syncLang() {
      // localStorage ném lỗi khi trình duyệt chặn lưu trữ, khi đó giữ link mặc định.
      try {
        if (nav!.hasAttribute('data-bilingual')) {
          localStorage.setItem('lang', document.documentElement.lang);
          return;
        }
        const seen: Lang = localStorage.getItem('lang') === 'en' ? 'en' : 'vi';
        const other: Lang = seen === 'vi' ? 'en' : 'vi';
        nav!.querySelectorAll<HTMLAnchorElement>('[data-section]').forEach((link) => {
          link.href = `${homePath(seen)}#${link.dataset.section as Section}`;
        });
        const toggle = nav!.querySelector<HTMLAnchorElement>('a[data-lang-toggle]')!;
        toggle.href = homePath(other);
        toggle.hreflang = other;
        toggle.lang = other;
        toggle.textContent = ui[seen].switchLabel;
        toggle.setAttribute('aria-label', ui[seen].switchAria);
      } catch {}
    }

    // pageshow chạy cả khi quay lại bằng nút Back (bfcache).
    addEventListener('pageshow', syncLang);
    syncLang();
    return () => removeEventListener('pageshow', syncLang);
  }, []);

  return (
    <header className={styles.header}>
      <nav
        ref={navRef}
        className={styles.nav}
        aria-label={t.menu}
        data-bilingual={alternates ? '' : undefined}
      >
        {sections.map((id) => (
          <a
            key={id}
            href={`${homePath(menuLang)}#${id}`}
            data-section={id}
            aria-current={id === section ? 'true' : undefined}
          >
            {t.nav[id]}
          </a>
        ))}
        <a
          className={styles.lang}
          data-lang-toggle=""
          href={alternates?.[switchLang] ?? homePath(switchLang)}
          hrefLang={switchLang}
          aria-label={switchText.switchAria}
          lang={switchLang}
        >
          {switchText.switchLabel}
        </a>
        {cvHref && (
          <a className={styles.cv} href={cvHref} download>
            {t.cv}
          </a>
        )}
      </nav>
    </header>
  );
}
