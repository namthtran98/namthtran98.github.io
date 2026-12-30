# namthtran98.github.io

Trang portfolio của Nam, xây bằng Astro. Trang chạy tại https://namthtran98.github.io/.

## Chạy trên máy

Cần Node 24.

```sh
npm install
npm run dev     # xem trước tại http://localhost:4321
npm run build   # tạo thư mục dist/ để kiểm tra bản build
```

Không commit thư mục `dist/`.

## Bật GitHub Pages (chỉ làm một lần)

1. Vào repo trên GitHub → **Settings** → **Pages**.
2. Mục **Source** → chọn **GitHub Actions**.

Sau đó, mỗi lần push lên `main`, workflow `.github/workflows/deploy.yml` tự build và deploy.

## Thêm lab

Tạo file `src/content/labs/<id>.md`. Các trường:

- `order`: số thứ tự hiển thị (số).
- `title`: object có `vi` và `en`.
- `summary`: object có `vi` và `en`.
- `status`: một trong `planned`, `learning`, `done`.
- `scenario`: object có `vi` và `en`.
- `covers`: danh sách, mỗi mục là object có `vi` và `en`.
- `completedAt`: ngày hoàn thành. Chỉ bắt buộc khi `status: done`.

Ví dụ:

```yaml
---
order: 1
title:
  vi: Kiểm thử đăng nhập
  en: Login testing
summary:
  vi: Viết test case cho form đăng nhập.
  en: Write test cases for the login form.
status: done
scenario:
  vi: Kiểm thử form đăng nhập với dữ liệu hợp lệ và không hợp lệ.
  en: Test a login form with valid and invalid inputs.
covers:
  - vi: Giá trị biên
    en: Boundary values
  - vi: Thông báo lỗi
    en: Error messages
completedAt: 2026-03-15
---
```

Mỗi lab có hai trang: `/labs/<id>/` (tiếng Việt) và `/en/labs/<id>/` (tiếng Anh).

Phần thân Markdown là bằng chứng của lab, dùng chung cho cả hai trang. Khi `status: done`, bắt buộc phải có phần thân.

## Đổi trạng thái học phần

Sửa `status` trong `src/data/roadmap.ts`. Các giá trị hợp lệ:

- `upcoming`: chưa học.
- `learning`: đang học.
- `done`: đã xong.

## Đăng blog

1. Mở `src/content/blog/<slug>.md`.
2. Đổi `status: todo` thành `status: published`.
3. Thêm `publishedAt` và `description`.
4. Viết `title` là object có `vi` và `en`.
5. Viết nội dung bài.

## CV

Đặt file CV tại `public/cv/nam-tran-cv.pdf`. Nếu chưa có file, nút CV tự ẩn.

Trước khi đăng, bỏ số điện thoại khỏi bản CV công khai.

## Checklist trước khi đăng ảnh

- [ ] Đã che mật khẩu, token và khóa API.
- [ ] Đã che địa chỉ IP công khai.
- [ ] Đã che tên người thật khác, không phải Nam.
- [ ] Không có dữ liệu nội bộ của công ty.
