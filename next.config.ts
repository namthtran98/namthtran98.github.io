import type { NextConfig } from 'next';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Xuất tĩnh bắt mọi route động phải sinh ra ít nhất một trang. Khi chưa có bài nào
// published, /blog/<id> vì thế chưa thể là route; đổi `status` của một bài thành
// `published` là trang bài viết tự bật lại ở lần build sau.
const blogDir = join(process.cwd(), 'src', 'content', 'blog');
const hasPublishedPost = readdirSync(blogDir).some((file) => {
  if (!file.endsWith('.md')) return false;
  return /^status:\s*['"]?published['"]?\s*$/m.test(readFileSync(join(blogDir, file), 'utf8'));
});

const nextConfig: NextConfig = {
  // Không có form, API hay dữ liệu động: toàn bộ site dựng sẵn thành HTML.
  output: 'export',
  // Giữ đúng URL có dấu / ở cuối như bản Astro: /labs/lab-01/ thay vì /labs/lab-01.
  trailingSlash: true,
  // `page.blogpage.tsx` chỉ được tính là trang khi có bài published.
  pageExtensions: hasPublishedPost ? ['tsx', 'ts', 'blogpage.tsx'] : ['tsx', 'ts'],
  experimental: {
    // Hai root layout (vi và en) nên trang 404 toàn cục phải tự dựng cả <html>.
    globalNotFound: true,
  },
};

export default nextConfig;
