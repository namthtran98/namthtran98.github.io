import portrait from '@/assets/nam-tran.png';
import CommandHeading from './CommandHeading';
import PageShell from './PageShell';
import StatusLabel from './StatusLabel';
import styles from './HomePage.module.css';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { roadmap } from '@/data/roadmap';
import type { Lang } from '@/i18n';
import { getLabs, getPosts } from '@/lib/content';
import { homePath, labPath, postPath, projectPath } from '@/lib/paths';

const t = {
  vi: {
    certificates: 'Chứng chỉ',
    blog: 'Ghi chép về chuyển đổi AI trong công ty, từ góc nhìn của người kiểm thử và hỗ trợ IT.',
    roadmap: 'Khóa Quản trị vận hành hệ thống, 80 buổi. Trạng thái được cập nhật sau mỗi học phần.',
  },
  en: {
    certificates: 'Certificates',
    blog: 'Notes on AI adoption at work, from a tester moving into IT support. Posts are written in Vietnamese.',
    roadmap: 'System Administration course, 80 sessions. Status is updated after each module.',
  },
};

const formatDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });

const { email, linkedin, github } = profile.contact;
const handle = (url: string) => url.split('/').filter(Boolean).at(-1);

export default function HomePage({ lang }: { lang: Lang }) {
  const labs = getLabs();
  const posts = getPosts();
  const text = t[lang];

  return (
    <PageShell lang={lang} alternates={{ vi: homePath('vi'), en: homePath('en') }}>
      <section id="about" className={styles.section}>
        <div>
          <p className={styles.whoami}>
            <b>nam@danang:~$</b> whoami
          </p>
          <h1>{profile.name[lang]}</h1>
          <p>{profile.intro[lang]}</p>
          <p className="muted">{profile.location[lang]}</p>
        </div>
        <img
          className={styles.portrait}
          src={portrait.src}
          alt={profile.portraitAlt[lang]}
          width={200}
          height={200}
          loading="eager"
        />
      </section>

      <section id="experience" className={styles.section}>
        <CommandHeading command="experience" />
        <div className={styles.rows}>
          {profile.jobs.map((job) => (
            <div className={styles.job} key={job.company}>
              <span className="muted">{job.period[lang]}</span>
              <div>
                <strong>{job.company}</strong>
                <br />
                <span className="muted">{job.role}</span>
                <ul>
                  {job.highlights.map((highlight) => (
                    <li key={highlight.vi}>{highlight[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <div className={styles.job}>
            <span className="muted">{profile.education.period}</span>
            <div>
              <strong>{profile.education.school[lang]}</strong>
              <br />
              <span className="muted">{profile.education.degree[lang]}</span>
            </div>
          </div>
          <div className={styles.job}>
            <span className="muted">{text.certificates}</span>
            <div>{profile.certificates.join(', ')}</div>
          </div>
        </div>
      </section>

      <section id="projects" className={styles.section}>
        <CommandHeading command="projects --list" />
        <div className={styles.rows}>
          {projects.map((project) => (
            <div className={styles.row} key={project.id}>
              <span className="muted">{project.id}</span>
              <span className={styles.what}>
                <a className={styles.name} href={projectPath(project.id, lang)}>
                  <strong>{project.name[lang]}</strong>
                </a>
                <small>{project.tagline[lang]}</small>
                <small className={styles.stack}>{project.stack.join(' · ')}</small>
              </span>
              <span className={styles.links}>
                {project.links.map((link) =>
                  link.href ? (
                    <a key={link.label.vi} href={link.href} target="_blank" rel="noopener">
                      {link.short[lang]}
                    </a>
                  ) : (
                    <span className="muted" key={link.label.vi}>
                      {link.short[lang]}
                    </span>
                  ),
                )}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="labs" className={styles.section}>
        <CommandHeading command="labs --list" />
        <div className={styles.rows}>
          {labs.map((lab) => (
            <a className={styles.row} href={labPath(lab.id, lang)} key={lab.id}>
              <span className="muted">{lab.id}</span>
              <span className={styles.what}>
                <strong>{lab.data.title[lang]}</strong>
                <small>{lab.data.summary[lang]}</small>
              </span>
              <StatusLabel status={lab.data.status} lang={lang} />
            </a>
          ))}
        </div>
      </section>

      <section id="blog" className={styles.section}>
        <CommandHeading command="blog --todo" />
        <p className="muted">{text.blog}</p>
        <div className={styles.rows}>
          {posts.map((post) =>
            post.data.status === 'published' ? (
              <div className={styles.post} key={post.id}>
                <span className="muted" aria-hidden="true">
                  [x]
                </span>
                <a href={postPath(post.id)} hrefLang="vi">
                  {post.data.title[lang]}
                </a>
                <time className="muted" dateTime={post.data.publishedAt!.toISOString().slice(0, 10)}>
                  {formatDate(post.data.publishedAt!, lang)}
                </time>
              </div>
            ) : (
              <div className={styles.post} key={post.id}>
                <span className="muted" aria-hidden="true">
                  [ ]
                </span>
                <span>{post.data.title[lang]}</span>
                <StatusLabel status="todo" lang={lang} />
              </div>
            ),
          )}
        </div>
      </section>

      <section id="roadmap" className={styles.section}>
        <CommandHeading command="roadmap" />
        <p className="muted">{text.roadmap}</p>
        <div className={styles.rows}>
          {roadmap.map((module) => (
            <div className={styles.row} key={module.sessions}>
              <span className="muted">{module.sessions}</span>
              <span className={styles.what}>
                <strong>{module.title[lang]}</strong>
                <small>{module.summary[lang]}</small>
              </span>
              <StatusLabel status={module.status} lang={lang} />
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className={styles.section}>
        <CommandHeading command="contact" />
        <dl>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
          <dt>LinkedIn</dt>
          <dd>
            <a href={linkedin} target="_blank" rel="noopener">
              {handle(linkedin)}
            </a>
          </dd>
          <dt>GitHub</dt>
          <dd>
            <a href={github} target="_blank" rel="noopener">
              {handle(github)}
            </a>
          </dd>
        </dl>
      </section>
    </PageShell>
  );
}
