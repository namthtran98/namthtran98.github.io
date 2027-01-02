import { ui, type Lang, type Status } from '@/i18n';
import styles from './StatusLabel.module.css';

export default function StatusLabel({ status, lang }: { status: Status; lang: Lang }) {
  const tone = status === 'learning' ? styles.learning : status === 'done' || status === 'published' ? styles.done : '';
  return <span className={tone ? `${styles.status} ${tone}` : styles.status}>{ui[lang].status[status]}</span>;
}
