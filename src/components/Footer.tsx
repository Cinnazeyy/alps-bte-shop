import { Link } from 'react-router-dom';
import { SOCIALS, LINKS, DISCLAIMERS, VEREIN } from '@/data/site';
import { Logo } from './Logo';
import { HexPattern } from './HexPattern';
import { SocialIcon } from './SocialIcon';
import { useConsent } from './consent';
import styles from './Footer.module.scss';

const NEW_TAB = <span className="visually-hidden"> (öffnet in neuem Tab)</span>;

export function Footer() {
  const year = new Date().getFullYear();
  const { openSettings } = useConsent();

  return (
    <footer className={styles.footer}>
      <HexPattern className={styles.hex} cols={6} rows={4} r={46} fade="left" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo size={46} />
          <p>
            Alps BTE Terrain – die echten Alpen aus offenen Geodaten, auf deinem eigenen Minecraft-Server. Ein Angebot
            des gemeinnützigen Vereins Alps BTE, ZVR {VEREIN.zvr}.
          </p>
          <ul className={styles.socials} aria-label="Alps BTE in sozialen Netzwerken">
            {SOCIALS.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (öffnet in neuem Tab)`}>
                  <SocialIcon id={s.id} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className={styles.col} aria-labelledby="f-shop">
          <h2 id="f-shop">Shop</h2>
          <Link to="/produkt">Terrain World</Link>
          <Link to="/api">Terrain API</Link>
          <Link to="/preise">Preise</Link>
          <Link to="/checkout?plan=demo">Demo</Link>
          <Link to="/konto">Konto & API</Link>
          <Link to="/faq">FAQ</Link>
        </nav>
        <nav className={styles.col} aria-labelledby="f-legal">
          <h2 id="f-legal">Rechtliches</h2>
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
          <Link to="/lizenz">Lizenz & AGB</Link>
          <Link to="/lizenz#widerruf">Widerruf</Link>
          <Link to="/barrierefreiheit">Barrierefreiheit</Link>
          <Link to="/cookies">Cookie-Einstellungen</Link>
          <button type="button" className={styles.linkBtn} onClick={openSettings}>
            Cookie-Banner öffnen
          </button>
        </nav>
        <nav className={styles.col} aria-labelledby="f-project">
          <h2 id="f-project">Projekt</h2>
          <Link to="/ueber-uns">Über uns & Marken</Link>
          <Link to="/quellen">Datenquellen & Medien</Link>
          <Link to="/kontakt">Kontakt & Presse</Link>
          <a href={LINKS.discord} target="_blank" rel="noopener noreferrer">
            Discord{NEW_TAB}
          </a>
          <a href={LINKS.bte} target="_blank" rel="noopener noreferrer">
            BuildTheEarth{NEW_TAB}
          </a>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <div className={styles.legal}>
          <p>
            © {year} Alps BTE · Verein „{VEREIN.name}“, ZVR {VEREIN.zvr}, Sitz {VEREIN.seat}
          </p>
          <p>{DISCLAIMERS.geodata}</p>
          <p>{DISCLAIMERS.minecraft}</p>
          <p>{DISCLAIMERS.bte}</p>
          <p>{DISCLAIMERS.demo}</p>
        </div>
      </div>
    </footer>
  );
}
