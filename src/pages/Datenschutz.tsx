import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';
import { DemoNotice } from '@/components/DemoNotice';
import { ExternalLink } from '@/components/ExternalLink';
import { Button } from '@/components/Button';
import { useConsent } from '@/components/consent';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAILS, VEREIN } from '@/data/site';
import styles from './Datenschutz.module.scss';

const TOC: TocItem[] = [
  { id: 'verantwortlicher', label: 'Verantwortlicher' },
  { id: 'hosting', label: 'Hosting und Server-Logs' },
  { id: 'kontakt', label: 'Kontakt' },
  { id: 'bestellung', label: 'Bestellung und Zahlung' },
  { id: 'api', label: 'API' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'cookies', label: 'Cookies und Analyse' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'discord', label: 'Discord-Link' },
  { id: 'bstats', label: 'bStats und PluginUpdater' },
  { id: 'empfaenger', label: 'Empfänger und Drittländer' },
  { id: 'rechte', label: 'Deine Rechte' },
  { id: 'sonstiges', label: 'Sicherheit, Minderjährige, Änderungen' },
];

/** Compact Zweck / Daten / Rechtsgrundlage / Speicherdauer list for one processing activity. */
function Facts({ zweck, daten, grundlage, dauer }: Record<'zweck' | 'daten' | 'grundlage' | 'dauer', ReactNode>) {
  return (
    <ul className={styles.facts}>
      <li>
        <strong>Zweck:</strong> {zweck}
      </li>
      <li>
        <strong>Daten:</strong> {daten}
      </li>
      <li>
        <strong>Rechtsgrundlage:</strong> {grundlage}
      </li>
      <li>
        <strong>Speicherdauer:</strong> {dauer}
      </li>
    </ul>
  );
}

function Sec({ id, n, title, mock, children }: { id: string; n: number; title: string; mock?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        {n}. {title}
        {mock && <span className={styles.tag}>(im Demo-Shop simuliert – keine Datenerhebung)</span>}
      </h2>
      {children}
    </section>
  );
}

const MAIL = <a href={`mailto:${EMAILS.privacy}?subject=Datenschutz`}>{EMAILS.privacy}</a>;

function ConsentStatus() {
  const { consent } = useConsent();
  if (!consent) return <p className={styles.status}>Noch keine Auswahl gespeichert – optionale Dienste sind aus.</p>;
  return (
    <p className={styles.status}>
      Deine Auswahl: Analyse <strong>{consent.analytics ? 'erlaubt' : 'abgelehnt'}</strong>, externe Medien{' '}
      <strong>{consent.media ? 'erlaubt' : 'abgelehnt'}</strong>.
    </p>
  );
}

