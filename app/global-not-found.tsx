import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '@/styles/global.css';
import type { Metadata } from 'next';
import BackLink from '@/components/BackLink';
import PageShell from '@/components/PageShell';
import styles from './global-not-found.module.css';
import { pageMetadata, rootMetadata } from '@/lib/metadata';

// Hai root layout (vi và en) nên trang 404 toàn cục tự dựng cả tài liệu HTML.
export const metadata: Metadata = {
  ...rootMetadata,
  ...pageMetadata({
    lang: 'vi',
    title: '404 | Trần Thanh Nam',
    description: 'Không tìm thấy trang này.',
    path: '/404.html',
  }),
};

export default function GlobalNotFound() {
  return (
    <html lang="vi">
      <body>
        <PageShell lang="vi">
          <p className={styles.cmd}>
            <b>nam@danang:~$</b> open 404
          </p>
          <h1 className={styles.title}>command not found</h1>
          <p>Không tìm thấy trang này.</p>
          <p className="muted" lang="en">
            This page does not exist.
          </p>
          <BackLink />
        </PageShell>
      </body>
    </html>
  );
}
