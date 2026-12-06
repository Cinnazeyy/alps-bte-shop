import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { ConsentProvider } from './consent';
import { CookieBanner } from './CookieBanner';
import { RouteEffects } from './RouteEffects';

export function Layout() {
  return (
    <ConsentProvider>
      <a href="#main" className="skip-link">
        Zum Inhalt springen
      </a>
      <RouteEffects />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </ConsentProvider>
  );
}
