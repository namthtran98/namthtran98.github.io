import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://namtran.tech',
  // Giữ khoảng trắng giữa chữ và link khi xuống dòng trong file .astro.
  compressHTML: true,
  devToolbar: { enabled: false },
});
