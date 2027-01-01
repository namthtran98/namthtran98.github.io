---
name: qa
description: Kiểm tra chức năng Portfolio theo diff hoặc chạy smoke cài đặt trên bản build cục bộ.
---

# QA Portfolio

1. Đọc `.factory/skills/qa/config.yaml`. In SHA, mục tiêu và phạm vi kiểm. Chỉ dùng checkout hiện tại và origin loopback trong config, không dùng trang triển khai, tài khoản thật hoặc dữ liệu production.
2. Chọn app bằng `path_patterns`, dựa trên `git diff --name-only <base>...HEAD`, `git diff --name-only HEAD` và `git ls-files --others --exclude-standard`. Dùng base được chỉ định hoặc `origin/main`; không fetch để tìm base. Nếu không có base hợp lệ, dừng với `BLOCKED` thay vì suy diễn. Diff chỉ ở `.factory/`, workflow, docs hoặc test là `INCONCLUSIVE`. Khi yêu cầu rõ `smoke setup`, bỏ bước chọn theo diff và chạy đúng `smoke.app`/`smoke.flow` trên checkout hiện tại.
3. Mở module `apps.<app>.skill` được chọn. Với web, gọi `droid-control` trước khi chạy, dùng route web và các atom Capture/Verify. Tạo phiên browser độc lập và áp dụng `environments.<target>.allowed_browser_domains` ngay từ khi mở. Chỉ điều hướng hưởng ứng điều kiện origin và ràng buộc của môi trường; nếu không thể giới hạn mạng, báo `BLOCKED`. Đọc `video_evidence` và `droid_control.compose` mỗi lượt; khi cả hai bật mới chạy Compose với preset `factory`.
4. Dùng `.factory/skills/qa/REPORT-TEMPLATE.md`. Chọn các luồng liên quan, không chạy lint, unit test hoặc suite Playwright thay cho QA tương tác. Test dự án chạy riêng và báo riêng. Không bỏ qua phần không thử được; ghi `BLOCKED` kèm điều kiện gỡ vướng. Dùng snapshot văn bản không có credential, danh tính hoặc URL ngoài. Dừng server/browser do lượt này mở, không dừng tiến trình có sẵn.
5. Với `failure_learning: open_pr`, nếu có bài học môi trường mới, ghi đề xuất trong báo cáo và có thể chuẩn bị `qa-results/skill-updates.json` (mảng `file`, `section`, `action`, `content`). Chỉ chuẩn bị cục bộ: không commit, push, mở hoặc cập nhật PR, viết bình luận hoặc triển khai. Không chạy workflow trong khi `ci.status` còn `pending_configuration`.
