import type { StaticImageData } from 'next/image';
import type { Text } from '../i18n';
import enghubCourses from '../assets/projects/enghub-courses.png';
import enghubHome from '../assets/projects/enghub-home.png';
import gplxQuestion from '../assets/projects/gplx-question.png';
import gplxReview from '../assets/projects/gplx-review.png';
import istqbHome from '../assets/projects/istqb-home.png';

/** Ảnh chụp thật của sản phẩm: ảnh trình duyệt cho web, ảnh từ máy thật cho app Android. */
export interface Shot {
  image: StaticImageData;
  alt: Text;
  caption: Text;
}

export interface Link {
  /** Nhãn ngắn trên trang chủ. */
  short: Text;
  /** Nhãn ở mục "Link" của trang chi tiết. */
  label: Text;
  /** Bỏ trống khi chưa có địa chỉ công khai. */
  href?: string;
  /** Lý do không có link, ví dụ kho mã còn để riêng tư. */
  note?: Text;
}

export interface Project {
  id: string;
  name: Text;
  period: Text;
  /** Một tới hai câu cho dòng ở trang chủ. */
  tagline: Text;
  stack: string[];
  problem: Text;
  built: Text[];
  results: Text[];
  shots: Shot[];
  links: Link[];
}

const privateRepo = (repo: string): Link => ({
  short: { vi: 'mã kín', en: 'code private' },
  label: { vi: 'Mã nguồn', en: 'Source' },
  note: {
    vi: `Kho GitHub ${repo} đang để riêng tư, chưa mở cho người ngoài.`,
    en: `The GitHub repository ${repo} is private and not open to outside readers yet.`,
  },
});

