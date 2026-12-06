import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { ExternalLink } from '@/components/ExternalLink';
import { HexPattern } from '@/components/HexPattern';
import { usePageTitle } from '@/hooks/usePageTitle';
import { asset } from '@/lib/asset';
import { DISCLAIMERS, LEGAL_DATE, LINKS, PRODUCT, VEREIN } from '@/data/site';
import styles from './UeberUns.module.scss';

const NIZZA = [
  { cls: '9', title: 'Software (herunterladbar)', use: 'Alps BTE Terrain: Installer, Server-Konfiguration, Dokumentation.' },
  { cls: '35', title: 'Online-Handel', use: 'Webshop für den Verkauf der Softwarelizenz.' },
  { cls: '41', title: 'Unterhaltung, Bildung', use: 'Virtuelle Spielwelten, Community-Events, Tutorials.' },
  { cls: '42', title: 'SaaS, Datendienste', use: 'Terrain API: Geodaten per Programmierschnittstelle.' },
];

const DATABASES = [
  { name: 'EUIPO eSearch plus', href: 'https://euipo.europa.eu/eSearch/' },
  { name: 'TMview', href: 'https://www.tmdn.org/tmview/' },
  { name: 'seeip (Österreichisches Patentamt)', href: 'https://seeip.patentamt.at' },
  { name: 'WIPO Madrid Monitor', href: 'https://www3.wipo.int/madrid/monitor/en/' },
];

