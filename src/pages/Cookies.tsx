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

interface Row {
  name: string;
  type: string;
  category: string;
  provider: string;
  purpose: string;
  duration: string;
}

const ROWS: Row[] = [
  {
    name: CONSENT_KEY,
    type: 'localStorage (dein Browser)',
    category: 'Essenziell',
    provider: 'Alps BTE (Erstanbieter)',
    purpose: 'Speichert deine Auswahl (Analyse, externe Medien) und den Zeitpunkt der Entscheidung.',
    duration: 'Bis du die Einwilligung zurücksetzt oder deine Browserdaten löschst',
  },
  {
    name: 'Bestell- und Kontodaten der Demo',
    type: 'Arbeitsspeicher bzw. sessionStorage',
    category: 'Essenziell',
    provider: 'Alps BTE (Erstanbieter)',
    purpose: 'Hält Eingaben im Checkout und im Demo-Konto während des Besuchs fest. Kein Tracking.',
    duration: 'Bis zum Neuladen bzw. Schließen des Tabs',
  },
  {
    name: '_pk_id.*',
    type: 'Cookie',
    category: 'Analyse',
    provider: 'Matomo, selbst gehostet (Demo)',
    purpose: 'Wiedererkennung für die anonymisierte Reichweitenmessung. Nur mit Einwilligung; in dieser Demo nicht gesetzt.',
    duration: '13 Monate',
  },
  {
    name: '_pk_ses.*',
    type: 'Cookie',
    category: 'Analyse',
    provider: 'Matomo, selbst gehostet (Demo)',
    purpose: 'Zuordnung von Seitenaufrufen zu einem Besuch. Nur mit Einwilligung; in dieser Demo nicht gesetzt.',
    duration: '30 Minuten',
  },
  {
    name: 'yt-remote-*, ytidb::* u. a.',
    type: 'localStorage / IndexedDB (youtube-nocookie.com)',
    category: 'Externe Medien',
    provider: 'Google Ireland Ltd. (YouTube)',
    purpose:
      'Werden von YouTube gesetzt, erst nachdem du ein Video lädst (Klick oder Einwilligung): Wiedergabe-Einstellungen und Player-Funktionen.',
    duration: 'Laut Google; teils dauerhaft bis zur Löschung',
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
        lead="Du entscheidest, welche optionalen Speicherungen du zulässt. Der Shop funktioniert auch ohne sie."
      />

      <div className={`section container--narrow ${styles.wrap}`}>
        <DemoNotice>
          Es werden keine echten Tracker geladen. Deine Auswahl wird nur lokal in deinem Browser gespeichert.
        </DemoNotice>

        <section aria-labelledby="status-h" className={styles.status}>
          <h2 id="status-h">Dein aktueller Status</h2>
          <div role="status" aria-live="polite" aria-atomic="true">
            {consent ? (
              <p>
                Entscheidung vom {fmtDate(consent.date)}: Analyse <strong>{yesNo(consent.analytics)}</strong>, Externe
                Medien <strong>{yesNo(consent.media)}</strong>. Essenzielle Speicherungen sind immer aktiv.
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
              <p id="c-essential-d">
                Immer aktiv. Speichert deine Cookie-Auswahl und hält Checkout-Eingaben während des Besuchs fest. Ohne
                diese Speicherungen funktioniert der Shop nicht. Rechtsgrundlage: § 165 Abs 3 TKG 2021.
              </p>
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
              <p id="c-analytics-d">
                Reichweitenmessung mit selbst gehostetem Matomo. Hilft uns zu verstehen, welche Seiten genutzt werden.
                Nur mit deiner Einwilligung (Art. 6 Abs 1 lit a DSGVO).
              </p>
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
              <p id="c-media-d">
                YouTube-Videos über youtube-nocookie.com. Mit Einwilligung werden Videos sofort geladen, sonst erst nach
                einem Klick. Dabei werden Daten (z. B. IP-Adresse) an Google übermittelt.
              </p>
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
          <h2 id="table-h">Welche Speicherungen wir verwenden</h2>
          <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="cookie-caption">
            <table className="table">
              <caption id="cookie-caption">Cookies und ähnliche Speicherungen auf dieser Website</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Speicherart</th>
                  <th scope="col">Kategorie</th>
                  <th scope="col">Anbieter</th>
                  <th scope="col">Zweck</th>
                  <th scope="col">Dauer</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">
                      {r.name.startsWith('Bestell') ? r.name : <code>{r.name}</code>}
                    </th>
                    <td>{r.type}</td>
                    <td>{r.category}</td>
                    <td>{r.provider}</td>
                    <td>{r.purpose}</td>
                    <td>{r.duration}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <strong>Marketing- oder Werbe-Cookies verwenden wir nicht.</strong> Es gibt keine Cookie-Wall: Du kannst alle
            optionalen Kategorien ablehnen und den Shop trotzdem vollständig nutzen. Deine Einwilligung kannst du hier
            jederzeit widerrufen.
          </p>
          <p>
            Details zu Rechtsgrundlagen, Empfängern und Drittlandübermittlungen findest du in der{' '}
            <Link to="/datenschutz#cookies">Datenschutzerklärung – Cookies</Link> und zu YouTube unter{' '}
            <Link to="/datenschutz#youtube">Datenschutzerklärung – YouTube</Link>.
          </p>
        </section>
      </div>
    </>
  );
}
