import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  LifeBuoy,
  Map as MapIcon,
  Mountain,
  RefreshCw,
  Route as RouteIcon,
  Server,
  Waves,
  X,
} from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { Accordion } from '@/components/Accordion';
import { ExampleImage } from '@/components/ExampleImage';
import { ExternalLink } from '@/components/ExternalLink';
import { YouTubeConsent } from '@/components/YouTubeConsent';
import { DISCLAIMERS, LINKS, PLANS } from '@/data/site';
import styles from './Produkt.module.scss';

const INCLUDED: [string, string][] = [
  ['Installer', 'für Windows, macOS und Linux.'],
  ['Paper-Server', 'vorbereitet und startklar (lädt Paper von der offiziellen Quelle).'],
  ['TerraPlusMinus-Plugin', '(MIT-Lizenz) für die Weltgenerierung.'],
  ['Configs', 'für Terrain, Gebäude, Straßen und Gewässer.'],
  ['Leere Welt', '– keine Builds, nur die Landschaft.'],
  ['API-Key', 'mit Quote und Dashboard.'],
  ['Dokumentation', 'und E-Mail-Support.'],
  ['Lizenz- und Datenquellen-NOTICE', 'mit allen Attributionen.'],
];

const EXCLUDED: [string, string][] = [
  ['Minecraft Java Edition', '– bitte separat bei Mojang/Microsoft kaufen.'],
  ['Mojang-/Microsoft-Account', '– brauchst du selbst.'],
  ['Hosting', '– dein Server läuft bei dir.'],
  ['Community-Builds', '– die Welt ist leer.'],
  ['Rohdaten', '– nur API-Zugang im Rahmen der Lizenz.'],
  ['Bäume', '– in Version 1 deaktiviert.'],
  ['Unbegrenzte API-Nutzung', '– Quoten je Plan.'],
];

const FEATURES = [
  { icon: Mountain, title: 'Terrain', text: '1:1-Höhen aus swissALTI3D, basemap.at und OpenStreetMap.' },
  { icon: Building2, title: 'Gebäude', text: 'Hüllen und Dächer aus swissBUILDINGS3D und dem Generalisierten Dachmodell Wien.' },
  { icon: RouteIcon, title: 'Straßen', text: 'Verkehrsnetz aus swissTLM3D, OpenStreetMap und basemap.at.' },
  { icon: Waves, title: 'Gewässer', text: 'Seen, Flüsse und Seegründe aus swissTLM3D und swissBATHY3D.' },
  {
    icon: MapIcon,
    title: 'Teleport',
    text: (
      <>
        <code>/tpll &lt;lat&gt; &lt;lon&gt;</code> bringt dich zu beliebigen Koordinaten.
      </>
    ),
  },
  { icon: Server, title: 'Lokal', text: 'Paper-Server auf deinem Rechner – keine Cloud, keine Spielerdaten bei uns.' },
  { icon: RefreshCw, title: 'Updates', text: '12 Monate inklusive, danach optional.' },
  { icon: LifeBuoy, title: 'Support', text: 'Per E-Mail; Priority-Support je nach Plan.' },
];

const STEPS = [
  { title: 'Kaufen', text: 'Plan wählen und API-Key erhalten.' },
  { title: 'Installieren', text: 'Installer starten; er prüft Java 21 und lädt Paper und die Plugins.' },
  { title: 'Konfigurieren', text: 'API-Key eingeben, Region und Offset wählen.' },
  {
    title: 'Starten',
    text: (
      <>
        Server starten, mit <code>/tpll</code> an deinen Wunschort springen, Freund:innen einladen.
      </>
    ),
  },
];

const REQUIREMENTS: [string, string, string][] = [
  ['Minecraft', 'Java Edition 1.21.x', 'aktuelle Java Edition'],
  ['Java', '21', '21'],
  ['RAM', '4 GB', '8 GB'],
  ['Speicher', '2 GB frei', '10 GB frei'],
  ['Betriebssystem', 'Windows 10/11, macOS 12+, Linux', 'aktuelle Version'],
  ['Internet', 'für API und Downloads', 'Breitband'],
  ['Bedrock Edition', 'nicht unterstützt', '–'],
];