export default function UeberUns() {
  usePageTitle('Über uns & Marken');

  return (
    <>
      <PageHero
        title="Über"
        highlight="uns."
        lead="Wer hinter Alps BTE Terrain steht, was wir anbieten und welche Marken wir verwenden."
      />

      {/* ----------------------------------------------- Verein + Aufgabe 0 */}
      <section id="verein" className={`section ${styles.anchor}`} aria-labelledby="verein-h">
        <div className="container">
          <SectionHeading
            eyebrow="Verein"
            title="Wer"
            highlight="wir sind."
            id="verein-h"
            lead={
              <>
                Alps BTE ist btw keine fiktive Organisation. Ich bin tatsächlich Obmann dieses realen, ehrenamtlich geführten Vereins mit Sitz
                in Wien. Wir bauen schon seit 2020 Österreich, die Schweiz und Liechtenstein in Minecraft nach, und hatten schon einmal die Idee, so etwas Ähnliches auch zu verkaufen,
                daher hab ich das als Praxisbeispiel genommen. Unser Corporate Design gab es schon vorher, und diese ganze Website ist sehr stark an unserer (immer noch Work In Progress) neuen Website angelehnt.
                Falls es Sie interessiert, gibt es Einblicke in das echte Projekt auf <ExternalLink href={LINKS.youtube}>YouTube</ExternalLink> und{' '}
                <ExternalLink href={LINKS.instagram}>Instagram</ExternalLink>. :)
              </>
            }
          />
          <div className={styles.split}>
            <div>
              <h3 className={styles.smallH}>Anbieter</h3>
              <dl className={styles.facts}>
                <div>
                  <dt>Name</dt>
                  <dd>{VEREIN.name}</dd>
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
                  <dt>Gegründet</dt>
                  <dd>
                    {VEREIN.founded} (Projekt seit {VEREIN.projectSince})
                  </dd>
                </div>
                <div>
                  <dt>Zweck</dt>
                  <dd>{VEREIN.purpose}</dd>
                </div>
                <div>
                  <dt>Gemeinnützigkeit</dt>
                  <dd>Nicht auf Gewinn gerichtet; keine Gewinnausschüttung an Mitglieder.</dd>
                </div>
                <div>
                  <dt>Shop</dt>
                  <dd>
                    Wirtschaftlicher Geschäftsbetrieb des Vereins nach § 3 Abs 1 lit b und d der Statuten. Die Erträge fließen in
                    den Vereinszweck.
                  </dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className={styles.smallH}>Auf einen Blick</h3>
              <dl className={styles.facts}>
                <div>
                  <dt>Produkt</dt>
                  <dd>
                    <strong>Alps BTE Terrain</strong>: die Alpen als Minecraft-Java-Welt im Maßstab 1:1, erzeugt aus offenen
                    Geodaten und betrieben auf deinem eigenen Server. Die Welt ist leer, es sind keine Community-Bauwerke enthalten.
                  </dd>
                </div>
                <div>
                  <dt>Funktionen</dt>
                  <dd>
                    Installer mit vorbereitetem Paper-Server und TerraPlusMinus sowie API-Zugang (Gelände, Gebäudehüllen, Straßen,
                    Gewässer, Seegründe); Teleport per Koordinaten, Updates, Support.
                  </dd>
                </div>
                <div>
                  <dt>Zielgruppe</dt>
                  <dd>
                    Betreiber:innen von Minecraft-Servern und BuildTheEarth-Fans; außerdem Schulen, Hochschulen, Gemeinden und
                    Entwickler:innen.
                  </dd>
                </div>
                <div>
                  <dt>Geschäftsmodell</dt>
                  <dd>
                    Einmalkauf: {PRODUCT.priceLabel}, kein Freemium. Details unter{' '}
                    <Link to="/produkt#kaufen">Produkt & Preis</Link>.
                  </dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>
                    8 Personen im Team: 5 Vorstandsmitglieder und 3 Personen in anderen Vereinsorganen; keine Angestellten.
                    Aufgaben: Projektleitung, Technik, Geodaten, Community, Design &amp; Web.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- Marken */}
      <section id="marken" className={`section section--gray ${styles.anchor}`} aria-labelledby="marken-h">
        <div className="container">
          <SectionHeading
            eyebrow="Marken"
            title="Drei"
            highlight="Markenformen."
            id="marken-h"
            lead="Wortmarke, Bildmarke und Farbmarke sind bewusst getrennt: Das Logo enthält keinen Schriftzug, damit es neben der Wortmarke eine eigene Markenform ist."
          />

          <ul className={styles.marks}>
            <li className={styles.mark}>
              <div className={`${styles.specimen} ${styles.specimenLight}`}>
                <span className={styles.wordmark} aria-hidden="true">
                  Alps <span>BTE</span>
                </span>
                <span className="visually-hidden">Schriftzug „Alps BTE“ in fetter Schrift, „BTE“ in Alps Red</span>
              </div>
              <span className={styles.markType}>1 · Wortmarke</span>
              <h3>„Alps BTE“</h3>
              <p>
                „Alps“ steht für den Alpenraum, „BTE“ für BuildTheEarth. Zusammen bilden sie den Namen unseres regionalen
                Teams. Wir verwenden ihn für den Verein und die Produktfamilie („Alps BTE Terrain“), im Header und auf
                Rechnungen. Geschützt wäre die Buchstabenfolge unabhängig von Schrift und Farbe; „Alps“ allein ist
                beschreibend.
              </p>
            </li>

            <li className={styles.mark}>
              <div className={`${styles.specimen} ${styles.specimenDark}`}>
                <img
                  src={asset('/img/logo/logo.png')}
                  width={512}
                  height={592}
                  alt="Bildmarke von Alps BTE: ein Würfel mit den Flaggen von Österreich, der Schweiz und Liechtenstein"
                />
              </div>
              <span className={styles.markType}>2 · Bildmarke</span>
              <h3>„Flaggenwürfel“</h3>
              <p>
                Der Würfel steht für das Bauen in Blöcken. Seine drei sichtbaren Flächen zeigen die Flaggen von Österreich, der
                Schweiz und Liechtenstein. Verwendet als Signet ohne Schriftzug: Favicon, Installer, Dokumentation. Die
                Blocktexturen stammen aus dem MIT-lizenzierten Projekt{' '}
                <ExternalLink href="https://github.com/Decking-dsi/mc_vanilla_like">mc_vanilla_like</ExternalLink>;
                offizielle Minecraft-Texturen werden nicht verwendet.
              </p>
            </li>

            <li className={styles.mark}>
              <div className={styles.swatch} role="img" aria-label="Farbfläche in Alps Red, Hex D0252B">
                <code>#D0252B</code>
              </div>
              <span className={styles.markType}>3 · Farbmarke (abstrakt)</span>
              <h3>„Alps Red“</h3>
              <p>
                Alps Red (RGB 208/37/43) ist unser Signal für Aufmerksamkeit und wird nur sparsam als Akzent zu Schwarz, Weiß und
                Grau eingesetzt: Highlight-Balken, primäre Buttons, „BTE“ im Schriftzug. Eine abstrakte Farbmarke wäre in der Regel
                erst nach Verkehrsdurchsetzung eintragbar (Art 7 Abs 3 UMV, § 4 Abs 2 MSchG).
              </p>
            </li>
          </ul>

          <div className={styles.patternNote}>
            <HexPattern className={styles.patternVisual} cols={7} rows={4} r={32} gap={0.18} tone="light" />
            <div>
              <h3>Ergänzendes Markenelement: das Hexagon-Muster</h3>
              <p>
                Das Hexagon ist die geometrische Klammer um den Flaggenwürfel: dünne, gleichmäßig ausgerichtete
                Sechseck-Linien, die auf Bannern, Hero-Flächen und Abschnittsübergängen als ruhiges Raster erscheinen.
                Es verbindet die drei Länder zu einer Region und greift die Block-/Voxel-Geometrie des Projekts auf.
              </p>
              <p>
                Auf dunklen oder fotografischen Flächen erscheint es weiß, auf hellen Flächen in zurückhaltendem Grau.
                Es ist kein dichtes Hintergrundmuster hinter Fließtext; in einzelnen Kompositionen kann eine Zelle das
                Logo aufnehmen. Das Muster ist kein eigenständiges registerfähiges Zeichen, sondern ein
                wiedererkennbares Gestaltungselement der Marke.
              </p>
            </div>
          </div>

          <p className={styles.status}>
            <strong>Status:</strong> Keine der drei Marken ist eingetragen; wir verwenden daher kein „®“. Weil Staatsflaggen und
            Hoheitszeichen nach Art 6<sup>ter</sup> PVÜ geschützt sind und die Liechtensteiner Fläche die Fürstenkrone zeigt,
            würde vor einer Anmeldung der Bildmarke geprüft, ob eine Variante ohne hoheitliche Symbole nötig ist.
          </p>
        </div>
      </section>

      {/* ------------------------------------------------------------ Nizza */}
      <section id="nizza" className={`section ${styles.anchor}`} aria-labelledby="nizza-h">
        <div className="container">
          <SectionHeading
            eyebrow="Nizza-Klassifikation"
            title="Zuordnung zu"
            highlight="Nizza-Klassen."
            id="nizza-h"
            lead="Alle drei Marken ordnen wir denselben vier Klassen zu. Maßgeblich ist, wo Terrain tatsächlich angeboten wird."
          />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Nizza-Klassen der Marken">
            <table className="table">
              <caption>Nizza-Klassen 9, 35, 41 und 42</caption>
              <thead>
                <tr>
                  <th scope="col">Klasse</th>
                  <th scope="col">Bereich</th>
                  <th scope="col">Bezug zum Angebot</th>
                </tr>
              </thead>
              <tbody>
                {NIZZA.map((n) => (
                  <tr key={n.cls}>
                    <th scope="row">{n.cls}</th>
                    <td>{n.title}</td>
                    <td>{n.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Recherche */}
      <section id="recherche" className={`section section--gray ${styles.anchor}`} aria-labelledby="recherche-h">
        <div className="container">
          <SectionHeading eyebrow="Markenrecherche" title="Geprüft, so weit" highlight="wir können." id="recherche-h" />
          <div className="prose">
            <p>
              Wir haben „Alps BTE“, „BuildTheEarth“ und „Alps BTE Terrain“ für die Klassen 9, 35, 41 und 42 recherchiert in:{' '}
              {DATABASES.map((d, i) => (
                <span key={d.name}>
                  <ExternalLink href={d.href}>{d.name}</ExternalLink>
                  {i < DATABASES.length - 2 ? ', ' : i === DATABASES.length - 2 ? ' und ' : '.'}
                </span>
              ))}
            </p>
            <p>
              Stand {LEGAL_DATE} haben wir keine identische Markeneintragung für „Alps BTE“ in diesen Klassen gefunden.
              „BuildTheEarth“ ist ein Community-Projekt, keine eigene Rechtsform. Eine Markenanmeldung besteht nicht; wir führen
              keine „®“-Kennzeichnung. Vor einer echten kommerziellen Nutzung aktualisieren wir die Recherche und lassen sie
              rechtlich prüfen.
            </p>
            <p>
              <strong>Abgrenzung:</strong> Unsere Marken enthalten weder „Minecraft“, „Mojang“ noch „Craft“; „Minecraft Java
              Edition“ nennen wir nur beschreibend zur Angabe der Kompatibilität, ohne Mojang-Logos, -Schriften oder -Texturen.
              Rechte am Namen oder Logo von BuildTheEarth beanspruchen wir nicht. {DISCLAIMERS.minecraft} {DISCLAIMERS.bte}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
