import type { Text } from '../i18n';

export const profile = {
  name: { vi: 'Trần Thanh Nam', en: 'Nam Tran' } satisfies Text,
  portraitAlt: { vi: 'Ảnh chân dung Trần Thanh Nam', en: 'Portrait of Nam Tran' } satisfies Text,
  intro: {
    vi: 'Tôi có hơn 3 năm kiểm thử phần mềm và đang chuyển hướng sang hỗ trợ, vận hành hạ tầng IT. Việc quen thuộc nhất của tôi là tìm nguyên nhân lỗi và viết lại rõ ràng để người khác xử lý được.',
    en: 'I have more than 3 years in software testing and I am moving into IT support and infrastructure operations. What I do best is find the cause of a fault and write it up so others can act on it.',
  } satisfies Text,
  location: {
    vi: 'Đà Nẵng, làm việc tại chỗ hoặc từ xa. Đang học Quản trị vận hành hệ thống tại Á Âu.',
    en: 'Da Nang, on site or remote. Currently studying System Administration at A Au.',
  } satisfies Text,
  jobs: [
    {
      period: { vi: '05/2024 – nay', en: '05/2024 – now' },
      company: 'Everfit Technology',
      role: 'Middle QA Automation',
      highlights: [
        {
          vi: 'Phân tích nguyên nhân gốc của lỗi và phối hợp với lập trình viên để xử lý.',
          en: 'Traced root causes and worked with developers to resolve them.',
        },
        {
          vi: 'Tự động hóa 80% test case thủ công bằng Cypress.',
          en: 'Automated 80% of manual test cases with Cypress.',
        },
        {
          vi: 'Hướng dẫn kỹ sư QA mới và duyệt mã kiểm thử.',
          en: 'Mentored junior QA engineers and reviewed test code.',
        },
      ],
    },
    {
      period: { vi: '09/2021 – 08/2023', en: '09/2021 – 08/2023' },
      company: 'FPT Software',
      role: 'Software Test Engineer',
      highlights: [
        {
          vi: 'Phân loại lỗi trên Rally, viết các bước tái hiện chi tiết cho đội kỹ thuật.',
          en: 'Triaged bugs in Rally with detailed replication steps for engineers.',
        },
        {
          vi: 'Giảm 40% thời gian kiểm thử hồi quy bằng Selenium và NUnit.',
          en: 'Cut regression testing time by 40% with Selenium and NUnit.',
        },
      ],
    },
  ],
  education: {
    period: '2016 – 2020',
    school: { vi: 'Đại học Tôn Đức Thắng', en: 'Ton Duc Thang University' } satisfies Text,
    degree: { vi: 'Cử nhân, Khoa học máy tính', en: 'Bachelor, Computer Science' } satisfies Text,
  },
  certificates: ['ISTQB CTFL (2022)', 'MicroStrategy Analyst (2022)', 'TOEIC 660'],
  contact: {
    email: 'tranthanhnam.tpqn@gmail.com',
    linkedin: 'https://linkedin.com/in/nam-tran-a11665172',
    github: 'https://github.com/namthtran98',
  },
};
