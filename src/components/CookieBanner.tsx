import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { useConsent } from './consent';
import styles from './CookieBanner.module.scss';

/**
 * Non-blocking consent banner (§ 165 TKG 2021 / DSGVO): no cookie wall,
 * "Alle ablehnen" has the same weight as "Alle akzeptieren", nothing pre-ticked.
 */
export function CookieBanner() {
  const { consent, bannerOpen, acceptAll, rejectAll, save, closeBanner } = useConsent();
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(consent?.analytics ?? false);
  const titleId = useId();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (bannerOpen) {
      setAnalytics(consent?.analytics ?? false);
      // Move focus only when reopened by the user, not on first page load.
      if (consent) ref.current?.focus();
    }
  }, [bannerOpen, consent]);

  if (!bannerOpen) return null;

  return (
    <section ref={ref} tabIndex={-1} className={styles.banner} aria-labelledby={titleId} role="region">
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 id={titleId}>Cookies & Datenschutz</h2>
          <p>
            Wir verwenden nur technisch notwendige Speicherungen (z. B. deine Cookie-Auswahl). Eine Reichweitenanalyse laden wir nur mit deiner
            Einwilligung. Du kannst sie jederzeit in den{' '}
            <Link to="/cookies">Cookie-Einstellungen</Link> widerrufen. Mehr in der{' '}
            <Link to="/datenschutz#cookies">Datenschutzerklärung</Link>.
          </p>
          <p className={styles.demo}>Demo: Es werden keine echten Tracker geladen.</p>
        </div>

        {details && (
          <fieldset className={styles.cats}>
            <legend>Kategorien</legend>
            <label>
              <input type="checkbox" checked disabled /> <span><strong>Essenziell</strong> – immer aktiv (Consent-Speicherung)</span>
            </label>
            <label>
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />{' '}
              <span><strong>Analyse</strong> – anonyme Reichweitenmessung (Matomo, Demo)</span>
            </label>
          </fieldset>
        )}

        <div className={styles.actions}>
          <Button variant="dark" onClick={rejectAll}>
            Alle ablehnen
          </Button>
          <Button variant="dark" onClick={acceptAll}>
            Alle akzeptieren
          </Button>
          {details ? (
            <Button variant="outline" onClick={() => save({ analytics })}>
              Auswahl speichern
            </Button>
          ) : (
            <Button variant="outline" onClick={() => setDetails(true)} aria-expanded={false}>
              Einstellungen
            </Button>
          )}
          {consent && (
            <Button variant="ghost" onClick={closeBanner}>
              Schließen
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
