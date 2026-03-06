import { useReveal } from '../hooks/useReveal';
import { FEATURED_MOVIES } from '../data';
import { SectionHeader } from './SectionHeader';
import styles from './FeaturedMovies.module.css';

const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
    <path d="M5 3l14 9-14 9V3z"/>
  </svg>
);

function MovieCard({ movie }) {
  return (
    <div className={styles.card}>
      <img className={styles.poster} src={movie.poster} alt={movie.title} loading="lazy" />
      <div className={styles.overlay}>
        <div className={styles.playBtn}><PlayIcon /></div>
        <span className={styles.genreTag}>{movie.genre}</span>
        <div className={styles.name}>{movie.title}</div>
        <div className={styles.info}>
          <span className={styles.genre}>{movie.genre}</span>
          <span className={styles.rating}>★ {movie.rating}</span>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedMovies() {
  const ref = useReveal();
  return (
    <section className={`${styles.section} reveal`} ref={ref}>
      <SectionHeader eyebrow="Now in Theatres" title="Featured Movies" />
      <div className={styles.grid}>
        {FEATURED_MOVIES.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
