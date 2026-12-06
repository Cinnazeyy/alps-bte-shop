import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { DemoNotice } from '@/components/DemoNotice';
import { Button } from '@/components/Button';
import { useConsent, CONSENT_KEY } from '@/components/consent';
import { usePageTitle } from '@/hooks/usePageTitle';
import styles from './Cookies.module.scss';

const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleString('de-AT', { dateStyle: 'long', timeStyle: 'short' });
};

const yesNo = (b: boolean) => (b ? 'erlaubt' : 'abgelehnt');

const ROWS: { name: string; category: string; purpose: string; duration: string }[] = [
  {
    name: CONSENT_KEY,
    category: 'Essenziell (localStorage)',
    purpose: 'Speichert deine Auswahl und den Zeitpunkt.',
    duration: 'bis zum Zurücksetzen oder Löschen der Browserdaten',
  },
  {
    name: '_pk_id.*, _pk_ses.*',
    category: 'Analyse (Matomo, geplant)',
    purpose: 'Reichweitenmessung, nur mit Einwilligung; derzeit nicht gesetzt.',
    duration: '13 Monate bzw. 30 Minuten',
  },
  {
    name: 'yt-remote-*, ytidb::*',
    category: 'Externe Medien (YouTube)',
    purpose: 'Von Google erst gesetzt, wenn du ein Video lädst.',
    duration: 'laut Google',
  },
];

export default function Cookies() {
  usePageTitle('Cookie-Einstellungen');
  const { consent, save, acceptAll, rejectAll, reset } = useConsent();
  const [analytics, setAnalytics] = useState(consent?.analytics ?? false);
  const [media, setMedia] = useState(consent?.media ?? false);
  const [msg, setMsg] = useState('');

  // Keep the toggles in sync when consent changes elsewhere (banner, other tab).
  useEffect(() => {
    setAnalytics(consent?.analytics ?? false);
    setMedia(consent?.media ?? false);
  }, [consent]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    save({ analytics, media });
    setMsg('Deine Auswahl wurde gespeichert.');
  };

  return (
    <>
      <PageHero
        title="Cookie-Einstellungen"
        lead="Du entscheidest, welche optionalen Speicherungen du zulässt. Der Shop funktioniert auch ohne."
      />

      <div className={`section container--narrow ${styles.wrap}`}>
        <DemoNotice>Es werden keine echten Tracker geladen; die Auswahl bleibt in deinem Browser.</DemoNotice>

        <section aria-labelledby="status-h" className={styles.status}>
          <h2 id="status-h">Dein aktueller Status</h2>
          <div role="status" aria-live="polite" aria-atomic="true">
            {consent ? (
              <p>
                Entscheidung vom {fmtDate(consent.date)}: Analyse <strong>{yesNo(consent.analytics)}</strong>, Externe
                Medien <strong>{yesNo(consent.media)}</strong>.
              </p>
            ) : (
              <p>Du hast noch keine Entscheidung getroffen. Optionale Kategorien sind deaktiviert.</p>
            )}
            {msg && <p className={styles.msg}>{msg}</p>}
          </div>
        </section>

        <form onSubmit={onSubmit} className={styles.form} aria-labelledby="form-h" noValidate>
          <h2 id="form-h">Kategorien</h2>
          <fieldset className={styles.cats}>
            <legend className="visually-hidden">Cookie-Kategorien auswählen</legend>

            <div className={styles.cat}>
              <div className={styles.catHead}>
                <label htmlFor="c-essential">Essenziell</label>
                <input
                  id="c-essential"
                  type="checkbox"
                  role="switch"
                  checked
                  disabled
                  readOnly
                  aria-describedby="c-essential-d"
                />
              </div>
              <p id="c-essential-d">Immer aktiv. Speichert deine Cookie-Auswahl (§ 165 Abs 3 TKG 2021).</p>
            </div>

            <div className={styles.cat}>
              <div className={styles.catHead}>
                <label htmlFor="c-analytics">Analyse</label>
                <input
                  id="c-analytics"
                  type="checkbox"
                  role="switch"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  aria-describedby="c-analytics-d"
                />
              </div>
              <p id="c-analytics-d">Geplante Reichweitenmessung mit selbst gehostetem Matomo (Art. 6 Abs 1 lit a DSGVO).</p>
            </div>

            <div className={styles.cat}>
              <div className={styles.catHead}>
                <label htmlFor="c-media">Externe Medien</label>
                <input
                  id="c-media"
                  type="checkbox"
                  role="switch"
                  checked={media}
                  onChange={(e) => setMedia(e.target.checked)}
                  aria-describedby="c-media-d"
                />
              </div>
              <p id="c-media-d">YouTube-Videos sofort laden statt erst nach Klick; dabei gehen Daten (z. B. IP) an Google.</p>
            </div>
          </fieldset>

          <div className={styles.actions}>
            <Button type="submit" variant="primary">
              Speichern
            </Button>
            <Button
              variant="dark"
              onClick={() => {
                rejectAll();
                setMsg('Alle optionalen Kategorien wurden abgelehnt.');
              }}
            >
              Alle ablehnen
            </Button>
            <Button
              variant="dark"
              onClick={() => {
                acceptAll();
                setMsg('Alle Kategorien wurden akzeptiert.');
              }}
            >
              Alle akzeptieren
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                reset();
                setMsg('Deine Einwilligung wurde zurückgesetzt. Das Cookie-Banner wird wieder angezeigt.');
              }}
            >
              Einwilligung zurücksetzen
            </Button>
          </div>
        </form>

        <section aria-labelledby="table-h" className={styles.tableSection}>
          <h2 id="table-h">Gespeicherte Informationen</h2>
          <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="cookie-caption">
            <table className="table">
              <caption id="cookie-caption">Cookies und ähnliche Speicherungen</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Kategorie</th>
                  <th scope="col">Zweck</th>
                  <th scope="col">Dauer</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">
                      <code>{r.name}</code>
                    </th>
                    <td>{r.category}</td>
                    <td>{r.purpose}</td>
                    <td>{r.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Keine Werbe-Cookies, keine Cookie-Wall. Details:{' '}
            <Link to="/datenschutz#cookies">Datenschutz – Cookies</Link> und{' '}
            <Link to="/datenschutz#youtube">Datenschutz – YouTube</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
