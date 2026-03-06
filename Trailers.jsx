import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { TRAILERS } from '../data';
import { SectionHeader } from './SectionHeader';
import styles from './Trailers.module.css';

const PlayBig = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
    <path d="M5 3l14 9-14 9V3z"/>
  </svg>
);

export default function Trailers() {
  const [active, setActive] = useState(0);
  const ref = useReveal();
  const featured = TRAILERS[active];

  return (
    <section className={`${styles.section} reveal`} ref={ref}>
      <div className={styles.layout}>
        <div className={styles.sidebar}>
          <SectionHeader eyebrow="Watch First" title={<>Latest<br/>Trailers</>} align="left" />
          <p className={styles.count}>{TRAILERS.length} Trailers Available</p>
          <div className={styles.list}>
            {TRAILERS.map((t, i) => (
              <div
                key={t.id}
                className={`${styles.item} ${i === active ? styles.itemActive : ''}`}
                onClick={() => setActive(i)}
              >
                <img className={styles.thumb} src={t.thumb} alt={t.title} loading="lazy" />
                <div>
                  <div className={styles.itemTitle}>{t.title}</div>
                  <div className={styles.itemDur}>{t.duration}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.main}>
          <div className={styles.featured}>
            <img
              key={featured.featured}
              className={styles.featuredImg}
              src={featured.featured}
              alt={featured.title}
            />
            <button className={styles.playBig} aria-label="Play trailer">
              <PlayBig />
            </button>
          </div>
          <div className={styles.caption}>
            <div>
              <div className={styles.captionTitle}>{featured.title}</div>
              <div className={styles.captionMeta}>{featured.meta}</div>
            </div>
            <button className={styles.bookBtn}>Book Now</button>
          </div>
        </div>
      </div>
    </section>
  );
}
