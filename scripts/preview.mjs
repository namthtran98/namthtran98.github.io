import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';

// Máy chủ tĩnh cho thư mục `out/` của `next build`, dùng khi xem thử và cho Playwright.
// Khác máy chủ tĩnh thông thường ở hai điểm cần cho bản cũ: URL có dấu / ở cuối (trả file
// index.html trong thư mục) và mọi đường dẫn không tồn tại trả nội dung 404.html.

const root = join(process.cwd(), 'out');
const args = process.argv.slice(2);
const valueOf = (flag, fallback) => {
  const index = args.indexOf(flag);
  return index === -1 ? fallback : args[index + 1];
};
const host = valueOf('--host', '127.0.0.1');
const port = Number(valueOf('--port', '4341'));

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const fileFor = async (pathname) => {
  const clean = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, '');
  const target = join(root, clean);
  if (!target.startsWith(root + sep) && target !== root) return null;
  try {
    const info = await stat(target);
    return info.isDirectory() ? join(target, 'index.html') : target;
  } catch {
    return null;
  }
};

createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', `http://${host}:${port}`);
  let pathname = url.pathname;

  // Địa chỉ thư mục không có dấu / ở cuối: chuyển hướng, giống máy chủ thật.
  if (!pathname.endsWith('/')) {
    const file = await fileFor(pathname);
    if (file?.endsWith(`${sep}index.html`)) {
      response.writeHead(308, { location: `${pathname}/${url.search}` }).end();
      return;
    }
  }

  if (pathname.endsWith('/')) pathname += 'index.html';
  const file = await fileFor(pathname);

  if (!file) {
    response.writeHead(404, { 'content-type': types['.html'] });
    response.end(await readFile(join(root, '404.html')));
    return;
  }

  response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  response.end(await readFile(file));
}).listen(port, host, () => {
  console.log(`Serving out/ at http://${host}:${port}`);
});
