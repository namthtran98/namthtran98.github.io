import { expect, test, type BrowserContext } from '@playwright/test';

const size = { width: 1280, height: 800 };

test.use({
  viewport: size,
  video: { mode: 'on', size },
  trace: 'on',
});

const PROJECTS = [
  { id: 'gplx-2027', name: 'GPLX 2027', live: 'https://gplx.namtran.tech/' },
  { id: 'enghub', name: 'EngHub', live: 'https://enghub.namtran.tech/' },
  { id: 'luyen-istqb', name: 'Luyện ISTQB', live: 'https://luyen-istqb.vercel.app/' },
];

const HEADINGS_VI = ['Bài toán', 'Đã làm', 'Kết quả', 'Stack', 'Link'];
const HEADINGS_EN = ['Problem', 'What I built', 'Results', 'Stack', 'Links'];

test('@smoke khách xem mục projects, mở trang chi tiết và đổi ngôn ngữ', async ({ page, context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const requests: string[] = [];
  const failures: string[] = [];
  const watch = (target: BrowserContext) => {
    target.on('request', (request) => requests.push(request.url()));
    target.on('requestfailed', (request) => failures.push(`${request.failure()?.errorText} ${request.url()}`));
    target.on('response', (response) => {
      if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
    });
    target.on('weberror', (error) => failures.push(error.error().message));
    target.on('console', (message) => {
      if (message.type() === 'error') failures.push(message.text());
    });
  };
  watch(context);

  const menu = page.getByRole('navigation', { name: 'Menu' });
  const section = page.locator('section#projects');
  const h1 = page.getByRole('heading', { level: 1 });

  await test.step('1. Menu có "projects", bấm vào đưa mục projects vào màn hình', async () => {
    await page.goto('/');
    await expect(section.getByRole('heading', { name: 'nam@danang:~$ projects --list' })).not.toBeInViewport();
    await menu.getByRole('link', { name: 'projects', exact: true }).click();
    await expect(page).toHaveURL('/#projects');
    await expect(section.getByRole('heading')).toBeInViewport();
  });

  await test.step('2. Mục projects có đúng ba project, mỗi project có link sống', async () => {
    for (const project of PROJECTS) {
      const name = section.getByRole('link', { name: project.name, exact: true });
      await expect(name).toHaveAttribute('href', `/projects/${project.id}/`);
      const live = section.locator(`a[href="${project.live}"]`);
      await expect(live).toHaveCount(1);
      await expect(live).toHaveAttribute('target', '_blank');
      await expect(live).toHaveAttribute('rel', /noopener/);
    }
    // Kho mã còn riêng tư nên hiện dạng chữ, không phải link chết.
    await expect(section.getByRole('link', { name: /mã kín/ })).toHaveCount(0);
    await expect(section.getByText('mã kín', { exact: true })).toHaveCount(3);
  });

  await test.step('3. Mở trang chi tiết GPLX 2027 bằng tiếng Việt', async () => {
    await section.getByRole('link', { name: 'GPLX 2027', exact: true }).click();
    await expect(page).toHaveURL('/projects/gplx-2027/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
    await expect(page).toHaveTitle('GPLX 2027 | Trần Thanh Nam');
    await expect(h1).toHaveText('GPLX 2027');
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(HEADINGS_VI);
    await expect(page.locator('ul.stack li')).toHaveText([
      'Flutter',
      'Dart',
      'Riverpod',
      'sqlite3',
      'Firebase',
      'Android',
    ]);

    const shots = page.locator('article img');
    await expect(shots).toHaveCount(2);
    // naturalWidth chỉ lớn hơn 0 khi trình duyệt đã tải và giải mã được ảnh.
    for (const alt of [
      /đang làm đề/,
      /Ôn lại câu sai/,
    ]) {
      const shot = page.getByRole('img', { name: alt });
      await shot.scrollIntoViewIfNeeded();
      await expect(shot).toHaveAttribute('width', '640');
      await expect(shot).toHaveAttribute('height', '1138');
      await expect.poll(() => shot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    }
  });

  await test.step('4. Nút EN giữ nguyên project, "cd .." về mục projects của /en/', async () => {
    await menu.getByRole('link', { name: 'Switch to English' }).click();
    await expect(page).toHaveURL('/en/projects/gplx-2027/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(h1).toHaveText('GPLX 2027');
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(HEADINGS_EN);

    await page.getByRole('link', { name: 'cd ..' }).click();
    await expect(page).toHaveURL('/en/#projects');
    await expect(section.getByRole('heading')).toBeInViewport();
    await expect(section.getByRole('link', { name: 'EngHub', exact: true })).toHaveAttribute(
      'href',
      '/en/projects/enghub/',
    );
  });

  await test.step('5. Sáu trang chi tiết đều trả 200, đúng ngôn ngữ và đủ mục', async () => {
    for (const prefix of ['', '/en']) {
      for (const project of PROJECTS) {
        const path = `${prefix}/projects/${project.id}/`;
        const response = await page.request.get(path);
        expect(response.ok(), path).toBe(true);
        await page.goto(path);
        await expect(page.locator('html')).toHaveAttribute('lang', prefix ? 'en' : 'vi');
        await expect(h1).toHaveText(project.name);
        await expect(page.getByRole('heading', { level: 2 })).toHaveText(prefix ? HEADINGS_EN : HEADINGS_VI);
      }
    }
  });

  await test.step('6. Rộng 360px: mục projects và trang chi tiết không cuộn ngang', async () => {
    await page.setViewportSize({ width: 360, height: size.height });
    for (const path of ['/#projects', '/projects/luyen-istqb/', '/en/projects/enghub/']) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
    }
  });

  await test.step('7. Link ngoài không tự tải, không có request lỗi', async () => {
    expect(requests.length).toBeGreaterThan(0);
    const external = requests.filter((url) => !url.startsWith('data:') && new URL(url).origin !== origin);
    expect(external).toEqual([]);
    expect(failures).toEqual([]);
  });
});
