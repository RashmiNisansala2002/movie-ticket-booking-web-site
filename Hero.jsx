import { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data';
import styles from './Hero.module.css';

const StarIcon = ({ dim }) => (
  <svg style={{ opacity: dim ? 0.4 : 1 }} className={styles.star} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M5 3l14 9-14 9V3z"/>
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
);

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(c => (c + 1) % HERO_SLIDES.length);
        setTransitioning(false);
      }, 400);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i) => {
    if (i === current) return;
    setTransitioning(true);
    setTimeout(() => { setCurrent(i); setTransitioning(false); }, 400);
  };

  const slide = HERO_SLIDES[current];
  const fullStars = Math.floor(slide.rating);

  return (
    <section className={styles.hero}>
      <div
        className={`${styles.heroBg} ${transitioning ? styles.fadeOut : ''}`}
        style={{ backgroundImage: `url('${slide.bg}')` }}
      />
      <div className={styles.heroOverlay} />
      <div className={styles.heroGrain} />

      <div className={`${styles.heroContent} ${transitioning ? styles.contentFade : ''}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Now Showing in Cinemas
        </div>

        <h1 className={styles.title}>{slide.title}</h1>

        <p className={styles.desc}>{slide.desc}</p>

        <div className={styles.meta}>
          <div className={styles.stars}>
            {[1,2,3,4,5].map(i => (
              <StarIcon key={i} dim={i > fullStars} />
            ))}
          </div>
          <span className={styles.rating}>{slide.rating}/5</span>
          <span className={styles.genres}>
            {slide.genres.map((g, i) => (
              <span key={g}>
                {i > 0 && <span className={styles.dot}>•</span>}
                {g}
              </span>
            ))}
          </span>
        </div>

        <div className={styles.btns}>
          <button className={styles.btnPrimary}>
            <PlayIcon /> Book Movies
          </button>
          <button className={styles.btnSecondary}>
            <InfoIcon /> More Info
          </button>
        </div>
      </div>

      <div className={styles.pagination}>
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot2} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
