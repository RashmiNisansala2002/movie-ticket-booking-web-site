import styles from './SectionHeader.module.css';

export function SectionHeader({ eyebrow, title, align = 'center' }) {
  return (
    <div className={styles.header} style={{ textAlign: align, alignItems: align === 'left' ? 'flex-start' : 'center' }}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.line} />
    </div>
  );
}
