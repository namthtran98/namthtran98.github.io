import styles from './CommandHeading.module.css';

export default function CommandHeading({ command }: { command: string }) {
  return (
    <h2 className={styles.heading}>
      <b>nam@danang:~$</b> {command}
    </h2>
  );
}
