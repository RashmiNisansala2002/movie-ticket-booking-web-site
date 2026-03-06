import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { NOW_SHOWING } from '../data';
import { SectionHeader } from './SectionHeader';
import styles from './NowShowing.module.css';

function ShowCard({ movie }) {
  const [active, setActive] = useState(0);
  return (
    <div className={styles.card}>
      <img className={styles.poster} src={movie.poster} alt={movie.title} loading="lazy" />
      <div className={styles.details}>
        <div className={styles.title}>{movie.title}</div>
        <div className={styles.meta}>{movie.meta}</div>
        <div className={styles.showtimes}>
          {movie.showtimes.map((time, i) => (
            <button
              key={time}
              className={`${styles.pill} ${i === active ? styles.pillActive : ''}`}
              onClick={() => setActive(i)}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function NowShowing() {
  const ref = useReveal();
  return (
    <section className={`${styles.section} reveal`} ref={ref}>
      <SectionHeader eyebrow="Select Your Show" title="Book a Seat Today" />
      <div className={styles.grid}>
        {NOW_SHOWING.map(movie => (
          <ShowCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
