import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, Database, Map as MapIcon, Server, Users } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { HexPattern } from '@/components/HexPattern';
import { ExampleImage } from '@/components/ExampleImage';
import { ExternalLink } from '@/components/ExternalLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { DISCLAIMERS, EMAILS, LEGAL_DATE, PLANS, VEREIN } from '@/data/site';
import styles from './UeberUns.module.scss';

const TOC = [
  { id: 'story', label: 'Geschichte' },
  { id: 'verein', label: 'Verein' },
  { id: 'ueberblick', label: 'Auf einen Blick' },
  { id: 'marken', label: 'Marken' },
  { id: 'nizza', label: 'Nizza-Klassen' },
  { id: 'recherche', label: 'Markenrecherche' },
  { id: 'team', label: 'Team' },
];

const TIMELINE = [
  { when: '2020', text: 'Start von Alps BTE als regionales Team des BuildTheEarth-Projekts.' },
  {
    when: '2020–2026',
    text: 'Aufbau von Österreich, der Schweiz und Liechtenstein im Maßstab 1:1 – mit einer Community aus Builder:innen, Reviewer:innen und Supporter:innen.',
  },
  { when: '24.02.2026', text: 'Gründung des Vereins Alps BuildTheEarth mit Sitz in Wien.' },
  { when: '2026', text: 'Entwicklung von Alps BTE Terrain und Start dieses Demo-Shops (Studienprojekt).' },
  { when: 'Ausblick', text: 'Echte API, mehr Datenquellen, weitere Regionen.' },
];

const MISSION = [
  { icon: MapIcon, title: 'Echte Alpen', text: '1:1-Gelände aus amtlichen und offenen Geodaten statt handgebauter Näherungen.' },
  { icon: Database, title: 'Offene Daten', text: 'Jede Quelle mit Lizenz und Attribution – nachvollziehbar auf der Seite Datenquellen.' },
  { icon: Users, title: 'Community', text: 'Entstanden aus sechs Jahren Gemeinschaftsprojekt – Erträge fließen zurück in die Projektarbeit.' },
  { icon: Server, title: 'Lokale Server', text: 'Deine Welt läuft auf deinem Rechner. Keine Spielerdaten beim Verein.' },
];

const NIZZA = [
  {
    cls: '9',
    title: 'Wissenschaftliche, elektronische Apparate; Software',
    goods:
      'Herunterladbare Computersoftware zur Installation und Konfiguration von Spieleservern; herunterladbare Software zur Erzeugung virtueller Landschaften aus Geodaten; Software-Programmierschnittstellen (API-Software); herunterladbare elektronische Publikationen (Handbücher, Dokumentation).',
    use: 'Terrain World: Installer, vorbereitete Server-Konfiguration, Dokumentation.',
  },
  {
    cls: '35',
    title: 'Werbung; Geschäftsführung; Handel',
    goods:
      'Online-Einzelhandelsdienstleistungen in Bezug auf herunterladbare Software und Softwarelizenzen; Bestellabwicklung; Verwaltung von Abonnements für digitale Dienste; Werbung für Software- und Datendienste.',
    use: 'Der Webshop, die Abo-Verwaltung im Konto und die Bewerbung der Produkte.',
  },
  {
    cls: '41',
    title: 'Erziehung; Ausbildung; Unterhaltung; kulturelle Aktivitäten',
    goods:
      'Unterhaltungsdienstleistungen, nämlich Bereitstellung virtueller Spielwelten (nicht herunterladbar); Organisation und Durchführung von Community-Veranstaltungen und Wettbewerben; Schulungen, Workshops und Online-Tutorials zu Geodaten und digitalem Nachbau.',
    use: 'Community-Events (§ 3 Abs 2 lit c Statuten), Tutorials, Einsatz im Unterricht.',
  },
  {
    cls: '42',
    title: 'Wissenschaftliche und technologische Dienstleistungen; Software',
    goods:
      'Software as a Service (SaaS); Bereitstellung von Geodaten über eine Online-Programmierschnittstelle; Datenkonvertierung und Aufbereitung von Geodaten (nicht physisch); Entwicklung und Wartung von Software; Hosting von Software-Diensten.',
    use: 'Terrain API: Terrain-, Gebäude-, Straßen- und Gewässerdaten per API-Key.',
  },
];

