# Hướng dẫn làm việc với Portfolio

## Lệnh tại thư mục gốc

- Dùng Node.js 24 (`.nvmrc`). Cài từ lockfile: `npm ci`.
- Chạy local: `ASTRO_TELEMETRY_DISABLED=1 npm run dev -- --host 127.0.0.1` (cổng mặc định 4321).
- Kiểm tra Astro: `ASTRO_TELEMETRY_DISABLED=1 npm run check`.
- Build tĩnh: `ASTRO_TELEMETRY_DISABLED=1 npm run build`.
- Mở bản vừa build: `ASTRO_TELEMETRY_DISABLED=1 ASTRO_PREVIEW_BACKGROUND=0 npm run preview -- --host 127.0.0.1 --port 4341`.
- Playwright khi cần: `npm --prefix e2e ci`, `npm --prefix e2e exec -- playwright install chromium`, rồi `ASTRO_TELEMETRY_DISABLED=1 npm --prefix e2e test -- --project=desktop --grep @smoke` cho ca khách. Nếu đã mở preview cho lượt này, dừng nó trước vì Playwright tự build và mở cổng 4341. Chọn spec phù hợp khi sửa thanh lệnh.

## Mã nguồn và quy ước

- `src/pages/` chứa route Astro (`/` tiếng Việt, `/en/` tiếng Anh), `src/i18n.ts` chứa cấu hình ngôn ngữ; `src/components/` và `src/layouts/` chứa giao diện dùng chung.
- `src/content/{labs,blog}/` chứa Markdown theo schema trong `src/content.config.ts`; `src/data/roadmap.ts` chứa trạng thái học phần. Theo `README.md` khi thêm/sửa lab, bài viết hoặc CV; giữ cặp nội dung Việt/Anh và giữ đúng ID lab khi đổi ngôn ngữ.
- `public/` chứa tài nguyên tĩnh. Không commit `dist/`.

## Kiểm tra và an toàn

- Khi sửa mã hoặc nội dung, chạy check và build. Với thay đổi giao diện hoặc điều hướng, dùng bản local để kiểm luồng liên quan. Smoke Labs: `/` → `/labs/lab-01/` (`vi`) → `/en/labs/lab-01/` (`en`) → dùng `cd ..` tới `/en/#labs`. Đối chiếu `e2e/tests/visitor-profile.spec.ts`; dùng `e2e/tests/terminal-prompt.spec.ts` khi sửa thanh lệnh. Ghi lệnh, kết quả, route/ngôn ngữ và phần chưa kiểm được.
- Smoke trong phiên trình duyệt mới, chỉ cho phép loopback `127.0.0.1`; không mở link ngoài và không dùng trang thật, tài khoản thật hay secret. Theo checklist trong `README.md` trước khi đăng ảnh hoặc CV, kể cả bỏ số điện thoại khỏi CV công khai.
- Push lên `main` kích hoạt GitHub Pages. Không push lên `main`, deploy, chạy workflow hoặc đổi cấu hình CI/Pages/quyền/secret nếu chưa được duyệt riêng.
