import styles from './Footer.module.css';

const LINKS = {
  Movies: ['Now Showing', 'Coming Soon', 'Top Rated', 'By Genre'],
  Cinemas: ['Find a Cinema', 'Premium Screens', 'IMAX Halls', 'Accessibility'],
  Company: ['About Us', 'Careers', 'Press', 'Contact'],
};

const SOCIALS = ['𝕏', 'in', '▶', '📷'];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <span className={styles.logo}>Cine<span className={styles.logoAccent}>Vault</span></span>
          <p className={styles.desc}>
            Bringing extraordinary cinematic experiences to audiences across the nation.
            Premium theatres, premium stories.
          </p>
        </div>
        {Object.entries(LINKS).map(([heading, items]) => (
          <div key={heading} className={styles.col}>
            <h4 className={styles.colHead}>{heading}</h4>
            <ul>
              {items.map(item => (
                <li key={item}><a href="#" className={styles.colLink}>{item}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <span>© 2026 CineVault. All rights reserved.</span>
        <div className={styles.socials}>
          {SOCIALS.map(s => (
            <a key={s} href="#" className={styles.social}>{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
