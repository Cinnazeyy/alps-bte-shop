import { Link } from 'react-router-dom';
import { LINKS, DISCLAIMERS, VEREIN } from '@/data/site';
import { Logo } from './Logo';
import { useConsent } from './consent';
import styles from './Footer.module.scss';

export function Footer() {
  const { openSettings } = useConsent();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo size={46} />
          <p>
            Alps BTE Terrain ist ein Angebot des Vereins Alps BTE, ZVR {VEREIN.zvr}, Sitz {VEREIN.seat}.
          </p>
        </div>

        <nav className={styles.col} aria-labelledby="f-shop">
          <h2 id="f-shop">Shop</h2>
          <Link to="/produkt">Produkt & Preis</Link>
          <Link to="/checkout">Checkout</Link>
          <Link to="/api">API-Dokumentation</Link>
          <Link to="/faq">FAQ</Link>
        </nav>
        <nav className={styles.col} aria-labelledby="f-legal">
          <h2 id="f-legal">Rechtliches</h2>
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
          <Link to="/lizenz">Lizenz & AGB</Link>
          <Link to="/widerruf">Widerruf</Link>
          <Link to="/barrierefreiheit">Barrierefreiheit</Link>
          <Link to="/cookies">Cookie-Einstellungen</Link>
          <button type="button" className={styles.linkBtn} onClick={openSettings}>
            Cookie-Banner öffnen
          </button>
        </nav>
        <nav className={styles.col} aria-labelledby="f-project">
          <h2 id="f-project">Verein</h2>
          <Link to="/ueber-uns">Über uns & Marken</Link>
          <Link to="/quellen">Quellen & Lizenzen</Link>
          <Link to="/kontakt">Kontakt</Link>
          <a href={LINKS.discord} target="_blank" rel="noopener noreferrer">
            Discord<span className="visually-hidden"> (öffnet in neuem Tab)</span>
          </a>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <div className={styles.legal}>
          <p>© {new Date().getFullYear()} Alps BTE · Demo-Shop: {DISCLAIMERS.demo}</p>
          <p>{DISCLAIMERS.geodata}</p>
          <p>
            {DISCLAIMERS.minecraft} {DISCLAIMERS.bte}
          </p>
        </div>
      </div>
    </footer>
  );
}
