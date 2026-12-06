import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  Building2,
  Check,
  ChevronDown,
  CreditCard,
  Database,
  Download,
  Info,
  Map as MapIcon,
  Mountain,
  Navigation,
  Server,
  Users,
  Waves,
  Route as RouteIcon,
  Expand,
} from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { Button } from '@/components/Button';
import { HexPattern } from '@/components/HexPattern';
import { SectionHeading } from '@/components/SectionHeading';
import { Accordion } from '@/components/Accordion';
import { Lightbox, type LightboxItem } from '@/components/Lightbox';
import { DISCLAIMERS, PLANS, type PlanId } from '@/data/site';
import styles from './Home.module.scss';

const BADGES = ['Open Data', 'Lokal auf deinem Server', 'Open Source', 'Community seit 2020'];

const PILLARS = [
  {
    icon: Download,
    title: 'Terrain World',
    text: 'Der Installer richtet deinen lokalen Paper-Server ein, inklusive TerraPlusMinus, Configs und leerer Welt. Du brauchst nur Java und einen API-Key.',
    link: { to: '/produkt', label: 'Zum Produkt' },
  },
  {
    icon: Database,
    title: 'Terrain API',
    text: 'Die API liefert Terrain, Gebäudehüllen, Straßen und Seegründe aus amtlichen und offenen Geodaten. Du steuerst, welche Region dein Server generiert.',
    link: { to: '/api', label: 'Zur API-Dokumentation' },
  },
  {
    icon: Users,
    title: 'Alps BTE Community',
    text: 'Seit 2020 bauen wir die Alpen in Minecraft nach. Mit Terrain finanziert sich die Infrastruktur – und du bekommst die Technik, die wir selbst täglich nutzen.',
    link: { to: '/ueber-uns', label: 'Über Alps BTE' },
  },
];

const STEPS = [
  {
    icon: CreditCard,
    title: 'Plan wählen',
    text: 'Wähle das World Pack oder ein API-Abo. Du erhältst deinen API-Key und den Download-Link.',
  },
  {
    icon: Download,
    title: 'Installer starten',
    text: 'Der Installer prüft Java, lädt Paper und die Plugins von offiziellen Quellen und fragt nach deinem API-Key.',
  },
  {
    icon: Navigation,
    title: 'Welt erkunden',
    text: (
      <>
        Starte den Server, teleportiere dich mit <code>/tpll</code> an deinen Wunschort und erkunde die Alpen.
      </>
    ),
  },
];

const FEATURES = [
  { icon: Mountain, title: '1:1-Terrain', text: 'Gelände aus swissALTI3D, basemap.at und OpenStreetMap – im Maßstab 1:1.' },
  { icon: Building2, title: 'Gebäudehüllen', text: 'Dächer und Volumen aus swissBUILDINGS3D und dem Generalisierten Dachmodell Wien.' },
  { icon: RouteIcon, title: 'Straßen & Wege', text: 'Verkehrsnetz aus swissTLM3D, OpenStreetMap und basemap.at.' },
  { icon: Waves, title: 'Gewässer & Seegründe', text: 'Seen und Flüsse inklusive Bathymetrie aus swissBATHY3D.' },
  {
    icon: MapIcon,
    title: 'Koordinaten-Teleport',
    text: (
      <>
        <code>/tpll</code> bringt dich an jeden Punkt in Österreich, der Schweiz und Liechtenstein.
      </>
    ),
  },
  { icon: Server, title: 'Lokaler Server', text: 'Deine Welt, deine Regeln, deine Daten – der Server läuft bei dir, nicht bei uns.' },
];

interface GalleryItem {
  src: string;
  w: number;
  h: number;
  place: string;
  alt: string;
}
const GALLERY: GalleryItem[] = [
  { src: '/img/gallery/wien/0.webp', w: 960, h: 508, place: 'Wien: Rathaus', alt: 'Minecraft-Nachbau des Wiener Rathauses mit seinen gotischen Türmen' },
  { src: '/img/gallery/luzern/3.webp', w: 929, h: 528, place: 'Luzern: Kapellbrücke', alt: 'Minecraft-Nachbau der Kapellbrücke mit Wasserturm in Luzern' },
  { src: '/img/gallery/salzburg/0.webp', w: 960, h: 540, place: 'Salzburg: Festung Hohensalzburg', alt: 'Minecraft-Nachbau der Salzburger Altstadt mit der Festung Hohensalzburg auf dem Hügel' },
  { src: '/img/gallery/schweiz/1.webp', w: 760, h: 426, place: 'Schweiz: Berner Münster', alt: 'Minecraft-Nachbau des Berner Münsters vor einem Sonnenuntergang' },
  { src: '/img/gallery/graz/1.webp', w: 1024, h: 576, place: 'Graz: Hauptplatz', alt: 'Minecraft-Nachbau eines Grazer Altstadtviertels mit Turm aus der Vogelperspektive' },
  { src: '/img/gallery/oesterreich/1.webp', w: 960, h: 508, place: 'Österreich: Hallstatt', alt: 'Minecraft-Nachbau von Hallstatt am Seeufer' },
];
const LIGHTBOX: LightboxItem[] = GALLERY.map((g) => ({
  src: g.src,
  caption: `${g.place} – ${g.alt}. Beispiel aus dem Alps-BTE-Community-Server, nicht im Produkt enthalten.`,
}));

