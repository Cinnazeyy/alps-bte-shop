import { Link } from 'react-router-dom';
import { ArrowRight, Database, Download, Info, Map as MapIcon } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { asset } from '@/lib/asset';
import { Button } from '@/components/Button';
import { SectionHeading } from '@/components/SectionHeading';
import { ExampleImage } from '@/components/ExampleImage';
import { DISCLAIMERS } from '@/data/site';
import styles from './Home.module.scss';

const CARDS = [
  {
    icon: Download,
    title: 'Lokaler Server',
    text: 'Installer für einen lokalen Paper-Server mit TerraPlusMinus, Configs und einer leeren Welt.',
    link: { to: '/produkt', label: 'Zum Produkt' },
  },
  {
    icon: Database,
    title: 'Terrain API',
    text: 'Liefert Terrain, Gebäudehüllen, Straßen und Seegründe für Österreich, die Schweiz und Liechtenstein.',
    link: { to: '/api', label: 'Zur API-Dokumentation' },
  },
  {
    icon: MapIcon,
    title: 'Open Data',
    text: 'Grundlage sind amtliche und offene Geodaten (swisstopo, basemap.at, Stadt Wien, OpenStreetMap).',
    link: { to: '/quellen', label: 'Zu den Datenquellen' },
  },
];

const IMAGES = [
  { src: asset('/img/gallery/wien/0.webp'), w: 960, h: 508, caption: 'Wiener Rathaus', alt: 'Minecraft-Nachbau des Wiener Rathauses mit seinen gotischen Türmen' },
  { src: asset('/img/gallery/luzern/3.webp'), w: 929, h: 528, caption: 'Kapellbrücke Luzern', alt: 'Minecraft-Nachbau der Kapellbrücke mit Wasserturm in Luzern' },
  { src: asset('/img/gallery/oesterreich/1.webp'), w: 960, h: 508, caption: 'Hallstatt', alt: 'Minecraft-Nachbau von Hallstatt am Seeufer' },
];

export default function Home() {
  usePageTitle(undefined);

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-title">
        <img
          className={styles.heroImg}
          src={asset('/img/terrain/doldenhorn.webp')}
          width={1920}
          height={1080}
          alt="Mit Alps BTE Terrain generiertes Gelände des Doldenhorns in den Berner Alpen: steile Felswände, Schneefelder und grüne Hänge in Minecraft"
          fetchPriority="high"
        />
        <div className={styles.heroShade} />
        <div className={`container ${styles.heroInner}`}>
          <h1 id="home-title">
            Unsere Länder. <span className="hl">Block für Block.</span>
          </h1>
          <p className={styles.heroLead}>
            Österreich, die Schweiz und Liechtenstein – im Maßstab 1:1 aus offenen Geodaten, auf deinem eigenen
            Minecraft-Server.
          </p>
          <div className={styles.heroCtas}>
            <Button to="/produkt" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
              Produkt ansehen
            </Button>
            <Button to="/checkout" size="lg" variant="outline-light">
              Jetzt kaufen für 15 €
            </Button>
          </div>
          <p className={styles.heroCaption}>
            <Info aria-hidden="true" />
            Bild: Doldenhorn (Schweiz) – Gelände generiert mit Alps BTE Terrain, ohne Bauwerke.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="was-title">
        <div className="container">
          <SectionHeading id="was-title" title="Was ist" highlight="Alps BTE Terrain?" />
          <ul className={styles.cards}>
            {CARDS.map(({ icon: Icon, title, text, link }) => (
              <li key={title} className={styles.card}>
                <Icon aria-hidden="true" className={styles.icon} />
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <p className={styles.note}>
            <strong>Die Welt ist leer: keine Builds enthalten.</strong> Gelände, Gebäudehüllen, Straßen und Gewässer
            entstehen aus Geodaten. {DISCLAIMERS.minecraft}
          </p>

          <h3 className={styles.examplesTitle}>Beispiele aus der Community</h3>
          <ul className={styles.examples}>
            {IMAGES.map((img) => (
              <li key={img.src}>
                <ExampleImage src={img.src} alt={img.alt} caption={img.caption} width={img.w} height={img.h} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
