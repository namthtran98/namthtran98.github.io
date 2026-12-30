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

Tạo file `src/content/labs/<id>.md` với các trường:

- `order`: số thứ tự hiển thị
- `title`: tên lab
- `summary`: tóm tắt ngắn
- `status`: trạng thái lab
- `scenario`: kịch bản thực hành
- `covers`: nội dung lab bao quát
- `completedAt`: ngày hoàn thành

Phần thân Markdown là bằng chứng của lab. Khi `status: done`, bắt buộc phải có phần thân.

## Đổi trạng thái học phần

Sửa trạng thái trong `src/data/roadmap.ts`.

## Đăng blog

1. Mở `src/content/blog/<slug>.md`.
2. Đổi `todo` thành `published`.
3. Thêm `publishedAt` và `description`.
4. Viết nội dung bài.

## CV

Đặt file CV tại `public/cv/nam-tran-cv.pdf`. Nếu chưa có file, nút CV tự ẩn.

Trước khi đăng, bỏ số điện thoại khỏi bản CV công khai.

## Checklist trước khi đăng ảnh

- [ ] Đã che mật khẩu, token và khóa API.
- [ ] Đã che địa chỉ IP công khai.
- [ ] Đã che tên người thật khác, không phải Nam.
- [ ] Không có dữ liệu nội bộ của công ty.
