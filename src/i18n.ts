export type Lang = 'vi' | 'en';
export type Text = Record<Lang, string>;

export const sections = ['about', 'experience', 'projects', 'labs', 'blog', 'roadmap', 'contact'] as const;
export type Section = (typeof sections)[number];

// Tên mục là "lệnh" nên giống nhau ở cả hai ngôn ngữ.
const nav: Record<Section, string> = {
  about: 'about',
  experience: 'experience',
  projects: 'projects',
  labs: 'labs',
  blog: 'blog',
  roadmap: 'roadmap',
  contact: 'contact',
};

export const ui = {
  vi: {
    menu: 'Menu',
    nav,
    cv: 'Tải CV',
    /** Nút đổi ngôn ngữ: hiện mã của ngôn ngữ còn lại. */
    switchLabel: 'EN',
    switchAria: 'Switch to English',
    status: {
      planned: 'Sắp làm',
      upcoming: 'Sắp học',
      learning: 'Đang học',
      done: 'Xong',
      todo: 'todo',
      published: 'Đã đăng',
    },
  },
  en: {
    menu: 'Menu',
    nav,
    cv: 'Get CV',
    switchLabel: 'VI',
    switchAria: 'Chuyển sang tiếng Việt',
    status: {
      planned: 'Planned',
      upcoming: 'Upcoming',
      learning: 'Learning',
      done: 'Done',
      todo: 'todo',
      published: 'Published',
    },
  },
} as const;

export type Status = keyof (typeof ui)['vi']['status'];