const SOURCES = [
  { name: 'swisstopo', text: 'swissALTI3D, swissTLM3D, swissBUILDINGS3D, swissBATHY3D', license: 'OGD swisstopo' },
  { name: 'basemap.at', text: 'Österreichische Basiskarte', license: 'CC BY 4.0' },
  { name: 'Stadt Wien – data.wien.gv.at', text: 'Generalisiertes Dachmodell (LOD2.1)', license: 'CC BY 4.0' },
  { name: 'OpenStreetMap', text: 'Fallback für Straßen und Gebäudeumrisse', license: 'ODbL 1.0' },
];

const TEASER_PLANS: { id: PlanId; tagline: string; points: string[]; highlight?: boolean }[] = [
  {
    id: 'demo',
    tagline: 'Zum Testen, begrenzte Region.',
    points: ['Begrenzte Region (z. B. Wien 10 × 10 km)', '1.000 API-Requests pro Monat', 'Keine kommerzielle Nutzung'],
  },
  {
    id: 'world',
    tagline: 'Installer + 12 Monate API.',
    points: ['Installer und leere Welt', '12 Monate Explorer-API (5 GB/Monat)', '12 Monate Updates, E-Mail-Support'],
    highlight: true,
  },
  {
    id: 'builder',
    tagline: 'Für kleine Communities.',
    points: ['Bis zu 3 Server, 25 GB/Monat', 'Priority-Support', 'Kleine kommerzielle Nutzung'],
  },
];

const FAQ = [
  {
    q: 'Brauche ich Minecraft Java Edition?',
    a: 'Ja. Das Spiel ist nicht enthalten und muss separat bei Mojang/Microsoft gekauft werden. Die Bedrock Edition wird nicht unterstützt.',
  },
  {
    q: 'Ist die Welt leer?',
    a: 'Ja. Es sind keine Builds enthalten – auch nicht die Bauwerke aus dem Alps-BTE-Community-Server. Die Landschaft mit Gelände, Gebäudehüllen, Straßen und Gewässern wird beim Erkunden aus Geodaten generiert.',
  },
  {
    q: 'Welche Datenquellen werden verwendet?',
    a: 'swisstopo (swissALTI3D, swissTLM3D, swissBUILDINGS3D, swissBATHY3D), basemap.at, das Generalisierte Dachmodell der Stadt Wien und OpenStreetMap. Alle Quellen und Lizenzen findest du auf der Seite „Datenquellen“.',
  },
  {
    q: 'Sind Bäume enthalten?',
    a: 'Nein. In Version 1 ist die Baumgenerierung deaktiviert, weil die Daten aus zu vielen unterschiedlichen Quellen kämen. Lieber sauber als schnell.',
  },
  {
    q: 'Kann ich die Welt kommerziell nutzen?',
    a: 'Das hängt vom Plan ab: Demo und World Pack sind für private Nutzung gedacht, Builder erlaubt kleine kommerzielle Nutzung, Studio und B2B die kommerzielle Nutzung. Details stehen in den Lizenzbedingungen.',
  },
];

