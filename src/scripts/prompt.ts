import { sections, type Lang, type Section } from '../i18n';
import { homePath } from '../lib/paths';

const messages = {
  vi: {
    label: 'Nhập lệnh',
    help: {
      open: 'mở một project, lab hoặc bài viết',
      back: 'về danh sách',
      cv: 'tải CV',
      lang: 'đổi ngôn ngữ',
      clear: 'xóa dòng này',
    },
    unknown: (input: string) => `Không có lệnh "${input}". Gõ help để xem các lệnh.`,
    noTarget: 'Không có mục này. Thử: open lab-01',
  },
  en: {
    label: 'Command line',
    help: {
      open: 'open a project, a lab or a post',
      back: 'back to the list',
      cv: 'download the CV',
      lang: 'switch language',
      clear: 'clear this message',
    },
    unknown: (input: string) => `Command "${input}" not found. Type help to see all commands.`,
    noTarget: 'Nothing by that name. Try: open lab-01',
  },
};

const dock = document.querySelector<HTMLElement>('.dock')!;
const form = dock.querySelector('form')!;
const input = dock.querySelector('input')!;
const output = dock.querySelector('output')!;
const label = dock.querySelector<HTMLElement>('.name')!;

const section = dock.dataset.section as Section | undefined;
const cv = dock.dataset.cv;
const targets = new Map<string, Record<Lang, string>>(JSON.parse(dock.dataset.targets!));

const alternate = (lang: Lang) => document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`);

/** Ngôn ngữ đã xem: của trang song ngữ, còn trang một ngôn ngữ thì lấy lần xem gần nhất. */
function seenLang(): Lang {
  const page = document.documentElement.lang as Lang;
  if (alternate(page)) return page;
  // localStorage ném lỗi khi trình duyệt chặn lưu trữ.
  try {
    return localStorage.getItem('lang') === 'en' ? 'en' : 'vi';
  } catch {
    return 'vi';
  }
}

const say = (text: string) => {
  output.lang = seenLang();
  output.textContent = text;
};

function go(url: string) {
  say('');
  location.assign(url);
}

const goSection = (id: Section) => go(`${homePath(seenLang())}#${id}`);

function switchLang() {
  const other: Lang = seenLang() === 'vi' ? 'en' : 'vi';
  const twin = alternate(other);
  go(twin ? new URL(twin.href).pathname + location.hash : homePath(other));
}

function download(href: string) {
  say('');
  const link = document.createElement('a');
  link.href = href;
  link.download = '';
  link.click();
}

function help() {
  const t = messages[seenLang()].help;
  const rows = [
    ['open lab-01', t.open],
    ['cd ..', t.back],
    ...(cv ? [['cv', t.cv]] : []),
    ['lang', t.lang],
    ['clear', t.clear],
  ];
  say([['whoami', ...sections].join('  '), ...rows.map(([name, text]) => `${name.padEnd(14)}${text}`)].join('\n'));
}

function run(raw: string) {
  const typed = raw.trim().replace(/\s+/g, ' ');
  if (!typed) return;

  const command = typed.toLowerCase();
  const [name, arg, ...rest] = command.split(' ');

  if (name === 'open') {
    const path = rest.length ? undefined : targets.get(arg)?.[seenLang()];
    return path ? go(path) : say(messages[seenLang()].noTarget);
  }

  if (command === 'help') return help();
  if (command === 'clear') return say('');
  if (command === 'lang') return switchLang();
  if (command === 'whoami') return goSection('about');
  if ((sections as readonly string[]).includes(command)) return goSection(command as Section);
  // Chỉ trang lab và blog truyền section, trang chính thì không.
  if (command === 'cd ..') return section && goSection(section);
  if (command === 'cv' && cv) return download(cv);

  say(messages[seenLang()].unknown(typed));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  run(input.value);
  input.value = '';
});

// Phím "/" đưa con trỏ vào thanh lệnh. Đang gõ lệnh thì "/" vẫn là ký tự thường.
addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
  if (document.activeElement === input) return;
  event.preventDefault();
  input.focus();
});

// pageshow chạy cả khi quay lại bằng nút Back (bfcache), lúc đó ngôn ngữ đã xem có thể đã đổi.
addEventListener('pageshow', () => {
  const lang = seenLang();
  label.lang = lang;
  label.textContent = messages[lang].label;
  output.textContent = '';
});

// Thanh lệnh nằm đè lên trang, nên trang cần chừa đúng chiều cao của nó (đổi theo dòng kết quả).
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--dock-height', `${dock.offsetHeight}px`);
}).observe(dock);

dock.hidden = false;
