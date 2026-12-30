import { existsSync } from 'node:fs';
import { join } from 'node:path';

const href = '/cv/nam-tran-cv.pdf';
// Tính từ thư mục gốc dự án: import.meta.url trỏ vào bản đã đóng gói khi build.
const exists = existsSync(join(process.cwd(), 'public', href));

if (!exists) console.warn(`[cv] Chưa có public${href}, trang sẽ không hiện nút Tải CV.`);

export const cvHref: string | null = exists ? href : null;