const IMAGES = [
  { src: '/img/gallery/wien/7.webp', w: 960, h: 540, caption: 'Wien: Schönbrunn', alt: 'Minecraft-Nachbau von Schloss Schönbrunn mit Vorplatz und Blumenbeeten' },
  { src: '/img/gallery/basel/8.webp', w: 960, h: 540, caption: 'Basel: Mittlere Brücke', alt: 'Minecraft-Nachbau der Mittleren Brücke über den Rhein in Basel mit Altstadthäusern' },
  { src: '/img/gallery/schweiz/7.webp', w: 960, h: 568, caption: 'St. Gallen: Stiftsbezirk', alt: 'Minecraft-Nachbau des Stiftsbezirks St. Gallen mit der doppeltürmigen Kathedrale' },
  { src: '/img/gallery/wien/1.webp', w: 960, h: 508, caption: 'Wien: Stephansdom', alt: 'Minecraft-Nachbau des Wiener Stephansdoms mit buntem Ziegeldach, von unten gesehen' },
];

const SOURCES = [
  { name: '© swisstopo', detail: 'swissALTI3D, swissTLM3D, swissBUILDINGS3D 3.0, swissBATHY3D', license: 'OGD swisstopo' },
  { name: '© basemap.at', detail: 'Österreichische Basiskarte', license: 'CC BY 4.0' },
  { name: '© Stadt Wien – data.wien.gv.at', detail: 'Generalisiertes Dachmodell (LOD2.1)', license: 'CC BY 4.0' },
  { name: '© OpenStreetMap contributors', detail: 'Straßen, Wege, Gebäudeumrisse (Fallback)', license: 'ODbL 1.0' },
];

const FAQ = [
  { q: 'Ist die Welt leer?', a: 'Ja. Es sind keine Builds enthalten; die Landschaft entsteht beim Erkunden aus Geodaten.' },
  { q: 'Brauche ich Mods?', a: 'Nein. Ein normaler Minecraft-Java-Client reicht, die Generierung passiert auf dem Server.' },
  { q: 'Kann ich mit Freund:innen spielen?', a: 'Ja – lokal, im LAN oder öffentlich, je nachdem, wie du deinen Server freigibst. Jede Person braucht eine eigene Minecraft-Java-Edition-Lizenz.' },
  { q: 'Welche Minecraft-Version wird unterstützt?', a: 'Minecraft Java Edition 1.21.x. Die genaue Version steht im README des Installers.' },
  { q: 'Wie viel RAM brauche ich?', a: '4 GB sind das Minimum, 8 GB empfehlen wir – besonders, wenn mehrere Personen gleichzeitig spielen.' },
  { q: 'Sind Bäume enthalten?', a: 'Nein. In Version 1 ist die Baumgenerierung deaktiviert, weil die Quellen zu uneinheitlich sind.' },
  { q: 'Kann ich die Welt kommerziell nutzen?', a: 'Je nach Plan: Builder erlaubt kleine kommerzielle Nutzung, Studio und B2B die kommerzielle Nutzung. Demo und World Pack sind für private Zwecke gedacht.' },
  { q: 'Was ist mit den Bildern auf dieser Seite?', a: 'Das sind Beispiele aus dem Alps-BTE-Community-Server. Sie sind nicht im Produkt enthalten.' },
];