export default function Home() {
  usePageTitle(undefined);
  const [lb, setLb] = useState<number | null>(null);

  return (
    <>
      {/* ---------------------------------------------------------------- hero */}
      <section className={styles.hero} aria-labelledby="home-title">
        <img
          className={styles.heroImg}
          src="/img/home/hero.webp"
          width={1920}
          height={1080}
          alt="Minecraft-Nachbau einer Alpenstadt bei tiefstehender Sonne – Beispiel aus dem Alps-BTE-Community-Server"
          fetchPriority="high"
        />
        <div className={styles.heroShade} />
        <HexPattern className={styles.heroHex} cols={5} rows={5} r={60} fade="left" />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.heroEyebrow}>Open Data · Minecraft Java Edition · Lokaler Server</span>
          <h1 id="home-title">
            Die echten Alpen.
            <br />
            <span className="hl">In deiner Welt.</span>
          </h1>
          <p className={styles.heroLead}>
            Generiere Österreich, die Schweiz und Liechtenstein 1:1 aus offenen Geodaten – auf deinem eigenen
            Minecraft-Server. Ohne jahrelanges Bauen. Mit einem API-Key.
          </p>
          <div className={styles.heroCtas}>
            <Button to="/produkt" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
              World Pack ansehen
            </Button>
            <Button to="/checkout?plan=demo" size="lg" variant="outline-light">
              Demo testen
            </Button>
          </div>
          <ul className={styles.badges} aria-label="Merkmale">
            {BADGES.map((b) => (
              <li key={b}>
                <Check aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.heroCaption}>
          <Info aria-hidden="true" />
          Bild: Beispielhafte Bauwerke aus dem Alps-BTE-Community-Server – nicht im Produkt enthalten.
        </p>
        <button
          type="button"
          className={styles.scrollCue}
          aria-label="Weiter zu „Was ist Alps BTE Terrain?“"
          onClick={() => document.getElementById('produkt')?.scrollIntoView()}
        >
          <ChevronDown aria-hidden="true" />
        </button>
      </section>

      {/* ------------------------------------------------------------- pillars */}
      <section id="produkt" className="section" aria-labelledby="pillars-title">
        <div className="container">
          <SectionHeading
            id="pillars-title"
            eyebrow="Das Produkt"
            title="Drei Bausteine."
            highlight="Eine echte Welt."
          />
          <ul className={styles.pillars}>
            {PILLARS.map(({ icon: Icon, title, text, link }) => (
              <li key={title} className={styles.pillar}>
                <Icon aria-hidden="true" className={styles.icon} />
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to={link.to} className={styles.more}>
                  {link.label} <ArrowRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.emptyNote} role="note">
            <Box aria-hidden="true" />
            <p>
              <strong>Die Welt ist leer – keine Builds enthalten.</strong> Du bekommst die Landschaft, nicht die
              Bauwerke: Gelände, Gebäudehüllen, Straßen und Gewässer entstehen aus Geodaten. Die Bauwerke auf dieser
              Website stammen aus dem Alps-BTE-Community-Server und sind nicht im World Pack enthalten.
            </p>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- steps */}
      <section className="section section--gray" aria-labelledby="steps-title">
        <div className="container">
          <SectionHeading id="steps-title" eyebrow="In drei Schritten" title="Von der Bestellung" highlight="zum ersten Block." />
          <ol className={styles.steps}>
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={styles.step}>
                <span className={styles.stepNum} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Icon aria-hidden="true" className={styles.icon} />
                <h3>
                  <span className="visually-hidden">Schritt {i + 1}: </span>
                  {title}
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------ features */}
      <section className="section" aria-labelledby="features-title">
        <div className="container">
          <SectionHeading id="features-title" eyebrow="Was drin ist" title="Echte Geodaten." highlight="Keine Handarbeit." />
          <ul className={styles.features}>
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden="true" className={styles.icon} />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.treeNote}>
            <Info aria-hidden="true" />
            <span>
              <strong>Hinweis:</strong> Bäume sind in Version 1 deaktiviert, weil sie aus zu vielen unterschiedlichen
              Quellen kämen. Lieber sauber als schnell.
            </span>
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------- gallery */}
      <section className="section section--gray" aria-labelledby="gallery-title">
        <div className="container">
          <div className={styles.rowHead}>
            <SectionHeading
              id="gallery-title"
              eyebrow="Beispielwelten"
              title="So sieht es aus, wenn Daten"
              highlight="zu Blöcken werden."
              lead="Die folgenden Bauwerke stammen aus dem Alps-BTE-Community-Server. Sie zeigen, was auf dieser Technologie möglich ist – gehören aber nicht zum World Pack. Die Terrain-Welt selbst ist leer und wird aus Geodaten generiert."
            />
            <Button to="/produkt" variant="ghost" iconRight={<ArrowRight aria-hidden="true" />}>
              Mehr zum Produkt
            </Button>
          </div>
          <ul className={styles.gallery}>
            {GALLERY.map((g, i) => (
              <li key={g.src}>
                <figure>
                  <button
                    type="button"
                    className={styles.thumb}
                    onClick={() => setLb(i)}
                    aria-haspopup="dialog"
                  >
                    <img src={g.src} width={g.w} height={g.h} alt={g.alt} loading="lazy" decoding="async" />
                    <span className={styles.tag} aria-hidden="true">
                      Community-Build
                    </span>
                    <Expand aria-hidden="true" className={styles.expand} />
                    <span className="visually-hidden">{g.place} vergrößern</span>
                  </button>
                  <figcaption>
                    <strong>{g.place}</strong> · Beispiel aus dem Community-Server – nicht im Produkt enthalten.
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className={styles.galleryNote}>{DISCLAIMERS.build} © Alps BTE</p>
          <Lightbox items={LIGHTBOX} index={lb} onChange={setLb} />
        </div>
      </section>

      {/* ------------------------------------------------------------- sources */}
      <section className="section" aria-labelledby="sources-title">
        <div className={`container ${styles.sources}`}>
          <div>
            <SectionHeading
              id="sources-title"
              eyebrow="Transparent"
              title="Woher die"
              highlight="Daten kommen."
              lead="Wir verwenden amtliche und offene Geodaten. Jede Quelle ist dokumentiert, jede Lizenz nachvollziehbar."
            />
            <Button to="/quellen" variant="dark" iconRight={<ArrowRight aria-hidden="true" />}>
              Alle Datenquellen & Lizenzen
            </Button>
          </div>
          <div>
            <ul className={styles.sourceList}>
              {SOURCES.map((s) => (
                <li key={s.name}>
                  <span className={styles.sourceName}>{s.name}</span>
                  <span>{s.text}</span>
                  <span className={styles.license}>{s.license}</span>
                </li>
              ))}
            </ul>
            <p className={styles.attribution}>
              <strong>Attribution:</strong> {DISCLAIMERS.geodata}. Daten für die Weltgenerierung verändert.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- pricing */}
      <section className="section section--gray" aria-labelledby="pricing-title">
        <div className="container">
          <div className={styles.rowHead}>
            <SectionHeading id="pricing-title" eyebrow="Fair & transparent" title="Einmal kaufen." highlight="Oder monatlich starten." />
            <Button to="/preise" variant="ghost" iconRight={<ArrowRight aria-hidden="true" />}>
              Alle Preise
            </Button>
          </div>
          <ul className={styles.plans}>
            {TEASER_PLANS.map((tp) => {
              const plan = PLANS.find((p) => p.id === tp.id)!;
              const once = plan.interval === 'einmalig';
              return (
                <li key={tp.id} className={`${styles.plan} ${tp.highlight ? styles.planHl : ''}`}>
                  {tp.highlight && <span className={styles.planBadge}>Empfohlen</span>}
                  <h3>{plan.name}</h3>
                  <p className={styles.price}>
                    <span className={styles.amount}>{plan.priceLabel}</span>
                    <span className={styles.interval}>{once ? 'einmalig' : '/ Monat'}</span>
                  </p>
                  <p className={styles.tagline}>{tp.tagline}</p>
                  <ul className={styles.planPoints}>
                    {tp.points.map((pt) => (
                      <li key={pt}>
                        <Check aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Button
                    to={`/checkout?plan=${plan.id}`}
                    variant={tp.highlight ? 'primary' : 'outline'}
                    className={styles.planCta}
                  >
                    {plan.price === 0 ? 'Demo starten' : `${plan.name} wählen`}
                    <span className="visually-hidden"> (Demo-Checkout)</span>
                  </Button>
                </li>
              );
            })}
          </ul>
          <p className={styles.priceNote}>
            Alle Preise inkl. 20 % USt. Abos monatlich kündbar zum Ende des Abrechnungszeitraums. Demo-Preise –{' '}
            <Link to="/preise">alle Pläne und Details im Vergleich</Link>.
          </p>
        </div>
      </section>

      {/* ----------------------------------------------------------------- faq */}
      <section className="section" aria-labelledby="faq-title">
        <div className={`container ${styles.faq}`}>
          <div>
            <SectionHeading id="faq-title" eyebrow="FAQ" title="Häufige" highlight="Fragen." />
            <Button to="/faq" variant="dark" iconRight={<ArrowRight aria-hidden="true" />}>
              Alle Fragen
            </Button>
          </div>
          <Accordion items={FAQ} />
        </div>
      </section>

      {/* --------------------------------------------------------------- final */}
      <section className={styles.final} aria-labelledby="final-title">
        <img src="/img/home/3.webp" alt="" loading="lazy" className={styles.finalImg} />
        <HexPattern className={styles.finalHex} cols={6} rows={4} r={50} fade="right" />
        <div className={`container ${styles.finalInner}`}>
          <h2 id="final-title">
            Bereit für die
            <br />
            <span className="hl">echten Alpen?</span>
          </h2>
          <p className="lead">Starte mit dem World Pack oder teste die Demo. Bei Fragen: schreib uns.</p>
          <div className={styles.finalCtas}>
            <Button to="/preise" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
              World Pack kaufen
            </Button>
            <Button to="/kontakt" size="lg" variant="light">
              Fragen? Kontakt
            </Button>
          </div>
          <p className={styles.finalCaption}>Hintergrund: Beispiel aus dem Community-Server – nicht im Produkt enthalten.</p>
        </div>
      </section>
    </>
  );
}
