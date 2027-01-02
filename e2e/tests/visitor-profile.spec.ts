import { expect, test, type BrowserContext } from '@playwright/test';

const size = { width: 1280, height: 800 };

test.use({
  viewport: size,
  video: { mode: 'on', size },
  trace: 'on',
});

const SECTIONS = ['about', 'experience', 'labs', 'blog', 'roadmap', 'contact'];
const EMAIL = 'tranthanhnam.tpqn@gmail.com';
const LINKEDIN = 'https://linkedin.com/in/nam-tran-a11665172';
const LAB = 'PC and Windows troubleshooting';
// Số di động hoặc cố định Việt Nam: đầu 0 hoặc +84, cho phép dấu cách, chấm, gạch, ngoặc.
const VN_PHONE = /(?<![\w.])(?:\(?\+?84\)?|\(?0)[\s.\-()]*(?:[35789]|2\d)(?:[\s.\-()]*\d){8}(?!\d)/;

test('@smoke khách đọc hồ sơ, đổi sang tiếng Anh, mở lab rồi quay lại', async ({
  page,
  context,
  browser,
  baseURL,
}, testInfo) => {
  const origin = new URL(baseURL!).origin;
  const requests: string[] = [];
  const failures: string[] = [];
  const watch = (target: BrowserContext, { scriptsOff = false } = {}) => {
    target.on('request', (request) => requests.push(request.url()));
    target.on('requestfailed', (request) => {
      // Tắt JavaScript thì trình duyệt chặn các gói JS của Next.js; đó là điều mong đợi.
      if (scriptsOff && request.resourceType() === 'script' && request.failure()?.errorText === 'csp') return;
      failures.push(`${request.failure()?.errorText} ${request.url()}`);
    });
    target.on('response', (response) => {
      if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
    });
    target.on('weberror', (error) => failures.push(error.error().message));
    target.on('console', (message) => {
      if (message.type() === 'error') failures.push(message.text());
    });
  };
  watch(context);

  const h1 = page.getByRole('heading', { level: 1 });
  // Sáu mục không có tên truy cập được, nên định vị bằng id là đích của link trên menu.
  const section = (id: string) => page.locator(`section#${id}`);

  const expectPortrait = async (alt: string) => {
    const portrait = section('about').getByRole('img', { name: alt, exact: true });
    await expect(portrait).toBeVisible();
    // naturalWidth chỉ lớn hơn 0 khi trình duyệt đã tải và giải mã được ảnh.
    await expect.poll(() => portrait.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  };

  await test.step('1. Trang chính hiện tên "Trần Thanh Nam"', async () => {
    await page.goto('/');
    await expect(h1).toHaveText('Trần Thanh Nam');
    await expectPortrait('Ảnh chân dung Trần Thanh Nam');

    const weights = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts]
        .filter((font) => font.family.includes('JetBrains Mono') && font.status === 'loaded')
        .map((font) => font.weight);
    });
    expect(weights).toContain('400');
    expect(weights).toContain('700');
  });

  await test.step('2. Sáu mục đều hiển thị', async () => {
    for (const id of SECTIONS) {
      await section(id).scrollIntoViewIfNeeded();
      await expect(section(id).getByRole('heading').first()).toBeVisible();
    }
  });

  await test.step('3. Link email và LinkedIn đúng địa chỉ', async () => {
    const contact = section('contact');
    await contact.scrollIntoViewIfNeeded();
    await expect(contact.getByRole('link', { name: EMAIL })).toHaveAttribute('href', `mailto:${EMAIL}`);
    await expect(contact.getByRole('link', { name: 'nam-tran-a11665172' })).toHaveAttribute('href', LINKEDIN);
  });

  await test.step('4. HTML không có số điện thoại Việt Nam', async () => {
    const response = await page.request.get('/');
    expect(response.ok()).toBe(true);
    expect(await response.text()).not.toMatch(VN_PHONE);
    expect(await page.content()).not.toMatch(VN_PHONE);
  });

  await test.step('5. Blog có sáu chủ đề todo, không chủ đề nào là link', async () => {
    const blog = section('blog');
    await blog.scrollIntoViewIfNeeded();
    await expect(blog.getByText('todo', { exact: true })).toHaveCount(6);
    await expect(blog.getByRole('link')).toHaveCount(0);
  });

  await test.step('6. Bấm EN sang bản tiếng Anh', async () => {
    await page.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'Switch to English' }).click();
    await expect(page).toHaveURL('/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(h1).toHaveText('Nam Tran');
    await expectPortrait('Portrait of Nam Tran');
  });

  await test.step(`7. Mở lab "${LAB}"`, async () => {
    await section('labs').getByRole('link', { name: LAB }).click();
    await expect(page).toHaveURL('/en/labs/lab-01/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(h1).toHaveText(LAB);
  });

  await test.step('8. Evidence hiện "No evidence yet"', async () => {
    const evidence = page.getByRole('heading', { level: 2, name: 'Evidence' });
    await evidence.scrollIntoViewIfNeeded();
    await expect(page.getByText('No evidence yet')).toBeVisible();
  });

  await test.step('9. "cd .." quay về mục labs của /en/', async () => {
    await page.getByRole('link', { name: 'cd ..' }).click();
    await expect(page).toHaveURL('/en/#labs');
    await expect(section('labs').getByRole('heading')).toBeInViewport();
  });

  await test.step('10. Lab mở từ "/" hiện tiếng Việt, nút đổi ngôn ngữ giữ nguyên lab', async () => {
    const menu = page.getByRole('navigation', { name: 'Menu' });
    // Chờ trang tải xong trước khi rời đi, để không có request bị hủy giữa chừng.
    await page.waitForLoadState('load');
    await page.goto('/');
    await section('labs').getByRole('link', { name: 'Sửa lỗi máy tính và Windows' }).click();
    await expect(page).toHaveURL('/labs/lab-01/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
    await expect(page).toHaveTitle('Sửa lỗi máy tính và Windows | Trần Thanh Nam');
    await expect(h1).toHaveText('Sửa lỗi máy tính và Windows');
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(['Tình huống', 'Nội dung thực hành', 'Bằng chứng']);
    await expect(page.getByText('Đang học', { exact: true })).toBeVisible();
    await expect(page.getByText('Nhân viên văn phòng báo máy tính chạy chậm')).toBeVisible();
    await expect(page.getByText('Ghi lại triệu chứng và đặt đúng câu hỏi')).toBeVisible();
    await expect(page.getByText('Chưa có bằng chứng')).toBeVisible();
    await page.waitForLoadState('load');

    await menu.getByRole('link', { name: 'Switch to English' }).click();
    await expect(page).toHaveURL('/en/labs/lab-01/');
    await expect(h1).toHaveText(LAB);
    await page.waitForLoadState('load');

    await menu.getByRole('link', { name: 'Chuyển sang tiếng Việt' }).click();
    await expect(page).toHaveURL('/labs/lab-01/');
    await page.waitForLoadState('load');

    await page.getByRole('link', { name: 'cd ..' }).click();
    await expect(page).toHaveURL('/#labs');
    await page.waitForLoadState('load');
  });

  await test.step('11. Tắt JavaScript: tên, kinh nghiệm và lab vẫn hiện, "cd .." giữ ngôn ngữ', async () => {
    const noJs = await browser.newContext({
      baseURL,
      viewport: size,
      javaScriptEnabled: false,
      recordVideo: { dir: testInfo.outputPath('no-js'), size },
    });
    watch(noJs, { scriptsOff: true });
    const plain = await noJs.newPage();
    try {
      await plain.goto('/');
      await expect(plain.getByRole('heading', { level: 1 })).toHaveText('Trần Thanh Nam');
      const job = plain.getByText('Everfit Technology');
      await job.scrollIntoViewIfNeeded();
      await expect(job).toBeVisible();
      const lab = plain.getByRole('link', { name: 'Sửa lỗi máy tính và Windows' });
      await lab.scrollIntoViewIfNeeded();
      await expect(lab).toBeVisible();

      await plain.goto('/en/labs/lab-01/');
      await plain.getByRole('link', { name: 'cd ..' }).click();
      await expect(plain).toHaveURL('/en/#labs');
      await plain.waitForLoadState('load');
    } finally {
      await noJs.close();
      await testInfo.attach('no-js-video', { path: await plain.video()!.path(), contentType: 'video/webm' });
    }
  });

  await test.step('12. Rộng 360px không cuộn ngang', async () => {
    await page.setViewportSize({ width: 360, height: size.height });
    await page.goto('/');
    await expect(h1).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    // Cuộn tới cuối trang để video cho thấy cả trang ở 360px.
    await section('contact').scrollIntoViewIfNeeded();
    await expect(section('contact')).toBeInViewport();
  });

  await test.step('13. Không có request ngoài origin, không có request lỗi', async () => {
    expect(requests.length).toBeGreaterThan(0);
    const external = requests.filter((url) => !url.startsWith('data:') && new URL(url).origin !== origin);
    expect(external).toEqual([]);
    expect(failures).toEqual([]);
  });
});
