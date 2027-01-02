import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '@/styles/global.css';
import type { Metadata } from 'next';
import { rootMetadata } from '@/lib/metadata';

export const metadata: Metadata = rootMetadata;

export default function VietnameseLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
