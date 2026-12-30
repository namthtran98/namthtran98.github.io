import { defineConfig, devices } from '@playwright/test';

// Cổng riêng, để không đụng máy chủ dev ở 4321 và e2e của enghub ở 4329.
const baseURL = 'http://127.0.0.1:4341';

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL,
    launchOptions: { slowMo: Number(process.env.QA_SLOW_MO) || 0 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4341',
    cwd: '..',
    // ASTRO_PREVIEW_BACKGROUND=0: Astro tự chạy nền khi thấy AI agent, làm Playwright tưởng máy chủ đã tắt.
    env: { ASTRO_PREVIEW_BACKGROUND: '0' },
    url: baseURL,
    // Luôn build lại: máy chủ có sẵn có thể phục vụ bản cũ.
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
