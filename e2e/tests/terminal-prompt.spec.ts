import { expect, test, type Page } from '@playwright/test';

const size = { width: 1280, height: 800 };

test.use({
  viewport: size,
  // Kích thước mặc định của video bị thu nhỏ, chữ khó đọc.
  video: { mode: 'on', size },
  trace: 'on',
  contextOptions: { reducedMotion: 'reduce' },
});

const unknownCommand = (input: string) => `Command "${input}" not found. Type help to see all commands.`;
const NO_TARGET = 'Nothing by that name. Try: open lab-01';
const XSS = '<img src=x onerror=alert(1)>';

const sectionHeading = (page: Page, command: string) =>
  page.getByRole('heading', { level: 2, name: `nam@danang:~$ ${command}`, exact: true });

test('@feature khách điều hướng bằng thanh lệnh', async ({ page, browser, baseURL }, testInfo) => {
  const input = page.getByRole('textbox', { name: /^(Nhập lệnh|Command line)$/ });
  const output = page.getByRole('status');

  async function type(command: string) {
    await input.pressSequentially(command);
    await input.press('Enter');
  }

  const failedFonts: string[] = [];
  page.on('requestfailed', (request) => {
    if (request.resourceType() === 'font') failedFonts.push(request.url());
  });
  page.on('response', (response) => {
    if (response.request().resourceType() === 'font' && !response.ok()) failedFonts.push(response.url());
  });
  const dialogs: string[] = [];
  page.on('dialog', async (dialog) => {
    dialogs.push(dialog.message());
    await dialog.dismiss();
  });

  await test.step('1. Mở "/": ô nhập không tự nhận focus', async () => {
    await page.goto('/');
    const loadedFaces = await page.evaluate(async () => {
      await Promise.all(['400', '700'].map((weight) => document.fonts.load(`${weight} 16px "JetBrains Mono"`, 'Nhập lệnh')));
      return [...document.fonts]
        .filter((face) => face.family.includes('JetBrains Mono') && face.status === 'loaded')
        .map((face) => face.weight);
    });
    expect(loadedFaces).toEqual(expect.arrayContaining(['400', '700']));
    expect(failedFonts).toEqual([]);

    await expect(input).toBeVisible();
    await expect(input).not.toBeFocused();
  });

  await test.step('1b. Phím "/" đưa con trỏ vào ô nhập, trong ô nhập thì gõ ra "/"', async () => {
    await page.keyboard.press('Control+/');
    await expect(input).not.toBeFocused();
    await page.keyboard.press('/');
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('');
    await page.keyboard.press('/');
    await expect(input).toHaveValue('/');
    await input.clear();
  });

  await test.step('2. "help" liệt kê labs, blog và open lab-01', async () => {
    await type('help');
    await expect(output).toHaveText(/\blabs\b.*\bblog\b.*open lab-01/s);
  });

  await test.step('3. "  ROADMAP  " đưa mục roadmap vào màn hình', async () => {
    const heading = sectionHeading(page, 'roadmap');
    await expect(heading).not.toBeInViewport();
    await type('  ROADMAP  ');
    await expect(heading).toBeInViewport();
  });

  await test.step('4. "open lab-01" mở trang lab tiếng Việt', async () => {
    await type('open lab-01');
    await page.waitForURL('/labs/lab-01/');
    await expect(page.getByRole('heading', { level: 1, name: 'Sửa lỗi máy tính và Windows' })).toBeVisible();
  });

  await test.step('5. "lang" trên trang lab đổi ngôn ngữ, giữ nguyên lab', async () => {
    await type('lang');
    await page.waitForURL('/en/labs/lab-01/');
    await expect(page.getByRole('heading', { level: 1, name: 'PC and Windows troubleshooting' })).toBeVisible();
    await type('lang');
    await page.waitForURL('/labs/lab-01/');
  });

  await test.step('6. "cd .." về mục labs của trang chính', async () => {
    await type('cd ..');
    await page.waitForURL('/#labs');
    await expect(sectionHeading(page, 'labs --list')).toBeInViewport();
  });

  await test.step('7. "lang" chuyển sang trang tiếng Anh, giữ mục đang xem', async () => {
    await type('lang');
    await page.waitForURL('/en/#labs');
    await expect(page.getByText('Small office network', { exact: true })).toBeVisible();
  });

  await test.step('8. "sudo" báo lệnh không tồn tại', async () => {
    await type('sudo');
    await expect(output).toHaveText(unknownCommand('sudo'));
  });

  await test.step('9. "open lab-99" báo không có mục, URL không đổi', async () => {
    await type('open lab-99');
    await expect(output).toHaveText(NO_TARGET);
    await expect(page).toHaveURL('/en/#labs');
  });

  await test.step('10. "open" với bài blog todo báo cùng câu, URL không đổi', async () => {
    const todoPost = page.getByText('Claude Duet', { exact: true }).locator('..');
    await expect(todoPost).toContainText('todo');
    // Xóa câu của bước 9, để câu dưới đây chắc chắn là kết quả mới.
    await type('clear');
    await expect(output).toBeEmpty();

    await type('open claude-duet');
    await expect(output).toHaveText(NO_TARGET);
    await expect(page).toHaveURL('/en/#labs');
  });

  await test.step('11. Thẻ img gõ vào chỉ hiện dạng chữ', async () => {
    const images = await page.locator('img').count();
    await type(XSS);
    await expect(output).toHaveText(unknownCommand(XSS));
    await expect(page.locator('img')).toHaveCount(images);
    expect(dialogs).toEqual([]);
  });

  await test.step('12. "clear" làm trống vùng kết quả', async () => {
    await type('clear');
    await expect(output).toBeEmpty();
    expect(dialogs).toEqual([]);
  });

  await test.step('13. Đang xem tiếng Anh: "open lab-01" và "cd .." giữ tiếng Anh', async () => {
    await type('open lab-01');
    await page.waitForURL('/en/labs/lab-01/');
    await type('cd ..');
    await page.waitForURL('/en/#labs');
  });

  await test.step('14. "open lab-01" từ trang 404 mở bản theo ngôn ngữ đã xem', async () => {
    await page.goto('/khong-co-trang-nay/');
    await expect(page.getByRole('heading', { level: 1, name: 'command not found' })).toBeVisible();
    await type('open lab-01');
    await page.waitForURL('/en/labs/lab-01/');
  });

  await test.step('15. Tắt JavaScript: không có thanh lệnh, menu vẫn dùng được', async () => {
    // Context tạo tay không tự quay video, nên khai báo recordVideo riêng.
    const context = await browser.newContext({
      baseURL,
      viewport: size,
      reducedMotion: 'reduce',
      javaScriptEnabled: false,
      recordVideo: { dir: testInfo.outputPath('no-js'), size },
    });
    try {
      const noJs = await context.newPage();
      await noJs.goto('/');
      await expect(noJs.getByRole('textbox')).toHaveCount(0);
      await expect(noJs.getByPlaceholder('help')).toBeHidden();

      const heading = sectionHeading(noJs, 'contact');
      await expect(heading).not.toBeInViewport();
      await noJs.getByRole('navigation', { name: 'Menu' }).getByRole('link', { name: 'contact', exact: true }).click();
      await expect(noJs).toHaveURL('/#contact');
      await expect(heading).toBeInViewport();
    } finally {
      await context.close();
    }
  });
});
