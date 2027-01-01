---
name: qa-web
description: Kiểm luồng mở lab, giữ lab khi đổi ngôn ngữ và quay lại Portfolio.
---

# Web Portfolio

## Mục tiêu và preflight

Node 24, `npm ci`; dùng bản build/preview từ config trên `127.0.0.1:4341`. Không dùng GitHub Pages hoặc preview branch bên ngoài. Kiểm nguồn tiến trình khi cổng đã bận; báo `BLOCKED` nếu không xác minh được.

Dùng Droid Control route web, Capture/Verify. Tạo phiên mới không restore/profile, giới hạn origin nội bộ. Khách không auth/seed. Không mở link email, profile bên ngoài hoặc ghi thông tin cá nhân.

## lab-language-return

1. Đặt viewport thật 1280×800 rồi lặp lại ở 390×844; xác nhận bằng chiều rộng trình duyệt. Tại `/`, bấm link lab nội bộ tới `/labs/lab-01/`. Kiểm `lang=vi`, heading lab và không cuộn ngang.
2. Bấm đổi ngôn ngữ tới `/en/labs/lab-01/`, kiểm `lang=en` và giữ nguyên ID lab; bấm `cd ..`, xác nhận `/en/#labs`. Ghi bằng chứng URL tương đối và trạng thái `lang`, không chụp hồ sơ liên hệ.
3. Nếu diff chạm thanh lệnh, kiểm phím `/` đưa focus vào input, kiểm điều hướng theo ngôn ngữ. Đây là browser, không dùng driver terminal.

Đối chiếu `e2e/tests/visitor-profile.spec.ts` và `terminal-prompt.spec.ts`. Không coi nhãn Playwright mobile là bằng chứng viewport, vì spec có thể ghi đè chiều rộng.
