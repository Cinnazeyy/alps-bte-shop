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
  { id: 'ueberblick', label: 'Überblick' },
  { id: 'hosting', label: 'Hosting und Server-Logs' },
  { id: 'kontakt', label: 'Kontakt per E-Mail und Formular' },
  { id: 'bestellung', label: 'Konto, Bestellung und Zahlung' },
  { id: 'api', label: 'API' },
  { id: 'newsletter', label: 'Newsletter' },
  { id: 'cookies', label: 'Cookies, lokale Speicherung und Analyse' },
  { id: 'youtube', label: 'YouTube-Videos' },
  { id: 'discord', label: 'Discord und Social-Media-Links' },
  { id: 'bstats', label: 'bStats und PluginUpdater' },
  { id: 'empfaenger', label: 'Empfänger und Auftragsverarbeiter' },
  { id: 'drittland', label: 'Drittlandübermittlungen' },
  { id: 'speicherdauer', label: 'Speicherdauer' },
  { id: 'rechte', label: 'Deine Rechte' },
  { id: 'sicherheit', label: 'Datensicherheit' },
  { id: 'minderjaehrige', label: 'Minderjährige' },
  { id: 'profiling', label: 'Keine automatisierte Entscheidung' },
  { id: 'aenderungen', label: 'Änderungen' },
];

const MOCK = '(im Demo-Shop simuliert – keine Datenerhebung)';

/** One processing activity: Zweck, Daten, Rechtsgrundlage, Empfänger, Dauer. */
function Facts({
  zweck,
  daten,
  grundlage,
  empfaenger,
  dauer,
}: {
  zweck: ReactNode;
  daten: ReactNode;
  grundlage: ReactNode;
  empfaenger: ReactNode;
  dauer: ReactNode;
}) {
  return (
    <dl className={styles.facts}>
      <dt>Zweck</dt>
      <dd>{zweck}</dd>
      <dt>Daten</dt>
      <dd>{daten}</dd>
      <dt>Rechtsgrundlage</dt>
      <dd>{grundlage}</dd>
      <dt>Empfänger</dt>
      <dd>{empfaenger}</dd>
      <dt>Speicherdauer</dt>
      <dd>{dauer}</dd>
    </dl>
  );
}

/** Section with numbered H2 and optional demo tag. */
function Sec({ id, n, title, mock, children }: { id: string; n: number; title: string; mock?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        {n}. {title}
        {mock && <span className={styles.tag}>{MOCK}</span>}
      </h2>
      {children}
    </section>
  );
}

const mail = (subject: string) => `mailto:${EMAILS.privacy}?subject=${encodeURIComponent(subject)}`;

function ConsentStatus() {
  const { consent } = useConsent();
  if (!consent) {
    return <p className={styles.status}>Aktuell hast du noch keine Auswahl gespeichert – optionale Dienste sind deaktiviert.</p>;
  }
  const d = new Date(consent.date);
  const date = Number.isNaN(d.getTime()) ? '' : ` am ${d.toLocaleDateString('de-AT')}`;
  return (
    <p className={styles.status}>
      Deine gespeicherte Auswahl{date}: Analyse <strong>{consent.analytics ? 'erlaubt' : 'abgelehnt'}</strong>, externe
      Medien <strong>{consent.media ? 'erlaubt' : 'abgelehnt'}</strong>.
    </p>
  );
}

