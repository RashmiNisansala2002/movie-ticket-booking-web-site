import { useReveal } from '../hooks/useReveal';
import styles from './Experience.module.css';

const FEATURES = [
  {
    icon: '🎬',
    title: 'Dolby Atmos Sound',
    desc: '360° immersive audio that puts you inside every scene with pinpoint precision.',
  },
  {
    icon: '🖥️',
    title: '4K Laser Projection',
    desc: 'Ultra-sharp visuals with perfect contrast, HDR brightness, and lifelike colour depth.',
  },
  {
    icon: '🛋️',
    title: 'Recliner Seating',
    desc: 'Premium leather recliners with individual armrests and food delivery to your seat.',
  },
];

export default function Experience() {
  const ref = useReveal();
  return (
    <div className={`${styles.wrapper} reveal`} ref={ref}>
      <div className={styles.visual}>
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900&q=80"
          alt="Cinema Hall"
        />
        <div className={styles.overlay} />
        <div className={styles.bigNum}>4K</div>
      </div>

      <div className={styles.content}>
        <span className={styles.eyebrow}>The CineVault Difference</span>
        <h2 className={styles.title}>An Experience<br/>Beyond the Screen</h2>
        <div className={styles.line} />
        <div className={styles.features}>
          {FEATURES.map(f => (
            <div key={f.title} className={styles.feature}>
              <div className={styles.icon}>{f.icon}</div>
              <div>
                <div className={styles.featureTitle}>{f.title}</div>
                <div className={styles.featureDesc}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
