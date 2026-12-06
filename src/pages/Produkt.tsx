import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { ExampleImage } from '@/components/ExampleImage';
import { ExternalLink } from '@/components/ExternalLink';
import { YouTubeConsent } from '@/components/YouTubeConsent';
import { DISCLAIMERS, LINKS, PLANS } from '@/data/site';
import styles from './Produkt.module.scss';

const INCLUDED = [
  'Installer für Windows, macOS und Linux',
  'Paper-Server, vorbereitet (lädt Paper von der offiziellen Quelle)',
  'TerraPlusMinus-Plugin (MIT-Lizenz) und Configs',
  'Leere Welt – keine Builds, nur die Landschaft',
  'API-Key mit Quote (12 Monate Explorer-API)',
  'Dokumentation, 12 Monate Updates und E-Mail-Support',
  'NOTICE-Datei mit allen Lizenzen und Attributionen',
];

const EXCLUDED = [
  'Minecraft Java Edition (separat bei Mojang/Microsoft kaufen)',
  'Hosting – der Server läuft bei dir',
  'Community-Builds – die Welt ist leer',
  'Rohdaten – nur API-Zugang im Rahmen der Lizenz',
  'Bäume – in Version 1 deaktiviert',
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
  { src: '/img/gallery/wien/7.webp', w: 960, h: 540, caption: 'Schloss Schönbrunn', alt: 'Minecraft-Nachbau von Schloss Schönbrunn mit Vorplatz und Blumenbeeten' },
  { src: '/img/gallery/luzern/3.webp', w: 929, h: 528, caption: 'Kapellbrücke Luzern', alt: 'Minecraft-Nachbau der Kapellbrücke mit Wasserturm in Luzern' },
];

export default function Produkt() {
  usePageTitle('Terrain World');
  const world = PLANS.find((p) => p.id === 'world')!;

  return (
    <>
      <PageHero
        title="Terrain"
        highlight="World."
        lead="Ein Installer, eine leere Welt und ein API-Key: Österreich, die Schweiz und Liechtenstein als 1:1-Terrain auf deinem eigenen Minecraft-Server."
      />

      <section className="section" aria-labelledby="umfang-title">
        <div className="container">
          <SectionHeading id="umfang-title" title="Lieferumfang" highlight="und was nicht dabei ist." />
          <div className={styles.columns}>
            <div>
              <h3>Enthalten</h3>
              <ul className={styles.list}>
                {INCLUDED.map((t) => (
                  <li key={t}>
                    <Check aria-hidden="true" className={styles.yes} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Nicht enthalten</h3>
              <ul className={styles.list}>
                {EXCLUDED.map((t) => (
                  <li key={t}>
                    <X aria-hidden="true" className={styles.no} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--gray" aria-labelledby="anforderungen-title">
        <div className="container container--narrow">
          <SectionHeading id="anforderungen-title" eyebrow="Systemanforderungen" title="Was dein Rechner" highlight="braucht." />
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
        </div>
      </section>

      <section className="section" aria-labelledby="video-title">
        <div className="container">
          <SectionHeading id="video-title" title="Video &" highlight="Beispiele" />
          <div className={styles.video}>
            <YouTubeConsent src={LINKS.youtubeEmbed} title="Alps BTE – Tutorial-Video auf YouTube" />
            <details className={styles.details}>
              <summary>Videobeschreibung</summary>
              <p>
                Tutorial-Video vom YouTube-Kanal von Alps BTE mit Aufnahmen aus Minecraft Java Edition. Die gezeigten
                Bauwerke sind Community-Builds und nicht Teil von Terrain World. Untertitel kannst du im Player über
                „Untertitel (CC)“ einblenden, sofern YouTube welche bereitstellt.{' '}
                <ExternalLink href={LINKS.youtubeWatch}>Video auf YouTube ansehen</ExternalLink>
              </p>
            </details>
          </div>
          <ul className={styles.gallery}>
            {IMAGES.map((img) => (
              <li key={img.src}>
                <ExampleImage src={img.src} alt={img.alt} caption={img.caption} width={img.w} height={img.h} />
              </li>
            ))}
          </ul>
          <p className={styles.disclaimer}>
            <strong>Hinweis:</strong> Für den Betrieb brauchst du eine eigene, separat bei Mojang/Microsoft gekaufte
            Minecraft Java Edition. Terrain World enthält keine Minecraft-Gamefiles und keine Builds; der Installer
            akzeptiert die Minecraft-EULA nicht für dich. {DISCLAIMERS.minecraft} Nutzungsrechte und Haftung regeln die{' '}
            <Link to="/lizenz">Lizenzbedingungen</Link>.
          </p>
        </div>
      </section>

      <section className="section section--gray" aria-labelledby="cta-title">
        <div className={`container ${styles.cta}`}>
          <div>
            <h2 id="cta-title">
              {world.name} für <span className="hl">{world.priceLabel}</span>
            </h2>
            <p>Einmalig, inkl. 12 Monate API-Zugang und Updates. Oder starte mit der kostenlosen Demo.</p>
          </div>
          <Button to="/preise" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
            Zu den Preisen
          </Button>
        </div>
      </section>
    </>
  );
}
