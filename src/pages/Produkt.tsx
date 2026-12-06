import { Link } from 'react-router-dom';
import { ArrowRight, Check, X } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { asset } from '@/lib/asset';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { DISCLAIMERS, PRODUCT, eur } from '@/data/site';
import styles from './Produkt.module.scss';

const INCLUDED = [
  'Installer für Windows, macOS und Linux',
  'Paper-Server, vorbereitet (lädt Paper von der offiziellen Quelle)',
  'TerraPlusMinus-Plugin (MIT-Lizenz) und Configs',
  'Leere Welt: keine Builds, nur die Landschaft',
  `Persönlicher API-Key mit Fair-Use-Kontingent, solange das Angebot besteht (${PRODUCT.fairUse})`,
  'Dokumentation, 12 Monate Updates und E-Mail-Support',
  'NOTICE-Datei mit allen Lizenzen und Attributionen',
];

const EXCLUDED = [
  'Minecraft Java Edition (separat bei Mojang/Microsoft kaufen)',
  'Hosting (der Server läuft bei dir)',
  'Community-Builds (die Welt ist leer)',
  'Rohdaten (nur API-Zugang im Rahmen der Lizenz)',
];

const REQUIREMENTS: [string, string, string][] = [
  ['Minecraft', 'Java Edition 1.21.x', 'aktuelle Java Edition'],
  ['Java', '21', '21'],
  ['RAM', '4 GB', '8 GB'],
  ['Speicher', '2 GB frei', '10 GB frei'],
  ['Betriebssystem', 'Windows 10/11, macOS 12+, Linux', 'aktuelle Version'],
  ['Internet', 'für API und Downloads', 'Breitband'],
  ['Bedrock Edition', 'nicht unterstützt', 'keine'],
];

const IMAGES = [
  { src: asset('/img/terrain/kranzberg.webp'), w: 1280, h: 720, caption: 'Kranzberg (Schweiz)', alt: 'Generiertes Hochgebirgsgelände am Kranzberg mit Gipfeln im Gegenlicht' },
  { src: asset('/img/terrain/vaduz1.webp'), w: 1280, h: 682, caption: 'Vaduz (Liechtenstein)', alt: 'Generierte Gebäudehüllen und Straßen von Vaduz in Minecraft, dahinter ein bewaldeter Berg' },
  { src: asset('/img/terrain/wald3.webp'), w: 1280, h: 673, caption: 'Bewaldeter Hang', alt: 'Generierter bewaldeter Berghang mit Wegen in Minecraft' },
  { src: asset('/img/terrain/wald1.webp'), w: 1280, h: 683, caption: 'Waldlichtung mit Bachlauf', alt: 'Luftansicht auf generiertes Gelände mit Wald, Wiese, Weg und Bachlauf in Minecraft' },
];

export default function Produkt() {
  usePageTitle('Produkt & Kauf');

  return (
    <>
      <PageHero
        title="Alps BTE"
        highlight="Terrain."
        lead="Ein Installer, eine leere Welt und ein API-Key: Österreich, die Schweiz und Liechtenstein als 1:1-Terrain auf deinem eigenen Minecraft-Server. Einmalig 15 €."
      >
        <Button to="/checkout" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
          Jetzt kaufen für 15 €
        </Button>
      </PageHero>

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
              <caption>Systemanforderungen für Alps BTE Terrain</caption>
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

      <section className="section" aria-labelledby="examples-title">
        <div className="container">
          <SectionHeading
            id="examples-title"
            title="So sieht deine"
            highlight="Welt aus"
            lead="Screenshots von Gelände, das mit Alps BTE Terrain aus Geodaten generiert wurde. Handgebaute Bauwerke sind nicht enthalten."
          />
          <ul className={styles.gallery}>
            {IMAGES.map((img) => (
              <li key={img.src}>
                <figure className={styles.figure}>
                  <img src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" decoding="async" />
                  <figcaption>
                    <strong>{img.caption}</strong> · Screenshot der generierten Welt, © Alps BTE
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className={styles.disclaimer}>
            <strong>Hinweis:</strong> Für den Betrieb brauchst du eine eigene, separat bei Mojang/Microsoft gekaufte
            Minecraft Java Edition. Alps BTE Terrain enthält keine Minecraft-Gamefiles und keine Builds; der Installer
            akzeptiert die Minecraft-EULA nicht für dich. {DISCLAIMERS.minecraft} Nutzungsrechte und Haftung regeln die{' '}
            <Link to="/lizenz">Lizenzbedingungen</Link>.
          </p>
        </div>
      </section>

      <section className="section section--gray" aria-labelledby="kaufen-title" id="kaufen">
        <div className="container">
          <SectionHeading id="kaufen-title" title="Preis" highlight="und Kauf" />
          <DemoNotice>Es kommt kein echter Vertrag zustande und es wird nichts bezahlt.</DemoNotice>
          <div className={styles.buy}>
            <article className={styles.card} aria-labelledby="produkt-name">
              <h3 id="produkt-name" className={styles.cardTitle}>
                {PRODUCT.name}
              </h3>
              <p className={styles.price}>
                <span className={styles.amount}>{eur(PRODUCT.priceEUR)}</span>{' '}
                <span className={styles.unit}>einmalig</span>
              </p>
              <p className={styles.license}>{PRODUCT.vatNote}</p>
              <p className={styles.license}>
                <strong>Lizenz:</strong> {PRODUCT.license}
              </p>
              <Button to="/checkout" size="lg" className={styles.buyBtn}>
                Jetzt kaufen
              </Button>
            </article>
            <div className={styles.note}>
              <h3>Gut zu wissen</h3>
              <ul>
                <li>API-Key-Kontingent: {PRODUCT.fairUse}.</li>
                <li>
                  Das 14-tägige Widerrufsrecht erlischt, wenn du im Checkout ausdrücklich dem sofortigen Beginn zustimmst
                  (§ 18 Abs 1 Z 11 FAGG). Details: <Link to="/lizenz#widerruf">Widerrufsbelehrung</Link>. Du kannst den
                  Widerruf auch über unsere <Link to="/widerruf">Online-Widerrufsfunktion</Link> erklären.
                </li>
                <li>Minecraft: Java Edition ist nicht enthalten und muss separat erworben werden.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
