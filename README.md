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

## Thêm project

Mở `src/data/projects.ts` và thêm một mục vào mảng `projects`. Mỗi project có:

- `id`: dùng làm đường dẫn, ví dụ `enghub` thành `/projects/enghub/` và `/en/projects/enghub/`.
- `name`, `tagline`, `period`, `problem`: object có `vi` và `en`.
- `built`, `results`: danh sách gạch đầu dòng, mỗi mục là object có `vi` và `en`.
- `stack`: danh sách chữ, giống nhau ở cả hai ngôn ngữ.
- `shots`: ảnh chụp thật của sản phẩm, mỗi ảnh có `image`, `alt` và `caption` song ngữ.
- `links`: `short` cho dòng ở trang chủ, `label` cho trang chi tiết, kèm `href` khi có địa chỉ công khai. Kho mã còn riêng tư thì bỏ `href` và ghi lý do ở `note` để không tạo link chết.

Ảnh đặt trong `src/assets/projects/` để Astro tự tối ưu. Dùng ảnh thật của sản phẩm: ảnh trình duyệt cho web, ảnh từ máy thật cho app di động; không dựng mockup.

Project tự hiện ở mục `projects` của trang chủ, ở menu và ở thanh lệnh (`open <id>`).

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
