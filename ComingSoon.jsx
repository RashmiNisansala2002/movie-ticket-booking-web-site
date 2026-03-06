import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { UPCOMING } from '../data';
import { SectionHeader } from './SectionHeader';
import styles from './ComingSoon.module.css';

const BellIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

function UpcomingCard({ movie }) {
  const [notified, setNotified] = useState(false);
  return (
    <div className={styles.card}>
      <img className={styles.img} src={movie.img} alt={movie.title} loading="lazy" />
      <div className={styles.dateBadge}>{movie.date}</div>
      <div className={styles.body}>
        <div className={styles.title}>{movie.title}</div>
        <div className={styles.genres}>{movie.genres}</div>
        <button
          className={`${styles.notify} ${notified ? styles.notified : ''}`}
          onClick={() => setNotified(!notified)}
        >
          <BellIcon />
          {notified ? 'Notified ✓' : 'Notify Me'}
        </button>
      </div>
    </div>
  );
}

export default function ComingSoon() {
  const ref = useReveal();
  return (
    <section className={`${styles.section} reveal`} ref={ref}>
      <SectionHeader eyebrow="Mark Your Calendar" title="Coming Soon" />
      <div className={styles.scroll}>
        {UPCOMING.map(movie => (
          <UpcomingCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