export default function Datenschutz() {
  usePageTitle('Datenschutzerklärung');
  const { openSettings } = useConsent();
  const a = VEREIN.address;

  return (
    <>
      <PageHero
        title="Datenschutzerklärung"
        lead="Deine Daten, deine Rechte. Wir verarbeiten nur, was wir wirklich brauchen – und sagen dir hier genau, was womit passiert."
      />
      <LegalLayout toc={TOC} version="1.0 (Demo)">
        <DemoNotice>
          Diese Datenschutzerklärung beschreibt die Prozesse des Shops so, wie sie im Echtbetrieb ablaufen würden. Im
          Demo-Shop werden Formulare, Konto, Bestellung, Zahlung, API-Keys und Newsletter nur simuliert: Es werden dabei
          keine Daten an uns übermittelt. Abschnitte, die solche simulierten Prozesse betreffen, sind entsprechend
          gekennzeichnet.
        </DemoNotice>

        <Sec id="verantwortlicher" n={1} title="Verantwortlicher">
          <p>Verantwortlich für die Datenverarbeitung im Sinne des Art. 4 Z 7 DSGVO ist:</p>
          <address className={styles.contact}>
            <strong>Verein {VEREIN.name}</strong> („{VEREIN.short}“)
            <br />
            ZVR-Zahl {VEREIN.zvr}
            <br />
            {a.co}
            <br />
            {a.street}, {a.zip} {a.city}, {a.country}
            <br />
            E-Mail: <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>
          </address>
          <p>
            Für alle Fragen zum Datenschutz und zur Ausübung deiner Rechte erreichst du uns unter{' '}
            <a href={mail('Datenschutz')}>{EMAILS.privacy}</a> (Betreff „Datenschutz“). Ein Datenschutzbeauftragter ist
            nicht bestellt, weil die Voraussetzungen des Art. 37 DSGVO auf den Verein nicht zutreffen.
          </p>
        </Sec>

        <Sec id="ueberblick" n={2} title="Überblick">
          <p>
            Diese Erklärung gilt für die Website und den Shop „Alps BTE Terrain“ einschließlich Kundenkonto, API und
            Support. Wir verarbeiten personenbezogene Daten, um die Website auszuliefern und sicher zu betreiben, Anfragen
            zu beantworten, Bestellungen abzuwickeln, den API-Zugang bereitzustellen und – nur mit deiner Einwilligung –
            Newsletter zu versenden oder externe Medien zu laden.
          </p>
          <p>Unsere Grundsätze:</p>
          <ul>
            <li>
              <strong>Datenminimierung:</strong> Wir erheben nur Daten, die für den jeweiligen Zweck nötig sind.
            </li>
            <li>
              <strong>Kein Tracking ohne Einwilligung:</strong> Es ist derzeit kein Analyse-Tool eingebunden, und es gibt
              keine Werbe-Cookies.
            </li>
            <li>
              <strong>Keine Drittanbieter beim Seitenaufruf:</strong> Schriften und Icons liegen auf unserem eigenen
              Server; YouTube wird erst nach deinem Klick geladen.
            </li>
            <li>
              <strong>Kein eigenes Backend:</strong> Die Website ist eine statische Seite. Alle Formulare sind im
              Demo-Shop Attrappen.
            </li>
          </ul>
          <p>
            Rechtsgrundlagen sind je nach Verarbeitung die Vertragserfüllung (Art. 6 Abs 1 lit b DSGVO), rechtliche
            Pflichten (lit c), unsere berechtigten Interessen (lit f) und deine Einwilligung (lit a).
          </p>
        </Sec>

        <Sec id="hosting" n={3} title="Hosting und Server-Logs">
          <p>
            Die Website wird über <strong>Cloudflare Pages</strong> ausgeliefert (Cloudflare, Inc., 101 Townsend St, San
            Francisco, CA 94107, USA). Beim Aufruf jeder Seite verarbeitet Cloudflare technisch notwendige
            Verbindungsdaten, damit die Seite überhaupt angezeigt und vor Angriffen geschützt werden kann.
          </p>
          <Facts
            zweck="Auslieferung der Website, Abwehr von Angriffen (z. B. DDoS), Fehleranalyse und Stabilität."
            daten="IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene URL, User-Agent (Browser, Betriebssystem), ggf. Referrer."
            grundlage="Art. 6 Abs 1 lit f DSGVO – berechtigtes Interesse an einem sicheren und funktionsfähigen Webangebot."
            empfaenger="Cloudflare, Inc. als Auftragsverarbeiter (Art. 28 DSGVO, Data Processing Addendum)."
            dauer="Nur kurzfristig zu Sicherheitszwecken, höchstens 30 Tage. Wir selbst werten keine personenbezogenen Zugriffsprotokolle aus."
          />
          <p>
            Cloudflare ist unter dem EU-US Data Privacy Framework zertifiziert; zur Übermittlung in die USA siehe{' '}
            <a href="#drittland">Abschnitt 13</a>.
          </p>
        </Sec>

        <Sec id="kontakt" n={4} title="Kontakt per E-Mail und Formular">
          <p>
            Wenn du uns per E-Mail schreibst, verarbeiten wir die Daten, die du uns mitteilst. Das{' '}
            <Link to="/kontakt">Kontaktformular</Link> ist im Demo-Shop simuliert: Beim Absenden wird nichts übertragen
            oder gespeichert. Im Echtbetrieb gilt für Formular und E-Mail dasselbe:
          </p>
          <Facts
            zweck="Bearbeitung deiner Anfrage, Support, Rückfragen zu Bestellungen."
            daten="Name, E-Mail-Adresse, Betreff, Nachricht, ggf. Bestellnummer und Inhalte, die du freiwillig mitschickst."
            grundlage="Art. 6 Abs 1 lit b DSGVO, wenn die Anfrage einen Vertrag oder eine Bestellung betrifft; sonst Art. 6 Abs 1 lit f DSGVO (berechtigtes Interesse an der Beantwortung von Anfragen)."
            empfaenger="Unser E-Mail-Provider als Auftragsverarbeiter; intern nur die zuständigen Vereinsfunktionär:innen."
            dauer="6 Monate nach Abschluss der Anfrage; Support zu Verträgen bis zu 12 Monate. Länger nur, wenn die Korrespondenz steuer- oder vertragsrechtlich aufzubewahren ist."
          />
        </Sec>

        <Sec id="bestellung" n={5} title="Konto, Bestellung und Zahlung" mock>
          <p>
            Für Kundenkonto, Kauf des World Packs und API-Abos würden wir folgende Daten verarbeiten. Im Demo-Checkout
            und im Demo-Konto werden keine Eingaben übermittelt und keine Zahlungen ausgeführt.
          </p>
          <h3>Kundenkonto</h3>
          <Facts
            zweck="Anlegen und Verwalten deines Kontos, Zuordnung von Plänen und API-Keys, Login."
            daten="Name, E-Mail-Adresse, Passwort (nur als Hash gespeichert), gewählter Plan, Spracheinstellung."
            grundlage="Art. 6 Abs 1 lit b DSGVO (Vertrag)."
            empfaenger="Hosting-/Datenbankanbieter als Auftragsverarbeiter."
            dauer="Für die Dauer des Vertrags; nach Kündigung Löschung des Kontos, ausgenommen aufbewahrungspflichtige Belege (siehe unten)."
          />
          <h3>Bestellung und Rechnung</h3>
          <Facts
            zweck="Vertragsabwicklung, Rechnungslegung, Buchhaltung, Gewährleistung."
            daten="Name, Rechnungsadresse, E-Mail-Adresse, ggf. UID-Nummer, Produkt, Preis, Datum, Bestellhistorie, Widerrufs-/Zustimmungserklärungen."
            grundlage="Art. 6 Abs 1 lit b DSGVO (Vertrag) und Art. 6 Abs 1 lit c DSGVO (steuerrechtliche Aufbewahrungspflicht)."
            empfaenger="Zahlungsdienstleister, Steuerberatung/Buchhaltung, Finanzbehörden im gesetzlich vorgesehenen Umfang."
            dauer="7 Jahre ab Ende des Kalenderjahres gemäß § 132 Bundesabgabenordnung (BAO), länger nur bei laufenden Verfahren."
          />
          <h3>Zahlung</h3>
          <p>
            Als Zahlungsarten sind Kreditkarte über Stripe, PayPal und SEPA-Überweisung geplant. Kartendaten gibst du
            direkt beim Zahlungsdienstleister ein; wir erhalten und speichern keine vollständigen Kartendaten.
          </p>
          <Facts
            zweck="Abwicklung und Nachweis der Zahlung, Betrugsprävention durch den Zahlungsdienstleister."
            daten="Zahlungsart, Betrag, Transaktions-ID, Zahlungsstatus; beim Zahlungsdienstleister zusätzlich die Zahlungsdaten selbst."
            grundlage="Art. 6 Abs 1 lit b DSGVO (Vertrag); Art. 6 Abs 1 lit c DSGVO (Aufbewahrung)."
            empfaenger="Stripe Payments Europe, Ltd. (Irland), PayPal (Europe) S.à r.l. et Cie, S.C.A. (Luxemburg), unsere Bank bei SEPA. Die Zahlungsdienstleister sind für ihre Verarbeitung teilweise selbst verantwortlich."
            dauer="Belege 7 Jahre (§ 132 BAO)."
          />
        </Sec>

        <Sec id="api" n={6} title="API" mock>
          <p>
            Die Terrain-API liefert Geodaten-Kacheln für deinen Minecraft-Server. Sie verarbeitet Koordinaten, aber
            keine Spieleridentitäten – der Minecraft-Server läuft bei dir. Personenbezogen sind die Verbindungsdaten
            deines Servers und dein API-Key.
          </p>
          <Facts
            zweck="Bereitstellung der API, Durchsetzung der Quoten, Missbrauchsschutz, Abrechnung."
            daten="API-Key-ID (der Key selbst nur als Hash), IP-Adresse des anfragenden Servers, Zeitstempel, aufgerufener Endpunkt, Anfragevolumen."
            grundlage="Art. 6 Abs 1 lit b DSGVO (Vertrag); Art. 6 Abs 1 lit f DSGVO (Schutz vor Missbrauch)."
            empfaenger="Hosting-/API-Anbieter als Auftragsverarbeiter."
            dauer="Request-Logs 30 Tage; aggregierte Verbrauchsdaten für die Abrechnung 12 Monate."
          />
        </Sec>

        <Sec id="newsletter" n={7} title="Newsletter" mock>
          <p>
            Den Newsletter erhältst du nur, wenn du ihn ausdrücklich bestellst und die Anmeldung über den Link in
            unserer Bestätigungs-E-Mail bestätigst (Double-Opt-in). Du kannst ihn jederzeit über den Abmeldelink in
            jeder Ausgabe oder per E-Mail an <a href={mail('Newsletter abbestellen')}>{EMAILS.office}</a> abbestellen.
          </p>
          <Facts
            zweck="Versand von Informationen zu Updates, neuen Regionen und Angeboten."
            daten="E-Mail-Adresse, Zeitpunkt von Anmeldung und Bestätigung, Inhalt der Einwilligung."
            grundlage="Art. 6 Abs 1 lit a DSGVO (Einwilligung) und § 174 TKG 2021."
            empfaenger="Newsletter-Versanddienstleister mit Sitz in der EU als Auftragsverarbeiter."
            dauer="Bis zur Abmeldung; der Nachweis der Einwilligung wird so lange aufbewahrt, wie wir ihn zur Rechtfertigung benötigen."
          />
        </Sec>

        <Sec id="cookies" n={8} title="Cookies, lokale Speicherung und Analyse">
          <p>
            Nach § 165 Abs 3 TKG 2021 dürfen Informationen auf deinem Endgerät nur mit deiner Einwilligung gespeichert
            oder ausgelesen werden, außer dies ist unbedingt erforderlich, um den von dir gewünschten Dienst
            bereitzustellen. Diese Website setzt <strong>keine eigenen Cookies</strong>. Wir speichern lediglich deine
            Datenschutz-Auswahl im <code>localStorage</code> deines Browsers, damit das Banner nicht bei jedem Aufruf
            erscheint – das ist technisch notwendig.
          </p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Gespeicherte Informationen">
            <table className="table">
              <caption>Gespeicherte Informationen auf deinem Gerät</caption>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Kategorie</th>
                  <th scope="col">Zweck</th>
                  <th scope="col">Speicherdauer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <code>alpsbte_consent_v1</code>
                  </th>
                  <td>Essenziell (localStorage)</td>
                  <td>Speichert deine Auswahl zu Analyse und externen Medien samt Zeitpunkt.</td>
                  <td>Bis du die Auswahl änderst oder deine Browserdaten löschst</td>
                </tr>
                <tr>
                  <th scope="row">Session-Cookie (geplant)</th>
                  <td>Essenziell</td>
                  <td>Anmeldung im Konto und Checkout-Zustand im Echtbetrieb; im Demo-Shop nicht gesetzt.</td>
                  <td>Ende der Browsersitzung</td>
                </tr>
                <tr>
                  <th scope="row">Matomo (geplant)</th>
                  <td>Analyse – nur mit Einwilligung</td>
                  <td>Reichweitenmessung mit selbst gehostetem Matomo; derzeit nicht eingebunden.</td>
                  <td>Höchstens 13 Monate</td>
                </tr>
                <tr>
                  <th scope="row">YouTube (youtube-nocookie.com)</th>
                  <td>Externe Medien – nur nach Klick</td>
                  <td>Wiedergabe des eingebetteten Videos; Speicherung erfolgt durch Google.</td>
                  <td>Nach den Vorgaben von Google</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Analyse:</strong> Derzeit ist kein Analyse-Tool eingebunden. Die Kategorie „Analyse“ ist für ein
            geplantes, selbst gehostetes Matomo (gekürzte IP-Adresse, keine Weitergabe an Dritte) vorbereitet. Es würde
            nur mit deiner Einwilligung geladen (Art. 6 Abs 1 lit a DSGVO, § 165 Abs 3 TKG 2021).
          </p>
          <p>
            Ablehnen ist so einfach wie Zustimmen, und es gibt keine Cookie-Wall: Die Website funktioniert vollständig
            ohne optionale Dienste. Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7
            Abs 3 DSGVO).
          </p>
          <div className={styles.actions}>
            <Button variant="outline" onClick={openSettings} icon={<Settings aria-hidden="true" size={18} />}>
              Cookie-Einstellungen öffnen
            </Button>
            <Link to="/cookies">Zur Seite Cookie-Einstellungen</Link>
          </div>
          <ConsentStatus />
        </Sec>

        <Sec id="youtube" n={9} title="YouTube-Videos">
          <p>
            Auf einigen Seiten zeigen wir ein Video unseres YouTube-Kanals. Es wird im erweiterten Datenschutzmodus über{' '}
            <code>youtube-nocookie.com</code> eingebunden und erst geladen, wenn du auf „Video laden“ klickst oder in
            den Cookie-Einstellungen „Externe Medien“ erlaubt hast (Zwei-Klick-Lösung). Vorher wird keine Verbindung zu
            YouTube aufgebaut. Ein Autoplay gibt es nicht.
          </p>
          <Facts
            zweck="Wiedergabe des Videos."
            daten="IP-Adresse, Geräte- und Browserinformationen, aufgerufene Seite, ggf. Nutzungsdaten des Players; bei Anmeldung in einem Google-Konto kann YouTube den Aufruf diesem zuordnen."
            grundlage="Art. 6 Abs 1 lit a DSGVO und § 165 Abs 3 TKG 2021 (Einwilligung durch Klick bzw. Auswahl)."
            empfaenger="Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, als eigenständiger Verantwortlicher; Übermittlung an Google LLC (USA) möglich."
            dauer="Nach den Vorgaben von Google; wir selbst speichern nichts."
          />
          <p>
            Alternativ kannst du das Video ohne Einbettung direkt auf YouTube ansehen. Weitere Informationen:{' '}
            <ExternalLink href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</ExternalLink>
            .
          </p>
        </Sec>

        <Sec id="discord" n={10} title="Discord und Social-Media-Links">
          <p>
            Discord, YouTube, Instagram, TikTok, X und Reddit verlinken wir nur als einfache externe Links mit eigenen
            Icons. Es gibt keine eingebetteten Widgets, Plug-ins oder Pixel: Beim bloßen Besuch unserer Website werden
            keine Daten an diese Plattformen übertragen. Erst wenn du einen Link anklickst, öffnet sich die Plattform in
            einem neuen Tab; ab dann gelten ausschließlich deren Datenschutzbestimmungen (z. B. Discord Inc., USA). Für
            die dortige Verarbeitung ist die jeweilige Plattform verantwortlich.
          </p>
        </Sec>

        <Sec id="bstats" n={11} title="bStats und PluginUpdater">
          <p>
            Diese Datenflüsse betreffen nicht die Website, sondern die Server-Software des World Packs. Das enthaltene
            Plugin TerraPlusMinus bringt zwei Komponenten mit, die von deinem Server aus Verbindungen ins Internet
            aufbauen können:
          </p>
          <ul>
            <li>
              <strong>bStats</strong> (bstats.org) sammelt anonyme Plugin-Statistiken, z. B. eine zufällige Server-ID,
              Spieleranzahl, Server-, Plugin- und Java-Version; dabei wird technisch die IP-Adresse deines Servers
              übermittelt.
            </li>
            <li>
              <strong>PluginUpdater</strong> prüft bei Update-Quellen, ob eine neue Plugin-Version verfügbar ist; dabei
              werden IP-Adresse und Plugin-Version übermittelt.
            </li>
          </ul>
          <p>
            Im vorkonfigurierten World Pack ist bStats <strong>standardmäßig deaktiviert</strong> (
            <code>plugins/bStats/config.yml</code>, <code>enabled: false</code>); Update-Checks kannst du in der
            Plugin-Konfiguration abschalten. Weil der Minecraft-Server bei dir läuft, bist du für diese Verarbeitung
            selbst verantwortlich. Der Verein erhält über diese Komponenten keine Daten.
          </p>
        </Sec>

        <Sec id="empfaenger" n={12} title="Empfänger und Auftragsverarbeiter">
          <p>
            Wir geben Daten nur weiter, wenn es für den jeweiligen Zweck nötig ist. Mit Auftragsverarbeitern bestehen
            Verträge nach Art. 28 DSGVO. Wir verkaufen keine Daten und geben sie nicht zu Werbezwecken weiter.
          </p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Empfänger">
            <table className="table">
              <caption>Empfänger personenbezogener Daten</caption>
              <thead>
                <tr>
                  <th scope="col">Empfänger</th>
                  <th scope="col">Rolle</th>
                  <th scope="col">Zweck</th>
                  <th scope="col">Sitz / Garantie</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Cloudflare, Inc.</th>
                  <td>Auftragsverarbeiter</td>
                  <td>Hosting, Auslieferung, Sicherheit</td>
                  <td>USA – EU-US Data Privacy Framework, Standardvertragsklauseln</td>
                  <td>aktiv</td>
                </tr>
                <tr>
                  <th scope="row">E-Mail-Provider des Vereins</th>
                  <td>Auftragsverarbeiter</td>
                  <td>Empfang und Beantwortung von E-Mails</td>
                  <td>EU</td>
                  <td>aktiv</td>
                </tr>
                <tr>
                  <th scope="row">Google Ireland Limited (YouTube)</th>
                  <td>Eigenständiger Verantwortlicher</td>
                  <td>Videowiedergabe, nur nach Klick</td>
                  <td>Irland; Übermittlung an Google LLC (USA, DPF)</td>
                  <td>aktiv, nur mit Einwilligung</td>
                </tr>
                <tr>
                  <th scope="row">Stripe Payments Europe, Ltd.</th>
                  <td>Zahlungsdienstleister</td>
                  <td>Kartenzahlung</td>
                  <td>Irland; Übermittlung an Stripe, Inc. (USA, DPF)</td>
                  <td>geplant (Demo)</td>
                </tr>
                <tr>
                  <th scope="row">PayPal (Europe) S.à r.l. et Cie, S.C.A.</th>
                  <td>Eigenständiger Verantwortlicher</td>
                  <td>Zahlung mit PayPal</td>
                  <td>Luxemburg</td>
                  <td>geplant (Demo)</td>
                </tr>
                <tr>
                  <th scope="row">Bank des Vereins</th>
                  <td>Eigenständiger Verantwortlicher</td>
                  <td>SEPA-Zahlungseingang</td>
                  <td>Österreich</td>
                  <td>geplant (Demo)</td>
                </tr>
                <tr>
                  <th scope="row">Newsletter-Dienstleister</th>
                  <td>Auftragsverarbeiter</td>
                  <td>Versand mit Double-Opt-in</td>
                  <td>EU</td>
                  <td>geplant (Demo)</td>
                </tr>
                <tr>
                  <th scope="row">Matomo (selbst gehostet)</th>
                  <td>keine Weitergabe</td>
                  <td>Reichweitenmessung mit Einwilligung</td>
                  <td>eigener Server, EU</td>
                  <td>geplant, nicht eingebunden</td>
                </tr>
                <tr>
                  <th scope="row">Steuerberatung, Finanzbehörden</th>
                  <td>Berufsgeheimnisträger bzw. Behörde</td>
                  <td>Buchhaltung, gesetzliche Pflichten</td>
                  <td>Österreich</td>
                  <td>bei Bedarf</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Sec>

        <Sec id="drittland" n={13} title="Drittlandübermittlungen">
          <p>
            Einige Anbieter haben ihren Sitz in den USA oder übermitteln Daten dorthin (Cloudflare, Google/YouTube,
            Stripe). Für Unternehmen, die unter dem <strong>EU-US Data Privacy Framework</strong> zertifiziert sind,
            besteht ein Angemessenheitsbeschluss der EU-Kommission vom 10. Juli 2023 (Art. 45 DSGVO). Zusätzlich bzw.
            für nicht zertifizierte Empfänger stützen wir uns auf die Standardvertragsklauseln der EU-Kommission (Art. 46
            Abs 2 lit c DSGVO). Wir prüfen die eingesetzten Anbieter regelmäßig und bevorzugen Anbieter mit Sitz in der
            EU.
          </p>
        </Sec>

        <Sec id="speicherdauer" n={14} title="Speicherdauer">
          <p>
            Wir löschen personenbezogene Daten, sobald der Zweck wegfällt und keine gesetzliche Aufbewahrungspflicht
            entgegensteht.
          </p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Speicherdauer">
            <table className="table">
              <caption>Speicherdauer nach Datenart</caption>
              <thead>
                <tr>
                  <th scope="col">Daten</th>
                  <th scope="col">Dauer</th>
                  <th scope="col">Grund</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Server-Logs (Cloudflare)</th>
                  <td>höchstens 30 Tage</td>
                  <td>Sicherheit</td>
                </tr>
                <tr>
                  <th scope="row">Kontaktanfragen</th>
                  <td>6 Monate nach Abschluss</td>
                  <td>Bearbeitung, Rückfragen</td>
                </tr>
                <tr>
                  <th scope="row">Support zu Verträgen</th>
                  <td>bis zu 12 Monate</td>
                  <td>Bearbeitung, Gewährleistung</td>
                </tr>
                <tr>
                  <th scope="row">Kundenkonto</th>
                  <td>Vertragsdauer</td>
                  <td>Vertrag</td>
                </tr>
                <tr>
                  <th scope="row">Bestellungen, Rechnungen, Zahlungsbelege</th>
                  <td>7 Jahre</td>
                  <td>§ 132 BAO</td>
                </tr>
                <tr>
                  <th scope="row">API-Request-Logs</th>
                  <td>30 Tage</td>
                  <td>Missbrauchsschutz</td>
                </tr>
                <tr>
                  <th scope="row">API-Verbrauchsdaten</th>
                  <td>12 Monate</td>
                  <td>Abrechnung</td>
                </tr>
                <tr>
                  <th scope="row">Newsletter</th>
                  <td>bis zur Abmeldung</td>
                  <td>Einwilligung</td>
                </tr>
                <tr>
                  <th scope="row">
                    Datenschutz-Auswahl (<code>alpsbte_consent_v1</code>)
                  </th>
                  <td>bis zur Änderung oder Löschung im Browser</td>
                  <td>Nachweis, Komfort</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Sec>

        <Sec id="rechte" n={15} title="Deine Rechte">
          <p>Dir stehen nach der DSGVO folgende Rechte zu:</p>
          <ul>
            <li>
              <strong>Auskunft</strong> über die zu dir gespeicherten Daten (Art. 15 DSGVO),
            </li>
            <li>
              <strong>Berichtigung</strong> unrichtiger Daten (Art. 16 DSGVO),
            </li>
            <li>
              <strong>Löschung</strong> (Art. 17 DSGVO),
            </li>
            <li>
              <strong>Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO),
            </li>
            <li>
              <strong>Datenübertragbarkeit</strong> in einem gängigen, maschinenlesbaren Format (Art. 20 DSGVO),
            </li>
            <li>
              <strong>Widerspruch</strong> gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO),
            </li>
            <li>
              <strong>Widerruf</strong> einer Einwilligung jederzeit mit Wirkung für die Zukunft (Art. 7 Abs 3 DSGVO) –
              etwa über die <Link to="/cookies">Cookie-Einstellungen</Link> oder den Abmeldelink im Newsletter.
            </li>
          </ul>
          <p>
            Schreib dazu an <a href={mail('Datenschutz')}>{EMAILS.privacy}</a> (Betreff „Datenschutz“). Wir antworten
            innerhalb eines Monats; bei komplexen Anfragen kann sich die Frist um höchstens zwei weitere Monate
            verlängern (Art. 12 Abs 3 DSGVO). Damit wir keine Daten an Unbefugte herausgeben, können wir dich um einen
            Identitätsnachweis bitten.
          </p>
          <h3>Beschwerde bei der Datenschutzbehörde</h3>
          <p>
            Wenn du meinst, dass wir deine Daten rechtswidrig verarbeiten, kannst du dich jederzeit bei der
            Aufsichtsbehörde beschweren (Art. 77 DSGVO, § 24 DSG):
          </p>
          <address className={styles.contact}>
            <strong>Österreichische Datenschutzbehörde</strong>
            <br />
            Barichgasse 40–42, 1030 Wien
            <br />
            E-Mail: <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>
            <br />
            Web: <ExternalLink href="https://www.dsb.gv.at">www.dsb.gv.at</ExternalLink>
          </address>
        </Sec>

        <Sec id="sicherheit" n={16} title="Datensicherheit">
          <p>Wir schützen Daten durch technische und organisatorische Maßnahmen nach Art. 32 DSGVO:</p>
          <ul>
            <li>Verschlüsselte Übertragung aller Seiten per HTTPS (TLS).</li>
            <li>
              Statische Website ohne eigenes Backend: Im Demo-Shop gibt es keine Datenbank, in der Eingaben landen
              könnten.
            </li>
            <li>Keine Drittanbieter-Ressourcen beim Seitenaufruf (Schriften und Icons selbst gehostet).</li>
            <li>
              Für den Echtbetrieb vorgesehen: Passwörter nur als Hash, API-Keys gehasht und nur maskiert angezeigt,
              Zugriff nach dem Need-to-know-Prinzip, Zwei-Faktor-Anmeldung für Verwaltungszugänge, verschlüsselte
              Backups, keine Speicherung von Kartendaten.
            </li>
            <li>
              Datenschutzverletzungen melden wir, wenn erforderlich, binnen 72 Stunden der Datenschutzbehörde (Art. 33
              DSGVO) und informieren Betroffene (Art. 34 DSGVO).
            </li>
          </ul>
        </Sec>

        <Sec id="minderjaehrige" n={17} title="Minderjährige">
          <p>
            Minecraft wird auch von Kindern und Jugendlichen gespielt. Der Shop richtet sich nicht gezielt an Kinder
            unter 14 Jahren. In Österreich können Jugendliche ab 14 Jahren selbst in die Verarbeitung ihrer Daten
            einwilligen (Art. 8 DSGVO in Verbindung mit § 4 Abs 4 DSG); darunter ist die Zustimmung der
            Erziehungsberechtigten nötig. Für Käufe kann zivilrechtlich zusätzlich die Zustimmung der
            Erziehungsberechtigten erforderlich sein. Wir betreiben keine Werbung, die sich an Kinder richtet, und
            bilden keine Profile.
          </p>
        </Sec>

        <Sec id="profiling" n={18} title="Keine automatisierte Entscheidung und kein Profiling">
          <p>
            Wir treffen keine ausschließlich automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher
            Wirkung (Art. 22 DSGVO) und betreiben kein Profiling. Besondere Kategorien personenbezogener Daten (Art. 9
            DSGVO) verarbeiten wir nicht. Eine Datenschutz-Folgenabschätzung (Art. 35 DSGVO) ist nach unserer
            Einschätzung nicht erforderlich; diese Einschätzung ist intern dokumentiert.
          </p>
        </Sec>

        <Sec id="aenderungen" n={19} title="Änderungen">
          <p>
            Wir passen diese Erklärung an, wenn sich unsere Prozesse, Dienstleister oder die Rechtslage ändern. Es gilt
            jeweils die hier veröffentlichte Fassung mit dem unten angegebenen Stand.
          </p>
        </Sec>
      </LegalLayout>
    </>
  );
}
