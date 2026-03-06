import { STATS } from '../data';
import styles from './StatsBar.module.css';

export default function StatsBar() {
  return (
    <div className={styles.bar}>
      {STATS.map(({ num, label }) => (
        <div key={label} className={styles.stat}>
          <div className={styles.num}>{num}</div>
          <div className={styles.label}>{label}</div>
        </div>
      ))}
    </div>
  );
}