const DATABASES = [
  { name: 'EUIPO eSearch plus', href: 'https://euipo.europa.eu/eSearch/', scope: 'Unionsmarken (EU)' },
  { name: 'TMview', href: 'https://www.tmdn.org/tmview/', scope: 'Nationale Register der EU-Ämter und weiterer Partnerämter' },
  { name: 'seeip (Österreichisches Patentamt)', href: 'https://seeip.patentamt.at', scope: 'Österreichische Marken' },
  { name: 'WIPO Madrid Monitor', href: 'https://www3.wipo.int/madrid/monitor/en/', scope: 'Internationale Registrierungen (Madrider System)' },
];

const SEARCH_TERMS = ['Alps BTE', 'Alps BuildTheEarth', 'Alps BTE Terrain', 'BuildTheEarth'];

const TEAM = [
  {
    role: 'Obmann / Projektleitung',
    who: VEREIN.representative,
    text: 'Strategie, Recht, Finanzen, Community. Vertritt den Verein nach außen.',
  },
  { role: 'Technik', text: 'TerraPlusMinus, Server, API – auf Basis der Arbeit des TerraPlusMinus-Teams (BuildTheEarth Germany, MIT-Lizenz) und von Alps-BTE-Contributors.' },
  { role: 'Geodaten', text: 'Datenpipeline, Lizenzprüfung, Qualitätssicherung.' },
  { role: 'Community & Support', text: 'Discord, Reviewer:innen, Builder:innen.' },
  { role: 'Design & Web', text: 'Marke, Shop, Inhalte.' },
];

const worldPack = PLANS.find((p) => p.id === 'world');
const subs = PLANS.filter((p) => p.interval === 'Monat');

