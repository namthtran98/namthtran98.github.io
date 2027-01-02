import BackLink from './BackLink';
import PageShell from './PageShell';
import Prose from './Prose';
import StatusLabel from './StatusLabel';
import styles from './LabPage.module.css';
import { profile } from '@/data/profile';
import type { Lang } from '@/i18n';
import type { Lab } from '@/lib/content';
import { labPath } from '@/lib/paths';

const t = {
  vi: {
    scenario: 'Tình huống',
    covers: 'Nội dung thực hành',
    evidence: 'Bằng chứng',
    empty:
      'Chưa có bằng chứng. Các bước thực hiện, ảnh chụp màn hình và ghi chú ticket sẽ có ở đây khi lab này hoàn thành.',
  },
  en: {
    scenario: 'Scenario',
    covers: 'What this lab covers',
    evidence: 'Evidence',
    empty: 'No evidence yet. The steps, screenshots and ticket notes will appear here when this lab is finished.',
  },
};

export default function LabPage({ lab, lang }: { lab: Lab; lang: Lang }) {
  const { title, status, scenario, covers } = lab.data;
  const text = t[lang];

  return (
    <PageShell
      lang={lang}
      alternates={{ vi: labPath(lab.id, 'vi'), en: labPath(lab.id, 'en') }}
      section="labs"
    >
      <article>
        <BackLink section="labs" lang={lang} />
        <p className={styles.cmd}>
          <b>nam@danang:~$</b> open {lab.id}
        </p>
        <h1 className={styles.title}>{title[lang]}</h1>
        <p>
          <StatusLabel status={status} lang={lang} />
        </p>

        <h2 className={styles.sectionTitle}>{text.scenario}</h2>
        <p>{scenario[lang]}</p>

        <h2 className={styles.sectionTitle}>{text.covers}</h2>
        <ul>
          {covers.map((item) => (
            <li key={item.vi}>{item[lang]}</li>
          ))}
        </ul>

        <h2 className={styles.sectionTitle}>{text.evidence}</h2>
        {lab.body ? <Prose html={lab.html} /> : <p className={styles.empty}>{text.empty}</p>}
      </article>
    </PageShell>
  );
}
