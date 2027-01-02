'use client';

import { useEffect, useRef } from 'react';
import { sections, type Lang, type Section } from '@/i18n';
import { homePath } from '@/lib/paths';
import styles from './Prompt.module.css';

interface Props {
  lang: Lang;
  section?: Section;
  cvHref: string | null;
  targets: [string, Record<Lang, string>][];
}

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

export default function Prompt({ lang, section, cvHref, targets }: Props) {
  const dockRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLOutputElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dock = dockRef.current;
    const form = formRef.current;
    const input = inputRef.current;
    const output = outputRef.current;
    const label = labelRef.current;
    if (!dock || !form || !input || !output || !label) return;

    const cv = cvHref ?? undefined;
    const targetMap = new Map<string, Record<Lang, string>>(targets);

    const alternate = (lang: Lang) =>
      document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${lang}"]`);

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
      say(
        [['whoami', ...sections].join('  '), ...rows.map(([name, text]) => `${name.padEnd(14)}${text}`)].join('\n'),
      );
    }

    function run(raw: string) {
      const typed = raw.trim().replace(/\s+/g, ' ');
      if (!typed) return;

      const command = typed.toLowerCase();
      const [name, arg, ...rest] = command.split(' ');

      if (name === 'open') {
        const path = rest.length ? undefined : targetMap.get(arg)?.[seenLang()];
        return path ? go(path) : say(messages[seenLang()].noTarget);
      }

      if (command === 'help') return help();
      if (command === 'clear') return say('');
      if (command === 'lang') return switchLang();
      if (command === 'whoami') return goSection('about');
      if ((sections as readonly string[]).includes(command)) return goSection(command as Section);
      // Chỉ trang lab và project truyền section, trang chính thì không.
      if (command === 'cd ..') return section && goSection(section);
      if (command === 'cv' && cv) return download(cv);

      say(messages[seenLang()].unknown(typed));
    }

    const onSubmit = (event: SubmitEvent) => {
      event.preventDefault();
      run(input.value);
      input.value = '';
    };

    // Phím "/" đưa con trỏ vào thanh lệnh. Đang gõ lệnh thì "/" vẫn là ký tự thường.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      if (document.activeElement === input) return;
      event.preventDefault();
      input.focus();
    };

    // pageshow chạy cả khi quay lại bằng nút Back (bfcache), lúc đó ngôn ngữ đã xem có thể đã đổi.
    const onPageShow = () => {
      const seen = seenLang();
      label.lang = seen;
      label.textContent = messages[seen].label;
      output.textContent = '';
    };

    form.addEventListener('submit', onSubmit);
    addEventListener('keydown', onKeyDown);
    addEventListener('pageshow', onPageShow);

    // Thanh lệnh nằm đè lên trang, nên trang cần chừa đúng chiều cao của nó (đổi theo dòng kết quả).
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--dock-height', `${dock.offsetHeight}px`);
    });
    observer.observe(dock);

    onPageShow();
    dock.hidden = false;

    return () => {
      form.removeEventListener('submit', onSubmit);
      removeEventListener('keydown', onKeyDown);
      removeEventListener('pageshow', onPageShow);
      observer.disconnect();
    };
  }, [targets, cvHref, section]);

  return (
    <div
      ref={dockRef}
      className={styles.dock}
      data-section={section}
      data-cv={cvHref ?? undefined}
      data-targets={JSON.stringify(targets)}
      hidden
    >
      <output ref={outputRef} htmlFor="prompt-input" aria-live="polite"></output>
      <form ref={formRef}>
        <label htmlFor="prompt-input">
          <span aria-hidden="true">
            <span className={styles.host}>nam@danang:</span>~$
          </span>
          <span ref={labelRef} className={styles.name} lang={lang}></span>
        </label>
        <input
          ref={inputRef}
          id="prompt-input"
          type="text"
          placeholder="help"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
        />
      </form>
    </div>
  );
}