export default function UeberUns() {
  usePageTitle('Über uns & Marken');

  return (
    <>
      <PageHero
        title="Die Alpen. Von Menschen."
        highlight="Mit Daten."
        lead="Alps BTE baut seit 2020 Österreich, die Schweiz und Liechtenstein in Minecraft. Mit Terrain machen wir die Technik dahinter zugänglich – für alle, die ihre eigene Alpenwelt wollen."
      >
        <nav aria-label="Auf dieser Seite" className={styles.toc}>
          <ul>
            {TOC.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {/* ------------------------------------------------------------ story */}
      <section id="story" className={`section ${styles.anchor}`} aria-labelledby="story-h">
        <div className={`container ${styles.storyGrid}`}>
          <div>
            <SectionHeading eyebrow="Geschichte" title="Sechs Jahre. Ein Maßstab." highlight="Eine Community." id="story-h" />
            <div className={styles.text}>
              <p>
                2020 startete Alps BTE als regionales Team von BuildTheEarth. Seitdem sind tausende Stunden Handarbeit, unzählige
                Plots und eine Community entstanden, die die Alpen im Maßstab 1:1 nachbaut. 2026 wurde der Verein gegründet, um
                die Infrastruktur langfristig zu sichern.
              </p>
              <p>
                Terrain ist der nächste Schritt: Wir öffnen die Geodaten-Pipeline, die wir selbst täglich nutzen. Wichtig: Terrain
                enthält <strong>keine</strong> Bauwerke aus unserem Community-Server – die Welt ist leer und entsteht aus offenen
                Geodaten.
              </p>
            </div>
            <div className={styles.storyImg}>
              <ExampleImage
                src="/img/gallery/oesterreich/1.webp"
                alt="Minecraft-Nachbau von Hallstatt: Häuserzeile und Kirchturm am Ufer des Hallstätter Sees unter bewölktem Himmel"
                caption="Hallstatt"
                width={960}
                height={508}
              />
            </div>
          </div>
          <div>
            <h3 className={styles.smallH}>Zeitleiste</h3>
            <ol className={styles.timeline}>
              {TIMELINE.map((t) => (
                <li key={t.when}>
                  <span className={styles.when}>{t.when}</span>
                  <p>{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- mission */}
      <section className="section section--dark" aria-labelledby="mission-h">
        <div className="container">
          <SectionHeading
            eyebrow="Mission"
            title="Warum wir"
            highlight="das machen."
            id="mission-h"
            lead="Die Alpen sind riesig. Und sie sind ein Kulturerbe, das man nicht nur auf Karten, sondern auch begehbar erleben sollte. Minecraft ist dafür der niederschwelligste Zugang: keine GIS-Software, kein Studium, nur ein Spiel und eine Welt. Terrain soll diese Welt zugänglich machen – mit offenen Daten, transparenten Lizenzen und einem lokalen Server, der dir gehört."
          />
          <ul className={styles.pillars}>
            {MISSION.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------------------------------------- verein */}
      <section id="verein" className={`section ${styles.anchor}`} aria-labelledby="verein-h">
        <div className={`container ${styles.split}`}>
          <div>
            <SectionHeading eyebrow="Verein" title="Wer" highlight="dahintersteht." id="verein-h" />
            <div className={styles.text}>
              <p>
                {VEREIN.name} ist ein gemeinnütziger Verein mit Sitz in {VEREIN.seat} (ZVR {VEREIN.zvr}). Unser Zweck ist die
                Förderung von Kunst und Kultur durch den digitalen Nachbau von Städten und Landschaften.
              </p>
              <p>
                Der Shop ist ein <strong>wirtschaftlicher Geschäftsbetrieb</strong> des Vereins. Die Statuten sehen das als Mittel
                zur Zweckerreichung ausdrücklich vor (§ 3 Abs 1 lit b: Herausgabe von Medien aller Art; lit d: Erträge einer
                betrieblichen Tätigkeit, die einem begünstigten Vereinszweck zugeführt werden). Die Erträge fließen in
                Projektarbeit, Infrastruktur und Community – es gibt keine Gewinnausschüttung an Mitglieder.
              </p>
              <p>
                Alle Pflichtangaben findest du im <Link to="/impressum">Impressum</Link>, die Vertragsbedingungen auf der Seite{' '}
                <Link to="/lizenz">Lizenz &amp; AGB</Link>.
              </p>
            </div>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Name</dt>
              <dd>{VEREIN.name}</dd>
            </div>
            <div>
              <dt>Kurzname</dt>
              <dd>{VEREIN.short}</dd>
            </div>
            <div>
              <dt>Rechtsform</dt>
              <dd>{VEREIN.legalForm}</dd>
            </div>
            <div>
              <dt>ZVR-Zahl</dt>
              <dd>{VEREIN.zvr}</dd>
            </div>
            <div>
              <dt>Sitz</dt>
              <dd>
                {VEREIN.seat}, {VEREIN.address.country}
              </dd>
            </div>
            <div>
              <dt>Vereinsgründung</dt>
              <dd>24.02.2026 (Community-Projekt seit {VEREIN.founded})</dd>
            </div>
            <div>
              <dt>Vereinsbehörde</dt>
              <dd>{VEREIN.authority}</dd>
            </div>
            <div>
              <dt>Vertretung</dt>
              <dd>
                {VEREIN.representative} ({VEREIN.representativeRole})
              </dd>
            </div>
            <div>
              <dt>Zweck (§ 2 Statuten)</dt>
              <dd>{VEREIN.purpose}</dd>
            </div>
            <div>
              <dt>Gemeinnützigkeit</dt>
              <dd>Tätigkeit nicht auf Gewinn gerichtet; Erträge ausschließlich für den Vereinszweck.</dd>
            </div>
            <div>
              <dt>Shop</dt>
              <dd>Wirtschaftlicher Geschäftsbetrieb gemäß § 3 Abs 1 lit d Statuten (§ 45 Abs 3 BAO).</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------------------------------------------- Aufgabe 0 overview */}
      <section id="ueberblick" className={`section section--gray ${styles.anchor}`} aria-labelledby="ueberblick-h">
        <div className="container">
          <SectionHeading
            eyebrow="Auf einen Blick"
            title="Produkt, Zielgruppe,"
            highlight="Geschäftsmodell."
            id="ueberblick-h"
            lead="Was wir verkaufen, an wen – und wie sich das finanziert."
          />
          <div className={styles.cards}>
            <article className={styles.card}>
              <h3>Produkt</h3>
              <p>
                <strong>Alps BTE Terrain</strong> – die echten Alpen als Minecraft-Welt: geodatenbasiert, 1:1, lokal auf deinem
                eigenen Server. Ein digitales Software- und Serviceprodukt, kein Videospiel und keine fertige Map.
              </p>
              <ul>
                <li>
                  <strong>Terrain World:</strong> Installer, vorbereiteter Paper-Server mit TerraPlusMinus, leere Welt.
                </li>
                <li>
                  <strong>Terrain API:</strong> API-Zugang zu Terrain, Gebäudehüllen, Straßen, Gewässern und Seegründen.
                </li>
              </ul>
            </article>
            <article className={styles.card}>
              <h3>Funktionen</h3>
              <ul>
                <li>1:1-Terrain aus swissALTI3D, basemap.at und OpenStreetMap</li>
                <li>Gebäudehüllen aus swissBUILDINGS3D und dem Dachmodell Wien</li>
                <li>Straßen, Wege, Gewässer, Bahnen; Seegründe aus swissBATHY3D</li>
                <li>Koordinaten-Teleport mit /tpll</li>
                <li>API-Key mit Quote und Dashboard, Updates, Dokumentation, Support</li>
              </ul>
            </article>
            <article className={styles.card}>
              <h3>Zielgruppen</h3>
              <p>
                <strong>Primär:</strong> Betreiber:innen von Minecraft-Java-Servern und -Communities, BuildTheEarth-Fans, Content
                Creator.
              </p>
              <p>
                <strong>Sekundär:</strong> Schulen und Hochschulen (Geografie, GIS, Architektur), Tourismusregionen, Gemeinden und
                Planungsbüros, Entwickler:innen, die die API in eigene Tools einbinden.
              </p>
            </article>
            <article className={styles.card}>
              <h3>Unternehmen</h3>
              <p>
                Anbieter ist der Verein <strong>{VEREIN.short}</strong> ({VEREIN.legalForm}, ZVR {VEREIN.zvr}) mit Sitz in{' '}
                {VEREIN.seat}. Keine GmbH: Der Shop ist ein wirtschaftlicher Geschäftsbetrieb des gemeinnützigen Vereins, getragen
                vom Alps-BTE-Projektteam (Rollen siehe unten).
              </p>
            </article>
            <article className={`${styles.card} ${styles.cardWide}`}>
              <h3>Geschäftsmodell</h3>
              <p>Kombination aus Einmalkauf und Abo, mit kostenloser Demo zum Ausprobieren (Freemium):</p>
              <ul className={styles.planList}>
                <li>
                  <strong>Demo</strong> – 0 €, begrenzte Region und Quote, keine kommerzielle Nutzung
                </li>
                {worldPack && (
                  <li>
                    <strong>{worldPack.name}</strong> – {worldPack.priceLabel} einmalig, inkl. 12 Monate API-Zugang und Updates
                  </li>
                )}
                <li>
                  <strong>API-Abos</strong> – {subs.map((s) => `${s.name} ${s.priceLabel}`).join(' · ')} pro Monat, monatlich
                  kündbar
                </li>
                <li>
                  <strong>B2B</strong> – individuelle Angebote auf Anfrage
                </li>
              </ul>
              <p className={styles.note}>
                Alle Preise sind Demo-Werte inkl. 20 % USt. Erlöse finanzieren Server, Entwicklung, Geodaten-Aufbereitung und
                Community-Events.
              </p>
              <div className={styles.cardLinks}>
                <Link to="/produkt">
                  Zum Produkt <ArrowRight aria-hidden="true" />
                </Link>
                <Link to="/preise">
                  Zu den Preisen <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- marken */}
      <section id="marken" className={`section ${styles.anchor}`} aria-labelledby="marken-h">
        <div className="container">
          <SectionHeading
            eyebrow="Unsere drei Marken"
            title="Drei Markenformen."
            highlight="Eine Identität."
            id="marken-h"
            lead={
              <>
                Wir verwenden drei voneinander unabhängige Markenformen: eine <strong>Wortmarke</strong>, eine reine{' '}
                <strong>Bildmarke</strong> ohne Schriftzug und eine abstrakte <strong>Farbmarke</strong>. Eine Wortbildmarke
                (Logo mit Schriftzug) würde neben der Wortmarke keine eigenständige Form darstellen – deshalb trennen wir Wort und
                Bild bewusst.
              </>
            }
          />
          <p className={styles.status}>
            <strong>Status:</strong> Keine der drei Marken ist derzeit eingetragen. Eine Anmeldung ist angestrebt; bis dahin
            verwenden wir weder „®“ noch sonstige Hinweise auf eine Registrierung.
          </p>

          {/* 1 – Wortmarke */}
          <article className={styles.mark} aria-labelledby="mark-wort">
            <div className={styles.markVisual}>
              <div className={`${styles.specimen} ${styles.specimenLight}`}>
                <span className={styles.wordmark} aria-hidden="true">
                  ALPS <span>BTE</span>
                </span>
                <span className="visually-hidden">Schriftzug „ALPS BTE“ in fetter Inter, „BTE“ in Alps Red</span>
              </div>
              <ul className={styles.variants} aria-label="Gleiche Wortmarke in anderen Schreibweisen">
                <li className={styles.variantSerif}>Alps BTE</li>
                <li className={styles.variantMono}>alps bte</li>
                <li className={styles.variantDark}>ALPS BTE</li>
              </ul>
              <p className={styles.visualCaption}>Oben: übliche Darstellung. Unten: dieselbe Wortmarke in anderer Schrift, Schreibweise und Farbe.</p>
            </div>
            <div className={styles.markText}>
              <span className={styles.markType}>Markenform 1 · Wortmarke</span>
              <h3 id="mark-wort">„ALPS BTE“</h3>
              <dl>
                <dt>Bedeutung</dt>
                <dd>
                  „Alps“ steht für den Alpenraum, „BTE“ für BuildTheEarth. Zusammen ist es der Name unseres regionalen Teams –
                  kurz, wiedererkennbar, international verständlich.
                </dd>
                <dt>Verwendung</dt>
                <dd>
                  Name des Vereins und der Produktfamilie („Alps BTE Terrain“), im Header, auf Rechnungen und in der
                  Kommunikation. Üblich gesetzt in Inter 800, „BTE“ in Alps Red.
                </dd>
                <dt>Schutzumfang</dt>
                <dd>
                  Eine Wortmarke schützt die Buchstabenfolge selbst – unabhängig von Schriftart, Groß-/Kleinschreibung, Farbe
                  oder Anordnung. Geschützt wäre sie gegen identische und verwechselbar ähnliche Zeichen für gleiche oder
                  ähnliche Waren und Dienstleistungen. Maßgeblich ist der Gesamteindruck: „Alps“ allein ist als geografische
                  Angabe beschreibend und nicht monopolisierbar; einen Anspruch auf „BuildTheEarth“ erheben wir nicht.
                </dd>
                <dt>Nizza-Klassen</dt>
                <dd>9, 35, 41, 42</dd>
              </dl>
            </div>
          </article>

          {/* 2 – Bildmarke */}
          <article className={styles.mark} aria-labelledby="mark-bild">
            <div className={styles.markVisual}>
              <div className={styles.logoPair}>
                <figure className={`${styles.specimen} ${styles.specimenLight}`}>
                  <img
                    src="/img/logo/logo.webp"
                    width={222}
                    height={256}
                    alt="Bildmarke von Alps BTE auf weißem Grund: ein Würfel in sechseckiger Silhouette; die drei sichtbaren Flächen zeigen die Flaggen von Österreich, der Schweiz und Liechtenstein"
                  />
                  <figcaption>auf Weiß</figcaption>
                </figure>
                <figure className={`${styles.specimen} ${styles.specimenDark}`}>
                  <img src="/img/logo/logo.webp" width={222} height={256} alt="Dieselbe Bildmarke auf schwarzem Grund" />
                  <figcaption>auf Schwarz</figcaption>
                </figure>
              </div>
            </div>
            <div className={styles.markText}>
              <span className={styles.markType}>Markenform 2 · Bildmarke</span>
              <h3 id="mark-bild">„Cube in Hexagon“</h3>
              <dl>
                <dt>Bedeutung</dt>
                <dd>
                  Der Cube steht für das Bauen in Blöcken, die drei Flächen für Österreich, die Schweiz und Liechtenstein –
                  gleichwertig, ohne Rangordnung. Die sechseckige Silhouette fasst die drei Länder zu einer Einheit zusammen: ein
                  Netz, eine Region, ein Projekt.
                </dd>
                <dt>Verwendung</dt>
                <dd>
                  Als Signet ohne Schriftzug: Favicon, App- und Social-Media-Icon, Installer, Dokumentation. Immer mit ausreichend
                  Freiraum, nie verzerrt, gedreht oder umgefärbt.
                </dd>
                <dt>Schutzumfang</dt>
                <dd>
                  Geschützt ist die konkrete grafische Gestaltung – auch ohne Wortbestandteil – gegen bildlich verwechselbare
                  Zeichen. Der Würfel ist eine eigene, geometrisch reduzierte Gestaltung ohne Minecraft-Texturen oder
                  Mojang-Grafiken. Da Staatsflaggen und -hoheitszeichen nach Art 6<sup>ter</sup> PVÜ besonders geschützt sind
                  (vgl. Art 7 Abs 1 lit h UMV) und die Liechtensteiner Fläche die Fürstenkrone zeigt, prüfen wir vor einer
                  Anmeldung, ob die stilisierten Flaggenflächen eintragungsfähig sind oder eine Variante ohne hoheitliche Symbole
                  angemeldet wird.
                </dd>
                <dt>Nizza-Klassen</dt>
                <dd>9, 35, 41, 42</dd>
              </dl>
            </div>
          </article>

          {/* 3 – Farbmarke */}
          <article className={styles.mark} aria-labelledby="mark-farbe">
            <div className={styles.markVisual}>
              <div className={styles.swatch}>
                <div className={styles.swatchColor} role="img" aria-label="Farbfläche in Alps Red, Hex D0252B" />
                <dl className={styles.swatchValues}>
                  <div>
                    <dt>Name</dt>
                    <dd>Alps Red</dd>
                  </div>
                  <div>
                    <dt>HEX</dt>
                    <dd>
                      <code>#D0252B</code>
                    </dd>
                  </div>
                  <div>
                    <dt>RGB</dt>
                    <dd>
                      <code>208 / 37 / 43</code>
                    </dd>
                  </div>
                </dl>
              </div>
              <div className={styles.inUse} aria-hidden="true">
                <span className={styles.inUseHeading}>
                  Beispiel für den <span className="hl">Akzent</span>
                </span>
                <span className={styles.inUseBtn}>Primärer Button</span>
              </div>
              <p className={styles.visualCaption}>Rechts bzw. unten: Alps Red als Highlight-Balken und auf dem primären Button.</p>
            </div>
            <div className={styles.markText}>
              <span className={styles.markType}>Markenform 3 · Farbmarke (abstrakt)</span>
              <h3 id="mark-farbe">„Alps Red“ #D0252B</h3>
              <dl>
                <dt>Bedeutung</dt>
                <dd>
                  Alps Red ist unser Signal: Energie, Aufmerksamkeit, alpine Klarheit. Die Farbe wird bewusst als Akzent
                  eingesetzt – für wichtige Aktionen, Highlights und den roten Balken hinter Headlines. Nicht als Hintergrund,
                  nicht als Dekoration.
                </dd>
                <dt>Verwendung</dt>
                <dd>
                  Ausschließlich zusammen mit Schwarz, Weiß und Grautönen: Highlight-Balken, primäre Buttons, Fokus-Rahmen,
                  „BTE“ im Schriftzug.
                </dd>
                <dt>Schutzumfang</dt>
                <dd>
                  Eine abstrakte Farbmarke schützt eine Farbe als solche, ohne Konturen, für bestimmte Waren und
                  Dienstleistungen. Die Darstellung muss klar, eindeutig, in sich abgeschlossen, leicht zugänglich,
                  verständlich, dauerhaft und objektiv sein (Sieckmann-Kriterien, EuGH C-273/00); dafür ist ein international
                  anerkannter Farbcode anzugeben (EuGH C-104/01, Libertel) – bei uns HEX/RGB, vor einer Anmeldung ergänzt um
                  einen Druckfarben-Referenzwert. Weil Farben an sich selten unterscheidungskräftig sind und freigehalten werden
                  müssen, ist eine Eintragung realistisch erst nach nachgewiesener <strong>Verkehrsdurchsetzung</strong>{' '}
                  (Art 7 Abs 3 UMV, § 4 Abs 2 MSchG). Die Farbmarke ist daher <strong>angestrebt</strong>, nicht eingetragen;
                  beansprucht wird nur dieser konkrete Farbton für die genannten Klassen, nicht „Rot“ allgemein.
                </dd>
                <dt>Nizza-Klassen</dt>
                <dd>9, 35, 41, 42</dd>
              </dl>
            </div>
          </article>
        </div>
      </section>

      {/* ------------------------------------------------------------ nizza */}
      <section id="nizza" className={`section section--gray ${styles.anchor}`} aria-labelledby="nizza-h">
        <div className="container">
          <SectionHeading
            eyebrow="Nizza-Klassifikation"
            title="Wofür die Marken"
            highlight="stehen."
            id="nizza-h"
            lead="Eine Marke schützt nur für die Waren und Dienstleistungen, für die sie angemeldet wird (Spezialitätsgrundsatz). Wir ordnen alle drei Marken denselben vier Klassen der Nizza-Klassifikation zu – genau dort, wo Terrain tatsächlich angeboten wird."
          />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Nizza-Klassen der Marken von Alps BTE">
            <table className="table">
              <caption>Nizza-Klassen 9, 35, 41 und 42 mit Waren und Dienstleistungen</caption>
              <thead>
                <tr>
                  <th scope="col">Klasse</th>
                  <th scope="col">Waren / Dienstleistungen (Entwurf des Verzeichnisses)</th>
                  <th scope="col">Bezug im Shop</th>
                </tr>
              </thead>
              <tbody>
                {NIZZA.map((n) => (
                  <tr key={n.cls}>
                    <th scope="row">
                      <span className={styles.cls}>{n.cls}</span>
                      <span className={styles.clsTitle}>{n.title}</span>
                    </th>
                    <td>{n.goods}</td>
                    <td>{n.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.note}>
            Geprüft, aber nicht gewählt: Klasse 16 (Druckerzeugnisse/Merchandise – derzeit kein Angebot), Klasse 38
            (Telekommunikation – die API ist ein Datendienst, keine Übertragungsleistung) und Klasse 39 (Transport – bei rein
            digitalen Produkten nicht relevant). Die Formulierungen orientieren sich an den Begriffen in EUIPO TMclass und sind
            vor einer Anmeldung abzustimmen.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------- recherche */}
      <section id="recherche" className={`section ${styles.anchor}`} aria-labelledby="recherche-h">
        <div className="container">
          <SectionHeading eyebrow="Markenrecherche" title="Geprüft, so weit" highlight="wir können." id="recherche-h" />
          <div className={styles.researchGrid}>
            <div>
              <h3 className={styles.smallH}>Datenbanken</h3>
              <ul className={styles.dbList}>
                {DATABASES.map((d) => (
                  <li key={d.name}>
                    <ExternalLink href={d.href}>{d.name}</ExternalLink>
                    <span>{d.scope}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.smallH}>Suchbegriffe</h3>
              <ul className={styles.tags}>
                {SEARCH_TERMS.map((t) => (
                  <li key={t}>„{t}“</li>
                ))}
              </ul>
              <h3 className={styles.smallH}>Klassen</h3>
              <ul className={styles.tags}>
                {['9', '35', '41', '42'].map((c) => (
                  <li key={c}>Klasse {c}</li>
                ))}
              </ul>
            </div>
            <div className={styles.result}>
              <h3 className={styles.smallH}>Ergebnis</h3>
              <p>
                Recherche in EUIPO eSearch, TMview und seeip durchgeführt, Stand {LEGAL_DATE}: <strong>keine identische
                Markeneintragung für „Alps BTE“</strong> in den Klassen 9, 35, 41 und 42 gefunden. Der Madrid Monitor dient
                ergänzend für internationale Registrierungen.
              </p>
              <p>
                „BuildTheEarth“ ist ein Community-Projekt, keine eigene Rechtsform. Eine Markenanmeldung von Alps BTE besteht
                nicht; wir führen keine „®“-Kennzeichnung. Vor einer echten kommerziellen Nutzung aktualisieren wir die
                Recherche (inklusive ähnlicher Zeichen) und lassen sie rechtlich prüfen.
              </p>
            </div>
          </div>

          <h3 className={`${styles.smallH} ${styles.spaced}`}>Abgrenzung – wie wir Konflikte vermeiden</h3>
          <ul className={styles.boundaries}>
            <li>
              <h4>Minecraft / Mojang</h4>
              <p>
                Kein „Minecraft“, „Mojang“ oder „Craft“ in unseren Marken. „Minecraft Java Edition“ nennen wir nur beschreibend,
                um die Kompatibilität anzugeben. Keine Mojang-Logos, -Schriften, -Texturen oder Spieldateien.{' '}
                {DISCLAIMERS.minecraft} Minecraft ist eine Marke von Mojang Synergies AB.
              </p>
            </li>
            <li>
              <h4>BuildTheEarth</h4>
              <p>
                {DISCLAIMERS.bte} BuildTheEarth ist ein Community-Projekt; wir beanspruchen keine Rechte am Namen oder am Logo von
                BuildTheEarth und verwenden dessen Logo nicht.
              </p>
            </li>
            <li>
              <h4>Form- und Bildwahl</h4>
              <p>
                Eigenes, geometrisch reduziertes Signet statt Grasblock oder Spielfigur; keine Nachahmung bekannter Spiele- oder
                Softwarelogos. Eine Form- oder Positionsmarke beanspruchen wir nicht.
              </p>
            </li>
            <li>
              <h4>Farbwahl</h4>
              <p>
                Strenges Schwarz-Weiß-Grau mit einem einzigen roten Akzent – bewusst ohne die grün-braune Farbwelt von
                Minecraft und ohne Anlehnung an Farbkombinationen anderer Gaming-Marken.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------- team */}
      <section id="team" className={`section section--gray ${styles.anchor}`} aria-labelledby="team-h">
        <div className="container">
          <SectionHeading
            eyebrow="Team"
            title="Rollen, keine"
            highlight="Selbstdarstellung."
            id="team-h"
            lead="Hinter Alps BTE steht eine Community. Namentlich nennen wir nur den Obmann als gesetzlichen Vertreter; private Kontaktdaten oder Fotos veröffentlichen wir bewusst nicht."
          />
          <ul className={styles.team}>
            {TEAM.map((t) => (
              <li key={t.role}>
                <Boxes aria-hidden="true" />
                <h3>{t.role}</h3>
                {'who' in t && t.who && <p className={styles.who}>{t.who}</p>}
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.note}>
            Fragen an das Team: <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a> oder über die{' '}
            <Link to="/kontakt">Kontaktseite</Link>.
          </p>
        </div>
      </section>

      {/* --------------------------------------------------- disclaimer + CTA */}
      <section className={styles.final} aria-labelledby="cta-h">
        <HexPattern className={styles.finalHex} cols={6} rows={4} r={50} fade="right" />
        <div className={`container ${styles.finalInner}`}>
          <h2 id="cta-h">
            Bereit für deine <span className="hl">eigenen Alpen?</span>
          </h2>
          <p className="lead">Sieh dir an, was in Terrain steckt – und was nicht. Die Demo ist kostenlos.</p>
          <div className={styles.finalCtas}>
            <Button to="/produkt" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
              Zum Produkt
            </Button>
            <Button to="/preise" size="lg" variant="outline-light">
              Preise ansehen
            </Button>
          </div>
          <p className={styles.disclaimer}>
            {DISCLAIMERS.bte} {DISCLAIMERS.minecraft} Keine der auf dieser Seite gezeigten Marken ist eingetragen.
          </p>
        </div>
      </section>
    </>
  );
}
