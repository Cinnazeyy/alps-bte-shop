import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from './Button';
import { NAV, LINKS } from '@/data/site';
import { SocialIcon } from './SocialIcon';
import styles from './Header.module.scss';

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`${styles.header} ${solid ? styles.solid : ''}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <Logo size={38} />
          <span className="visually-hidden"> – zur Startseite</span>
        </Link>

        <nav className={styles.nav} aria-label="Hauptnavigation">
          {NAV.map((n) => (
            <NavLink key={n.path} to={n.path} className={({ isActive }) => (isActive ? styles.active : undefined)}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/konto" className={styles.iconLink} aria-label="Konto & API (Demo)">
            <User aria-hidden="true" />
          </Link>
          <Button to="/preise" icon={<ShoppingCart aria-hidden="true" />} className={styles.play}>
            Jetzt kaufen
          </Button>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`${styles.drawer} ${open ? styles.open : ''}`} hidden={!open}>
        <nav aria-label="Mobile Navigation">
          <NavLink to="/" end>
            Shop
          </NavLink>
          {NAV.map((n) => (
            <NavLink key={n.path} to={n.path}>
              {n.label}
            </NavLink>
          ))}
          <NavLink to="/konto">Konto & API (Demo)</NavLink>
        </nav>
        <div className={styles.drawerFoot}>
          <Button to="/preise" size="lg" icon={<ShoppingCart aria-hidden="true" />}>
            Jetzt kaufen
          </Button>
          <Button href={LINKS.discord} size="lg" variant="dark" icon={<SocialIcon id="discord" />}>
            Discord <span className="visually-hidden">(öffnet in neuem Tab)</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
