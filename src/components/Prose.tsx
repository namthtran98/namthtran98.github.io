import styles from './Prose.module.css';

/** Khung cho Markdown đã render: ảnh co theo màn hình, bảng và khối lệnh tự cuộn. */
export default function Prose({ html }: { html: string }) {
  return <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html }} />;
}