export default function Produkt() {
  usePageTitle('Terrain World');
  const world = PLANS.find((p) => p.id === 'world')!;

  return (
    <>
      <PageHero
        title="Dein eigener"
        highlight="Alpen-Server."
        image="/img/home/3.webp"
        lead="Ein Installer, eine leere Welt, ein API-Key. Mehr brauchst du nicht, um Österreich, die Schweiz und Liechtenstein als 1:1-Terrain zu erkunden."
      >
        <div className={styles.heroCtas}>
          <Button to="/preise" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
            World Pack kaufen
          </Button>
          <Button href="#anforderungen" size="lg" variant="outline-light">
            Systemanforderungen
          </Button>
        </div>
        <p className={styles.heroCaption}>
          Alps BTE Terrain World · Kein offizielles Minecraft-Produkt · Hintergrundbild: Beispiel aus dem
          Community-Server, nicht im Produkt enthalten.
        </p>
      </PageHero>

      {/* ---------------------------------------------- included / excluded */}
      <section id="enthalten" className="section" aria-labelledby="enthalten-title">
        <div className="container">
          <SectionHeading
            id="enthalten-title"
            eyebrow="Lieferumfang"
            title="Was du bekommst –"
            highlight="und was nicht."
            lead="Damit du keine falschen Erwartungen hast: Terrain World ist die technische Grundlage für deinen eigenen Alpen-Server. Die Welt ist leer – keine Builds enthalten."
          />
          <div className={styles.columns}>
            <div className={styles.col}>
              <h3>
                <Check aria-hidden="true" className={styles.yes} /> Im World Pack enthalten
              </h3>
              <ul>
                {INCLUDED.map(([b, t]) => (
                  <li key={b}>
                    <Check aria-hidden="true" className={styles.yes} />
                    <span>
                      <strong>{b}</strong> {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${styles.col} ${styles.colNo}`}>
              <h3>
                <X aria-hidden="true" className={styles.no} /> Nicht enthalten
              </h3>
              <ul>
                {EXCLUDED.map(([b, t]) => (
                  <li key={b}>
                    <X aria-hidden="true" className={styles.no} />
                    <span>
                      <strong>{b}</strong> {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- features */}
      <section className="section section--gray" aria-labelledby="features-title">
        <div className="container">
          <SectionHeading id="features-title" eyebrow="Features im Detail" title="Was die" highlight="Welt kann." />
          <ul className={styles.features}>
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------ installation */}
      <section id="installation" className="section" aria-labelledby="install-title">
        <div className="container">
          <SectionHeading id="install-title" eyebrow="So funktioniert die Installation" title="In vier" highlight="Schritten." />
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className={styles.stepNum} aria-hidden="true">
                  {i + 1}
                </span>
                <h3>
                  <span className="visually-hidden">Schritt {i + 1}: </span>
                  {s.title}
                </h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.notice} role="note">
            <AlertTriangle aria-hidden="true" />
            <p>
              <strong>Wichtig:</strong> Der Installer akzeptiert die Minecraft-EULA nicht automatisch – du musst sie
              selbst bestätigen. Der Installer lädt keine Minecraft-Gamefiles; er nutzt die offiziellen Paper-Quellen.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ requirements */}
      <section id="anforderungen" className="section section--gray" aria-labelledby="anforderungen-title">
        <div className="container container--narrow">
          <SectionHeading id="anforderungen-title" eyebrow="Systemanforderungen" title="Was dein" highlight="Rechner braucht." />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Systemanforderungen">
            <table className="table">
              <caption>Systemanforderungen für Alps BTE Terrain World</caption>
              <thead>
                <tr>
                  <th scope="col">Anforderung</th>
                  <th scope="col">Minimum</th>
                  <th scope="col">Empfohlen</th>
                </tr>
              </thead>
              <tbody>
                {REQUIREMENTS.map(([k, min, rec]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{min}</td>
                    <td>{rec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.small}>
            Die Welt wächst mit der Erkundung – je mehr Regionen du besuchst, desto mehr Speicher belegt sie.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------- video */}
      <section id="video" className="section" aria-labelledby="video-title">
        <div className="container">
          <SectionHeading
            id="video-title"
            eyebrow="Video & Beispiele"
            title="So sieht"
            highlight="es aus."
            lead="Das Video wird erst nach deinem Klick von YouTube geladen. Die Bilder darunter zeigen Bauwerke aus dem Alps-BTE-Community-Server – sie sind nicht im Produkt enthalten."
          />
          <div className={styles.video}>
            <YouTubeConsent src={LINKS.youtubeEmbed} title="Alps BTE – Tutorial-Video auf YouTube" />
            <details className={styles.transcript}>
              <summary>Videobeschreibung und Untertitel</summary>
              <div>
                <p>
                  Das eingebettete Video ist ein Tutorial-Video vom YouTube-Kanal von Alps BTE. Es zeigt Aufnahmen aus
                  dem Alps-BTE-Projekt in Minecraft Java Edition. Die darin gezeigten Bauwerke sind Community-Builds und
                  nicht Teil von Terrain World.
                </p>
                <p>
                  Ein geprüftes Wort-für-Wort-Transkript liegt noch nicht vor. Untertitel kannst du im YouTube-Player
                  über die Schaltfläche „Untertitel (CC)“ einblenden; das Video wird mit aktivierten Untertiteln
                  geladen, sofern YouTube welche bereitstellt. Alternativ:{' '}
                  <ExternalLink href={LINKS.youtubeWatch}>Video direkt auf YouTube ansehen</ExternalLink>.
                </p>
              </div>
            </details>
          </div>
          <ul className={styles.gallery}>
            {IMAGES.map((img) => (
              <li key={img.src}>
                <ExampleImage src={img.src} alt={img.alt} caption={img.caption} width={img.w} height={img.h} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ----------------------------------------------------------- sources */}
      <section className="section section--gray" aria-labelledby="sources-title">
        <div className={`container ${styles.split}`}>
          <div>
            <SectionHeading
              id="sources-title"
              eyebrow="Datenquellen"
              title="Transparente"
              highlight="Daten."
              lead="Terrain World nutzt ausschließlich dokumentierte Quellen. Die vollständige Liste inklusive Lizenzen und Attributionen findest du auf der Datenquellen-Seite."
            />
            <Button to="/quellen" variant="dark" iconRight={<ArrowRight aria-hidden="true" />}>
              Datenquellen & Lizenzen
            </Button>
          </div>
          <div>
            <ul className={styles.sources}>
              {SOURCES.map((s) => (
                <li key={s.name}>
                  <strong>{s.name}</strong>
                  <span>{s.detail}</span>
                  <span className={styles.license}>{s.license}</span>
                </li>
              ))}
            </ul>
            <p className={styles.small}>
              Daten für die Weltgenerierung verändert. Aus OpenStreetMap abgeleitete Daten unterliegen der ODbL 1.0
              (Share-Alike). Du erwirbst keine exklusiven Rechte an den Geodaten.
            </p>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- CTA */}
      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2 id="cta-title">
              Bereit für deinen <span className="hl">Alpen-Server?</span>
            </h2>
            <p>
              {world.name} für {world.priceLabel} einmalig – inklusive Installer, leerer Welt, 12 Monaten API-Zugang
              und Updates. Oder starte mit der kostenlosen Demo.
            </p>
          </div>
          <div className={styles.ctaBtns}>
            <Button to="/checkout?plan=world" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
              {world.name} kaufen
            </Button>
            <Button to="/preise" size="lg" variant="outline-light">
              Alle Preise vergleichen
            </Button>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className={`container ${styles.split}`}>
          <div>
            <SectionHeading id="faq-title" eyebrow="FAQ" title="Fragen zum" highlight="Produkt." />
            <p className={styles.small}>
              Mehr Antworten zu Recht, Technik und Bestellung in den <Link to="/faq">häufigen Fragen</Link>.
            </p>
          </div>
          <Accordion items={FAQ} />
        </div>
      </section>

      {/* -------------------------------------------------------- disclaimer */}
      <section className="section section--gray" aria-labelledby="disclaimer-title">
        <div className="container container--narrow">
          <div className={styles.disclaimer}>
            <h2 id="disclaimer-title">Rechtliche Hinweise zum Produkt</h2>
            <ul>
              <li>
                {DISCLAIMERS.minecraft} Minecraft ist eine Marke von Mojang Synergies AB.
              </li>
              <li>{DISCLAIMERS.bte}</li>
              <li>
                Die Welt enthält keine Builds aus dem Alps-BTE-Community-Server. Abgebildete Bauwerke sind Beispiele
                und nicht Teil des Produkts.
              </li>
              <li>
                Terrain World enthält keine Minecraft-Gamefiles. Für den Betrieb ist eine eigene, separat bei
                Mojang/Microsoft gekaufte Lizenz für Minecraft Java Edition erforderlich.
              </li>
            </ul>
            <p>
              Nutzungsrechte, Widerruf und Haftung regeln die <Link to="/lizenz">Lizenz- und Nutzungsbedingungen</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