export const projects: Project[] = [
  {
    id: 'gplx-2027',
    name: { vi: 'GPLX 2027', en: 'GPLX 2027' },
    period: { vi: '12/2026 – nay', en: '12/2026 – now' },
    tagline: {
      vi: 'App Flutter ôn lý thuyết lái xe máy A1 và A: 600 câu hỏi, 390 biển báo và lời giải cho từng câu.',
      en: 'A Flutter app for the A1 and A motorcycle theory exam: 600 questions, 390 road signs and an explanation for each answer.',
    },
    stack: ['Flutter', 'Dart', 'Riverpod', 'sqlite3', 'Firebase', 'Android'],
    problem: {
      vi: 'Người thi bằng lái A1 và A phải nhớ hàng trăm câu lý thuyết và gần 400 biển báo, trong khi đề thi đã đổi theo Thông tư 12/2025/TT-BCA. App cũ viết bằng React Native không còn được bảo trì nên không theo kịp bộ câu hỏi mới.',
      en: 'Riders taking the A1 and A licence exam have to memorise hundreds of theory questions and nearly 400 road signs, and the exam rules changed under Circular 12/2025/TT-BCA. The earlier React Native app was no longer maintained, so it fell behind the new question bank.',
    },
    built: [
      {
        vi: 'Viết lại toàn bộ bằng Flutter, tách hai bản cài: bản `thu` có màn hình cho người thử, bản `chinh` không biên dịch phần đó vào.',
        en: 'Rewrote the app in Flutter with two builds: a `thu` build with a screen for testers, and a `chinh` build that never compiles that screen in.',
      },
      {
        vi: 'Bộ câu hỏi đóng sẵn trong app: 600 câu, 390 biển báo và lời giải cho 250 câu.',
        en: 'A question bank bundled with the app: 600 questions, 390 road signs and explanations for 250 questions.',
      },
      {
        vi: 'Luật chấm bài, sinh đề, lịch ôn và gộp tiến độ nằm trong use case riêng để test được bằng `flutter test`.',
        en: 'Scoring, exam generation, the review schedule and progress merging live in use cases of their own, covered by `flutter test`.',
      },
      {
        vi: 'Trang chính sách riêng ở gplx.namtran.tech cho Quyền riêng tư, Điều khoản và Xóa tài khoản, vì Google đòi có cả ba trước khi mở thử kín.',
        en: 'A separate policy site at gplx.namtran.tech for Privacy, Terms and Account deletion, because Google requires all three before closed testing.',
      },
    ],
    results: [
      {
        vi: 'Bộ dữ liệu thật đang dùng: 600 câu hỏi, 390 biển báo, 5 nhóm biển báo theo Thông tư 12/2025.',
        en: 'The data the app ships with: 600 questions, 390 road signs and 5 sign groups under Circular 12/2025.',
      },
      {
        vi: '78 tệp test cho phần luật chơi, dữ liệu và đồng bộ tiến độ.',
        en: '78 test files covering the rules, the data and progress syncing.',
      },
      {
        vi: 'Đang đưa lên Google Play qua kênh thử nội bộ; mốc mở thử kín 01/02/2027 và phát hành trước 08/03/2027.',
        en: 'Going to Google Play through the internal test track; closed testing is planned for 01/02/2027 and release before 08/03/2027.',
      },
    ],
    shots: [
      {
        image: gplxQuestion,
        alt: {
          vi: 'Màn hình app Ôn GPLX 2027 đang làm đề: câu hỏi về biển báo, hai lựa chọn và lời giải thích đáp án đúng.',
          en: 'The Ôn GPLX 2027 app during a mock exam: a road sign question, two options and an explanation of the correct answer.',
        },
        caption: {
          vi: 'Chấm xong mỗi câu thì hiện lời giải, không chỉ đúng hay sai.',
          en: 'The explanation appears as soon as a question is answered, not just the score.',
        },
      },
      {
        image: gplxReview,
        alt: {
          vi: 'Màn hình "Ôn lại câu sai" trong app Ôn GPLX 2027, liệt kê các câu từng làm sai kèm ngày gặp lại.',
          en: 'The "Review wrong answers" screen in Ôn GPLX 2027, listing missed questions with the date they come back.',
        },
        caption: {
          vi: 'Câu sai quay lại sau 1, 3 rồi 7 ngày; đúng cả ba lần thì rời danh sách.',
          en: 'A missed question returns after 1, 3 and then 7 days; three correct answers and it leaves the list.',
        },
      },
    ],
    links: [
      {
        short: { vi: 'chính sách ↗', en: 'policy ↗' },
        label: { vi: 'Trang chính sách và điều khoản của app', en: 'The app policy and terms site' },
        href: 'https://gplx.namtran.tech/',
      },
      privateRepo('namthtran98/GPLX-2027'),
    ],
  },
  {
    id: 'enghub',
    name: { vi: 'EngHub', en: 'EngHub' },
    period: { vi: '12/2026 – nay', en: '12/2026 – now' },
    tagline: {
      vi: 'Trang so sánh khoá học tiếng Anh từ các đối tác affiliate: lọc theo trình độ CEFR, mục tiêu và học phí.',
      en: 'A comparison site for English courses from affiliate partners, filtered by CEFR level, goal and price.',
    },
    stack: ['Astro', 'TypeScript', 'Vercel', 'Playwright'],
    problem: {
      vi: 'Muốn so một khoá tiếng Anh, người học phải mở trang của từng trung tâm, mỗi nơi ghi học phí một kiểu: theo tháng, theo buổi, theo gói. Bên giới thiệu khoá học cũng không có chỗ đặt link affiliate cho gọn.',
      en: 'Comparing English courses meant opening each provider site, where prices are quoted differently: per month, per session or per package. There was also no tidy place to put affiliate links.',
    },
    built: [
      {
        vi: 'Trang tĩnh dựng bằng Astro. Khoá học, đối tác và bảng giá là dữ liệu Markdown/JSON, thêm khoá mới không phải sửa code.',
        en: 'A static site built with Astro. Courses, providers and price tables are Markdown/JSON data, so a new course needs no code change.',
      },
      {
        vi: 'Bốn kiểu tính học phí: theo buổi, trả một lần, theo gói và theo bậc, để so được cả trung tâm tính theo tháng lẫn theo buổi.',
        en: 'Four pricing models: per session, one-off, subscription and tiered, so monthly and per-session providers can be compared.',
      },
      {
        vi: 'Lọc theo trình độ CEFR, mục tiêu, độ tuổi, hình thức học và đối tác; mỗi khoá có trang riêng.',
        en: 'Filters by CEFR level, goal, age, class format and provider; every course has its own page.',
      },
      {
        vi: 'Dữ liệu sai thì build dừng và báo đúng tên tệp; phần còn thiếu in ra dòng `[dữ liệu]` chứ không hiện số bịa trên trang.',
        en: 'Bad data stops the build and names the file; missing figures print as `[dữ liệu]` notes instead of invented numbers on the page.',
      },
    ],
    results: [
      {
        vi: '11 khoá học của Kyna English đang hiện trên trang, kèm bảng quy đổi chứng chỉ CEFR – Cambridge – IELTS – TOEIC.',
        en: '11 Kyna English courses are live, with a CEFR, Cambridge, IELTS and TOEIC equivalence table.',
      },
      {
        vi: 'Bản production chạy ở enghub.namtran.tech, deploy qua Vercel.',
        en: 'Production runs at enghub.namtran.tech, deployed on Vercel.',
      },
      {
        vi: '7 tệp spec Playwright phủ luồng phụ huynh, schema khoá học, SEO và trang liên hệ.',
        en: '7 Playwright spec files covering the parent flow, course schema, SEO output and the contact page.',
      },
    ],
    shots: [
      {
        image: enghubHome,
        alt: {
          vi: 'Trang chủ EngHub với tiêu đề "Chọn khoá tiếng Anh theo trình độ và học phí" và bảng quy đổi chứng chỉ CEFR.',
          en: 'The EngHub home page titled "Choose an English course by level and price", with the CEFR equivalence table.',
        },
        caption: {
          vi: 'Trang chủ: đối chiếu chứng chỉ đang có với trình độ CEFR trước khi lọc.',
          en: 'Home page: match the certificate you hold to a CEFR level before filtering.',
        },
      },
      {
        image: enghubCourses,
        alt: {
          vi: 'Trang danh sách khoá học của EngHub với bộ lọc theo người học, mục tiêu, trình độ và học phí.',
          en: "EngHub's course list with filters for learner, goal, level and price.",
        },
        caption: {
          vi: 'Danh sách khoá học: 7 bộ lọc, mỗi khoá hiện đối tác, độ tuổi, trình độ và hình thức.',
          en: 'Course list: 7 filters, and each course shows provider, age range, level and format.',
        },
      },
    ],
    links: [
      {
        short: { vi: 'live ↗', en: 'live ↗' },
        label: { vi: 'Trang đang chạy', en: 'The live site' },
        href: 'https://enghub.namtran.tech/',
      },
      privateRepo('namthtran98/enghub'),
    ],
  },
  {
    id: 'luyen-istqb',
    name: { vi: 'Luyện ISTQB', en: 'Luyện ISTQB' },
    period: { vi: '12/2026 – nay', en: '12/2026 – now' },
    tagline: {
      vi: 'Trang ôn thi ISTQB CTFL v4.0 bằng tiếng Việt: 472 câu có lời giải, đề 40 câu đúng trọng số đề thật, vào bằng mã mời.',
      en: 'A Vietnamese study site for ISTQB CTFL v4.0: 472 explained questions and a 40-question mock exam that follows the real blueprint, entered with an invite code.',
    },
    stack: ['React', 'Hono', 'Cloudflare Workers', 'D1', 'Turso', 'Vercel'],
    problem: {
      vi: 'Tài liệu ôn ISTQB tiếng Việt thường chỉ là đề cũ, không nói vì sao đáp án đúng. Người học cần lời giải theo từng chương và một đề mô phỏng đúng trọng số 6 chương của CTFL v4.0.',
      en: 'Vietnamese ISTQB material is usually an old paper with no reason for the right answer. Learners need chapter-by-chapter explanations and a mock exam that follows the CTFL v4.0 blueprint across its 6 chapters.',
    },
    built: [
      {
        vi: '472 câu hỏi tự soạn theo 6 chương của CTFL v4.0.1; mỗi câu có lời giải tiếng Việt và bản tiếng Anh.',
        en: '472 original questions across the 6 chapters of CTFL v4.0.1, each with a Vietnamese explanation and an English counterpart.',
      },
      {
        vi: '10 đề, mỗi đề 40 câu theo đúng trọng số chương 8/6/4/11/9/2, và chế độ ôn lại câu sai theo lịch 1, 3, 7 ngày.',
        en: '10 mock exams of 40 questions each, weighted 8/6/4/11/9/2 by chapter, plus a wrong-answer review on a 1, 3, 7 day schedule.',
      },
      {
        vi: 'Đăng nhập Google và mã mời: chủ khoá tạo mã rồi gửi link vào học, không mở đăng ký công khai.',
        en: 'Google sign-in plus invite codes: the owner creates a code and sends the link, with no public sign-up.',
      },
      {
        vi: 'API Hono chạy trên Cloudflare Workers, dữ liệu ở D1; câu hỏi được kiểm trước khi đóng gói.',
        en: 'A Hono API on Cloudflare Workers with data in D1; questions are validated before they are bundled.',
      },
    ],
    results: [
      {
        vi: 'Bản production chạy ở luyen-istqb.vercel.app: trang chủ và màn nhập mã mời đã lên, phần API còn trong đợt chuyển dữ liệu sang Turso.',
        en: 'Production runs at luyen-istqb.vercel.app: the home page and invite-code screen are live, and the API is still part of the move to Turso.',
      },
      {
        vi: 'Đang chuyển hạ tầng sang Vercel + Turso: đã có điểm vào Vercel, script áp migration và chép dữ liệu từ D1, kèm bước đối chiếu số dòng hai bên.',
        en: 'Moving the infrastructure to Vercel and Turso: the Vercel entry point, plus scripts that apply migrations and copy data from D1 with a row-count check on both sides.',
      },
      {
        vi: 'Toàn bộ nằm trong một monorepo pnpm: trang, phần dùng chung và bộ câu hỏi, có e2e Playwright ở 1280 px và 390 px.',
        en: 'Everything sits in one pnpm monorepo: the site, shared packages and the question bank, with Playwright e2e at 1280 px and 390 px.',
      },
    ],
    shots: [
      {
        image: istqbHome,
        alt: {
          vi: 'Trang chủ Luyện ISTQB với ô nhập mã mời và bảng 40 câu trong đề thi chia theo 6 chương.',
          en: 'The Luyện ISTQB home page with an invite-code field and the 40-question exam split across 6 chapters.',
        },
        caption: {
          vi: 'Trang chủ: vào bằng mã mời, kèm bảng giải thích 40 câu trong đề đến từ chương nào.',
          en: 'Home page: entry by invite code, with a table showing how the 40 exam questions split by chapter.',
        },
      },
    ],
    links: [
      {
        short: { vi: 'live ↗', en: 'live ↗' },
        label: { vi: 'Trang đang chạy', en: 'The live site' },
        href: 'https://luyen-istqb.vercel.app/',
      },
      privateRepo('namthtran98/Luyen-istqb-new'),
    ],
  },
];
