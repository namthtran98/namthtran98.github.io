# Hướng dẫn làm việc với Portfolio

## Lệnh tại thư mục gốc

- Dùng Node.js 22 (`.nvmrc`), khớp `engines.node` mà Vercel dùng. Cài từ lockfile: `npm ci`.
- Chạy local: `npm run dev` (cổng 4321, chỉ mở trên 127.0.0.1).
- Kiểm kiểu: `npm run check`.
- Build tĩnh: `npm run build`, ra thư mục `out/`.
- Mở bản vừa build: `npm run preview` (cổng 4341; máy chủ tĩnh tự trả `out/404.html` cho đường dẫn không tồn tại).
- Playwright: `npm --prefix e2e ci`, `npm --prefix e2e exec -- playwright install chromium`, rồi `CI=1 npm --prefix e2e test -- --workers=1`. Playwright tự build và mở cổng 4341; giữ cổng này trống. Chọn spec phù hợp khi sửa luồng.

## Mã nguồn và quy ước

- `app/(vi)/` và `app/(en)/` là hai root layout; `app/(vi)/page.tsx` là `/`, `app/(en)/en/page.tsx` là `/en/`. Trang động nằm trong `app/(vi)/{labs,projects,blog}/[id]/` và bản `/en/` tương ứng.
- `src/components/` và `src/styles/` chứa giao diện dùng chung; component chỉ để render tĩnh thì giữ là server component, chỉ ba phần có tương tác (`Nav`, `Prompt`, `BackLink`) là client component.
- `src/content/{labs,blog}/` chứa Markdown có frontmatter; schema kiểm bằng zod trong `src/lib/content.ts`. `src/data/roadmap.ts` chứa trạng thái học phần, `src/data/projects.ts` chứa project. Theo `README.md` khi thêm/sửa lab, bài viết, project hoặc CV; giữ cặp nội dung Việt/Anh và giữ đúng ID lab khi đổi ngôn ngữ.
- `public/` chứa tài nguyên tĩnh. Không commit `out/` hay `.next/`.
- Route bài viết dùng đuôi `.blogpage.tsx` để khi chưa có bài `published` nào, bản xuất tĩnh không phải sinh route động rỗng; xem mục "Đăng blog" trong `README.md`.

## Kiểm tra và an toàn

- Khi sửa mã hoặc nội dung, chạy `npm run check` và `npm run build`. Với thay đổi giao diện hoặc điều hướng, dùng bản local để kiểm luồng liên quan. Smoke Labs: `/` → `/labs/lab-01/` (`vi`) → `/en/labs/lab-01/` (`en`) → dùng `cd ..` tới `/en/#labs`. Đối chiếu `e2e/tests/visitor-profile.spec.ts`; dùng `e2e/tests/terminal-prompt.spec.ts` khi sửa thanh lệnh và `e2e/tests/projects.spec.ts` khi sửa mục project. Ghi lệnh, kết quả, route/ngôn ngữ và phần chưa kiểm được.
- Smoke trong phiên trình duyệt mới, chỉ cho phép loopback `127.0.0.1`; không mở link ngoài và không dùng trang thật, tài khoản thật hay secret. Theo checklist trong `README.md` trước khi đăng ảnh hoặc CV, kể cả bỏ số điện thoại khỏi CV công khai.
- Vercel deploy từ `main`. Không push lên `main`, deploy, chạy workflow hoặc đổi cấu hình CI/Pages/quyền/secret nếu chưa được duyệt riêng.
