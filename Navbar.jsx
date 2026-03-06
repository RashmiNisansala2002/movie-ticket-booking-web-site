import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const NAV_LINKS = ['Now Playing', 'Coming Soon', 'Cinemas', 'Trailers', 'Offers'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <span className={styles.logo}>
        Cine<span className={styles.logoAccent}>Vault</span>
      </span>

      <ul className={styles.links}>
        {NAV_LINKS.map(link => (
          <li key={link}>
            <a href="#" className={styles.link}>{link}</a>
          </li>
        ))}
      </ul>

      <div className={styles.actions}>
        <button className={styles.btnBook}>Book Tickets</button>
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map(link => (
            <a key={link} href="#" className={styles.mobileLink}
               onClick={() => setMenuOpen(false)}>{link}</a>
          ))}
          <button className={styles.btnBook} style={{ marginTop: 16 }}>
            Book Tickets
          </button>
        </div>
      )}
    </nav>
  );
}
