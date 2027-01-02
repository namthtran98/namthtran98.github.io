import type { StaticImageData } from 'next/image';
import BackLink from './BackLink';
import PageShell from './PageShell';
import styles from './ProjectPage.module.css';
import type { Project } from '@/data/projects';
import type { Lang } from '@/i18n';
import { projectPath } from '@/lib/paths';

const t = {
  vi: {
    problem: 'Bài toán',
    built: 'Đã làm',
    results: 'Kết quả',
    stack: 'Stack',
    links: 'Link',
  },
  en: {
    problem: 'Problem',
    built: 'What I built',
    results: 'Results',
    stack: 'Stack',
    links: 'Links',
  },
};

// Ảnh ngang của web hiện hết chiều rộng khung; ảnh dọc của app đứng cạnh nhau, bề ngang như điện thoại.
const isWide = (image: StaticImageData) => image.width >= image.height;
const size = (image: StaticImageData) =>
  isWide(image)
    ? { width: 1600, height: Math.round((1600 * image.height) / image.width) }
    : { width: 640, height: Math.round((640 * image.height) / image.width) };

export default function ProjectPage({ project, lang }: { project: Project; lang: Lang }) {
  const text = t[lang];
  const wideShots = project.shots.filter((shot) => isWide(shot.image));
  const tallShots = project.shots.filter((shot) => !isWide(shot.image));

  return (
    <PageShell
      lang={lang}
      alternates={{ vi: projectPath(project.id, 'vi'), en: projectPath(project.id, 'en') }}
      section="projects"
    >
      <article className={styles.article}>
        <BackLink section="projects" lang={lang} />
        <p className={styles.cmd}>
          <b>nam@danang:~$</b> open {project.id}
        </p>
        <h1 className={styles.title}>{project.name[lang]}</h1>
        <p className={`${styles.period} muted`}>{project.period[lang]}</p>
        <p>{project.tagline[lang]}</p>

        <div className={styles.shots}>
          {wideShots.map((shot) => (
            <figure key={shot.alt.vi}>
              <img
                src={shot.image.src}
                alt={shot.alt[lang]}
                width={size(shot.image).width}
                height={size(shot.image).height}
                loading="eager"
              />
              <figcaption>{shot.caption[lang]}</figcaption>
            </figure>
          ))}
        </div>

        <div className={`${styles.shots} ${styles.tall}`}>
          {tallShots.map((shot) => (
            <figure key={shot.alt.vi}>
              <img
                src={shot.image.src}
                alt={shot.alt[lang]}
                width={size(shot.image).width}
                height={size(shot.image).height}
                loading="eager"
              />
              <figcaption>{shot.caption[lang]}</figcaption>
            </figure>
          ))}
        </div>

        <h2 className={styles.sectionTitle}>{text.problem}</h2>
        <p>{project.problem[lang]}</p>

        <h2 className={styles.sectionTitle}>{text.built}</h2>
        <ul className={styles.list}>
          {project.built.map((item) => (
            <li key={item.vi}>{item[lang]}</li>
          ))}
        </ul>

        <h2 className={styles.sectionTitle}>{text.results}</h2>
        <ul className={styles.list}>
          {project.results.map((item) => (
            <li key={item.vi}>{item[lang]}</li>
          ))}
        </ul>

        <h2 className={styles.sectionTitle}>{text.stack}</h2>
        <ul className="stack">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h2 className={styles.sectionTitle}>{text.links}</h2>
        <ul className={styles.links}>
          {project.links.map((link) => (
            <li key={link.label.vi}>
              {link.href ? (
                <a href={link.href} target="_blank" rel="noopener">
                  {link.label[lang]}
                </a>
              ) : (
                <span>{link.label[lang]}</span>
              )}
              {link.note && <small className="muted"> {link.note[lang]}</small>}
            </li>
          ))}
        </ul>
      </article>
    </PageShell>
  );
}
