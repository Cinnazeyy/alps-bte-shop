import { Link } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { DemoNotice } from '@/components/DemoNotice';
import { PRODUCT } from '@/data/site';
import { asset } from '@/lib/asset';
import styles from './Api.module.scss';

const BASE_URL = 'https://api.alps-bte.example';

const ENDPOINTS: [string, string, string][] = [
  ['/v1/terrain/{z}/{x}/{y}', 'Höhenmodell und Oberflächen', 'swissALTI3D, basemap.at, OSM'],
  ['/v1/buildings/{z}/{x}/{y}', 'Gebäudehüllen und Dachformen', 'swissBUILDINGS3D 3.0, Dachmodell Wien (LOD2.1), OSM'],
  ['/v1/roads/{z}/{x}/{y}', 'Straßen, Wege, Bahnen', 'swissTLM3D, basemap.at, OSM'],
  ['/v1/water/{z}/{x}/{y}', 'Seen, Flüsse, Uferlinien', 'swissTLM3D, OSM'],
  ['/v1/bathy/{z}/{x}/{y}', 'Seegründe', 'swissBATHY3D'],
  ['/v1/health', 'Status der API', 'keine'],
];

const EXAMPLE_RESPONSE = `GET /v1/terrain/12/2132/1442
{
  "tile": "12/2132/1442",
  "layer": "terrain",
  "source": ["swisstopo"],
  "license": ["OGD swisstopo"],
  "attribution": "© swisstopo, swissALTI3D (OGD); Daten verändert",
  "data": "base64-encoded-binary…"
}`;

export default function Api() {
  usePageTitle('Terrain API');

  return (
    <>
      <PageHero
        title="Terrain"
        highlight="API."
        lead="Terrain, Gebäudehüllen, Straßen und Seegründe als Kacheln. Du rufst sie mit deinem API-Key ab."
      />

      <section className="section" aria-labelledby="api-title">
        <div className="container container--narrow">
          <DemoNotice>Demo-Dokumentation: Es gibt keine echten Endpunkte, Keys oder Daten.</DemoNotice>

          <div className={styles.block}>
            <SectionHeading id="api-title" title="Endpunkte" highlight="(Demo)" />
            <p>
              Die API deckt Österreich, die Schweiz und Liechtenstein ab. Das TerraPlusMinus-Plugin auf deinem Server
              ruft die Kacheln ab und wandelt sie in Blöcke um; Rohdaten-Downloads sind nicht vorgesehen. Basis-URL
              (fiktiv): <code>{BASE_URL}</code>, alle Anfragen sind <code>GET</code> über HTTPS im XYZ-Kachelschema.
            </p>
            <figure className={styles.figure}>
              <img
                src={asset('/img/terrain/vaduz2.webp')}
                width={1280}
                height={682}
                loading="lazy"
                decoding="async"
                alt="Aus API-Daten generierte Gebäudehülle und Straßen in Vaduz, umgeben von Wald, in Minecraft"
              />
              <figcaption>Vaduz (Liechtenstein): Gebäudehüllen und Straßen aus der API, in der Welt generiert. Screenshot © Alps BTE</figcaption>
            </figure>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Endpunkte der Terrain API">
              <table className="table">
                <caption>Endpunkte der Terrain API (Demo)</caption>
                <thead>
                  <tr>
                    <th scope="col">Pfad</th>
                    <th scope="col">Liefert</th>
                    <th scope="col">Hauptquellen</th>
                  </tr>
                </thead>
                <tbody>
                  {ENDPOINTS.map(([path, what, src]) => (
                    <tr key={path}>
                      <th scope="row">
                        <code>{path}</code>
                      </th>
                      <td>{what}</td>
                      <td>{src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.block}>
            <SectionHeading id="nutzung-title" title="Nutzung &" highlight="Regeln" />
            <p>
              <strong>Authentifizierung:</strong> Header <code>Authorization: Bearer &lt;API_KEY&gt;</code> (z. B.{' '}
              <code>demo_key_3f9a…</code>). Den Key erhältst du auf der Bestellbestätigung und per E-Mail; behandle
              ihn wie ein Passwort.
            </p>
            <p>Beispiel-Antwort (gekürzt):</p>
            <pre className={styles.code} tabIndex={0} role="region" aria-label="Beispiel-Antwort im JSON-Format">
              <code>{EXAMPLE_RESPONSE}</code>
            </pre>
            <p>
              <strong>Kontingent:</strong> {PRODUCT.fairUse} je API-Key. Der Zugang ist im Einmalkauf enthalten. Mehr
              dazu unter <Link to="/produkt#kaufen">Produkt & Preis</Link>.
            </p>
            <p>
              <strong>Fehlercodes:</strong> <code>401</code> Key fehlt/ungültig · <code>403</code> Key gesperrt oder Region
              nicht abgedeckt · <code>429</code> Fair-Use-Kontingent überschritten · <code>500</code> Serverfehler.
            </p>
            <p>
              <strong>Attribution:</strong> Jede Antwort nennt Quelle und Lizenz. Bei öffentlicher Nutzung musst du
              beides angeben. Für aus OpenStreetMap abgeleitete Daten gilt zusätzlich die ODbL 1.0 (Share-Alike). Alle
              Quellen findest du unter <Link to="/quellen#geodaten">Datenquellen</Link>.
            </p>
            <p>
              <strong>Datenschutz:</strong> Pro Anfrage protokollieren wir Key-ID, IP-Adresse, Zeitstempel, Endpunkt und
              Datenvolumen. Die Logs bewahren wir 30 Tage auf. Details stehen in der{' '}
              <Link to="/datenschutz#api">Datenschutzerklärung, Abschnitt API</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
