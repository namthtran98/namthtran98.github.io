'use client';

import { useEffect } from 'react';
import type { Lang, Section } from '@/i18n';
import { homePath } from '@/lib/paths';
import styles from './BackLink.module.css';

interface Props {
  section?: Section;
  /** Ngôn ngữ của trang song ngữ. Bỏ trống khi trang chỉ có một ngôn ngữ, link sẽ theo ngôn ngữ đã xem. */
  lang?: Lang;
}

export default function BackLink({ section, lang }: Props) {
  const hash = section ? `#${section}` : '';

  useEffect(() => {
    function syncBack() {
      // localStorage ném lỗi khi trình duyệt chặn lưu trữ, khi đó giữ link về "/".
      try {
        const seen: Lang = localStorage.getItem('lang') === 'en' ? 'en' : 'vi';
        document.querySelectorAll<HTMLAnchorElement>('[data-back]').forEach((link) => {
          link.href = `${homePath(seen)}${link.dataset.back}`;
        });
      } catch {}
    }

    addEventListener('pageshow', syncBack);
    syncBack();
    return () => removeEventListener('pageshow', syncBack);
  }, []);

  return (
    <a className={styles.back} href={`${homePath(lang ?? 'vi')}${hash}`} data-back={lang ? undefined : hash}>
      cd ..
    </a>
  );
}