export default function Datenschutz() {
  usePageTitle('Datenschutzerklärung');
  const { openSettings } = useConsent();
  const a = VEREIN.address;

  return (
    <>
      <PageHero title="Datenschutzerklärung" lead="Welche Daten wir wofür verarbeiten und welche Rechte du hast." />
      <LegalLayout toc={TOC} version="1.0 (Demo)">
        <DemoNotice>
          Die Erklärung beschreibt den geplanten Echtbetrieb. Im Demo-Shop werden Formulare, Bestellung, Zahlung,
          API-Keys und Newsletter nur simuliert; es werden keine Daten an uns übermittelt.
        </DemoNotice>

        <Sec id="verantwortlicher" n={1} title="Verantwortlicher">
          <address className={styles.contact}>
            Verein {VEREIN.name} („{VEREIN.short}“), ZVR {VEREIN.zvr}
            <br />
            {a.co}, {a.street}, {a.zip} {a.city}, {a.country}
            <br />
            E-Mail: {MAIL}
          </address>
          <p>
            Ein Datenschutzbeauftragter ist nicht bestellt (Art. 37 DSGVO trifft nicht zu). Wir erheben nur nötige Daten,
            setzen kein Tracking ohne Einwilligung ein und hosten Schriften und Icons selbst.
          </p>
        </Sec>

        <Sec id="hosting" n={2} title="Hosting und Server-Logs">
          <p>
            Die Website wird über <strong>Cloudflare Pages</strong> (Cloudflare, Inc., USA) als Auftragsverarbeiter
            ausgeliefert.
          </p>
          <Facts
            zweck="Auslieferung der Website, Abwehr von Angriffen, Fehleranalyse."
            daten="IP-Adresse, Zeitpunkt, aufgerufene URL, User-Agent, ggf. Referrer."
            grundlage="Art. 6 Abs 1 lit f DSGVO (sicherer Betrieb)."
            dauer="höchstens 30 Tage; wir werten keine Logs personenbezogen aus."
          />
        </Sec>

        <Sec id="kontakt" n={3} title="Kontakt per E-Mail und Formular">
          <p>
            Das <Link to="/kontakt">Kontaktformular</Link> ist simuliert und überträgt nichts. Für E-Mails und das
            Formular im Echtbetrieb gilt:
          </p>
          <Facts
            zweck="Bearbeitung deiner Anfrage und Support."
            daten="Name, E-Mail, Betreff, Nachricht, ggf. Bestellnummer."
            grundlage="Art. 6 Abs 1 lit b DSGVO bei Vertragsbezug, sonst lit f (Beantwortung von Anfragen)."
            dauer="6 Monate nach Abschluss, bei Vertragssupport bis 12 Monate."
          />
        </Sec>

        <Sec id="bestellung" n={4} title="Bestellung und Zahlung" mock>
          <p>
            Im Demo-Checkout werden keine Eingaben übermittelt und keine Zahlungen ausgeführt. Geplant sind Kreditkarte
            (Stripe), PayPal und SEPA; Kartendaten gibst du nur beim Zahlungsdienstleister ein. Ein Kundenkonto ist
            derzeit nicht vorgesehen; der API-Key wird in der Bestellbestätigung angezeigt und per E-Mail gesendet.
          </p>
          <Facts
            zweck="Vertragsabwicklung, Rechnung, Zahlung, Gewährleistung."
            daten="Name, Rechnungsadresse, E-Mail, ggf. UID, Produkt, Preis, Zahlungsart, Transaktions-ID, Zustimmungserklärungen."
            grundlage="Art. 6 Abs 1 lit b DSGVO (Vertrag) und lit c (steuerliche Aufbewahrung)."
            dauer="7 Jahre nach § 132 BAO."
          />
        </Sec>

        <Sec id="api" n={5} title="API" mock>
          <p>Die Terrain API verarbeitet Koordinaten, aber keine Spieleridentitäten.</p>
          <Facts
            zweck="Bereitstellung der API, Quoten, Missbrauchsschutz, Abrechnung."
            daten="API-Key-ID (Key nur gehasht), IP des Servers, Zeitstempel, Endpunkt, Volumen."
            grundlage="Art. 6 Abs 1 lit b DSGVO; lit f (Missbrauchsschutz)."
            dauer="Request-Logs 30 Tage, aggregierte Verbrauchsdaten 12 Monate."
          />
        </Sec>

        <Sec id="newsletter" n={6} title="Newsletter" mock>
          <p>
            Nur nach Anmeldung und Bestätigung per E-Mail-Link (Double-Opt-in); Abmeldung jederzeit über den Link in jeder
            Ausgabe.
          </p>
          <Facts
            zweck="Informationen zu Updates und neuen Regionen."
            daten="E-Mail-Adresse, Zeitpunkt von Anmeldung und Bestätigung."
            grundlage="Art. 6 Abs 1 lit a DSGVO (Einwilligung), § 174 TKG 2021."
            dauer="bis zur Abmeldung."
          />
        </Sec>

        <Sec id="cookies" n={7} title="Cookies, lokale Speicherung und Analyse">
          <p>
            Die Website setzt <strong>keine eigenen Cookies</strong>. Im <code>localStorage</code> speichern wir nur deine
            Datenschutz-Auswahl (<code>alpsbte_consent_v1</code>) – technisch notwendig nach § 165 Abs 3 TKG 2021, bis du
            sie änderst oder löschst.
          </p>
          <p>
            <strong>Analyse:</strong> Derzeit ist kein Analyse-Tool eingebunden. Geplant ist ein selbst gehostetes{' '}
            <strong>Matomo</strong> (gekürzte IP, keine Weitergabe, max. 13 Monate), das nur mit deiner Einwilligung lädt
            (Art. 6 Abs 1 lit a DSGVO, § 165 Abs 3 TKG). Ablehnen ist so einfach wie Zustimmen; Widerruf jederzeit (Art. 7
            Abs 3 DSGVO). Übersicht: <Link to="/cookies">Cookie-Einstellungen</Link>.
          </p>
          <Button variant="outline" onClick={openSettings} icon={<Settings aria-hidden="true" size={18} />}>
            Cookie-Einstellungen öffnen
          </Button>
          <ConsentStatus />
        </Sec>

        <Sec id="youtube" n={8} title="YouTube-Videos">
          <p>
            Das Produktvideo wird über <code>youtube-nocookie.com</code> erst nach Klick auf „Video laden“ oder nach
            Erlaubnis „Externe Medien“ geladen (Zwei-Klick-Lösung); vorher besteht keine Verbindung zu YouTube.
          </p>
          <Facts
            zweck="Wiedergabe des Videos."
            daten="IP-Adresse, Geräte- und Browserdaten, Nutzungsdaten des Players."
            grundlage="Art. 6 Abs 1 lit a DSGVO, § 165 Abs 3 TKG 2021 (Einwilligung)."
            dauer={
              <>
                nach Google (Google Ireland Ltd. als eigener Verantwortlicher,{' '}
                <ExternalLink href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung</ExternalLink>).
              </>
            }
          />
        </Sec>

        <Sec id="discord" n={9} title="Discord-Link">
          <p>
            Discord verlinken wir nur als einfachen Link, ohne Widget oder Pixel. Erst beim Klick gelten die Bestimmungen
            von Discord Inc. (USA).
          </p>
        </Sec>

        <Sec id="bstats" n={10} title="bStats und PluginUpdater">
          <p>
            Betrifft die Server-Software, nicht die Website: <strong>bStats</strong> sendet anonyme Plugin-Statistiken
            (zufällige Server-ID, Spielerzahl, Versionen, technisch die Server-IP); <strong>PluginUpdater</strong> prüft
            auf neue Versionen (IP, Plugin-Version). Im World Pack ist bStats <strong>standardmäßig deaktiviert</strong>,
            Update-Checks sind abschaltbar. Für deinen Server bist du selbst verantwortlich; der Verein erhält keine Daten.
          </p>
        </Sec>

        <Sec id="empfaenger" n={11} title="Empfänger und Drittlandübermittlung">
          <p>Wir verkaufen keine Daten. Empfänger (Auftragsverarbeiter mit Vertrag nach Art. 28 DSGVO, wo zutreffend):</p>
          <ul>
            <li>Cloudflare, Inc. (USA) – Hosting;</li>
            <li>E-Mail-Provider (EU) – Anfragen;</li>
            <li>Google Ireland Ltd. – YouTube, nur mit Einwilligung;</li>
            <li>geplant: Stripe Payments Europe (IE), PayPal Europe (LU), Bank (AT), Newsletter-Dienst (EU);</li>
            <li>Steuerberatung und Finanzbehörden bei gesetzlicher Pflicht.</li>
          </ul>
          <p>
            Übermittlungen in die USA (Cloudflare, Google, Stripe) stützen sich auf den Angemessenheitsbeschluss zum{' '}
            <strong>EU-US Data Privacy Framework</strong> (Art. 45 DSGVO), sonst auf Standardvertragsklauseln (Art. 46
            DSGVO). Daten werden gelöscht, sobald der Zweck wegfällt und keine Aufbewahrungspflicht besteht.
          </p>
        </Sec>

        <Sec id="rechte" n={12} title="Deine Rechte">
          <p>
            Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18),
            Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21 DSGVO) sowie auf jederzeitigen Widerruf einer
            Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs 3 DSGVO). Schreib an {MAIL}; wir antworten binnen eines
            Monats.
          </p>
          <p>
            Beschwerde (Art. 77 DSGVO): <strong>Österreichische Datenschutzbehörde</strong>, Barichgasse 40–42, 1030
            Wien, <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>,{' '}
            <ExternalLink href="https://www.dsb.gv.at">www.dsb.gv.at</ExternalLink>.
          </p>
        </Sec>

        <Sec id="sonstiges" n={13} title="Sicherheit, Minderjährige, Änderungen">
          <ul>
            <li>
              <strong>Sicherheit (Art. 32 DSGVO):</strong> HTTPS, statische Seite ohne Datenbank, im Echtbetrieb gehashte
              API-Keys, Zugriff nach Need-to-know, keine Speicherung von Kartendaten; Meldung von Verletzungen binnen 72
              Stunden.
            </li>
            <li>
              <strong>Minderjährige:</strong> Der Shop richtet sich nicht an Kinder unter 14 Jahren; darunter ist die
              Zustimmung der Erziehungsberechtigten nötig (Art. 8 DSGVO, § 4 Abs 4 DSG).
            </li>
            <li>
              <strong>Keine automatisierte Entscheidung</strong> und kein Profiling (Art. 22 DSGVO).
            </li>
            <li>
              <strong>Änderungen:</strong> Wir passen die Erklärung bei neuen Prozessen oder Rechtslagen an; es gilt die
              Fassung mit dem unten angegebenen Stand.
            </li>
          </ul>
        </Sec>
      </LegalLayout>
    </>
  );
}
