import { Home, Mail, Package } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { Button } from '@/components/Button';
import { usePageTitle } from '@/hooks/usePageTitle';
import styles from './NotFound.module.scss';

const LINKS = [
  { to: '/', label: 'Zur Startseite', icon: Home, primary: true },
  { to: '/produkt', label: 'Zum Produkt', icon: Package, primary: false },
  { to: '/kontakt', label: 'Zum Kontakt', icon: Mail, primary: false },
];

/** 404 – rendered for every unknown route (no redirect). */
export default function NotFound() {
  usePageTitle('Seite nicht gefunden');
  return (
    <PageHero
      title="Diese Seite wurde"
      highlight="nicht gefunden."
      lead="Vielleicht ist sie in einer anderen Dimension. Oder der Link ist veraltet."
      image="/img/gallery/schweiz/2.webp"
    >
      <nav aria-label="Weiter zu">
        <ul className={styles.links}>
          {LINKS.map(({ to, label, icon: Icon, primary }) => (
            <li key={to}>
              <Button to={to} size="lg" variant={primary ? 'primary' : 'outline-light'} icon={<Icon aria-hidden="true" />}>
                {label}
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </PageHero>
  );
}
