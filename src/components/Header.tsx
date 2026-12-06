import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from './Button';
import { NAV } from '@/data/site';
import styles from './Header.module.scss';

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={styles.header}>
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
          <Button to="/checkout" className={styles.play}>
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

      {open && (
        <nav id="mobile-menu" className={styles.drawer} aria-label="Mobile Navigation">
          <NavLink to="/" end>
            Startseite
          </NavLink>
          {NAV.map((n) => (
            <NavLink key={n.path} to={n.path}>
              {n.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
