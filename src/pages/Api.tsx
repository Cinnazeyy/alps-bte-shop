import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Building2, KeyRound, Mountain, Route as RouteIcon, ShieldCheck, Waves, Anchor } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { DISCLAIMERS, PLANS, type PlanId } from '@/data/site';
import styles from './Api.module.scss';

const BASE_URL = 'https://api.alps-bte.example';

const TOC = [
  { id: 'liefert', label: 'Was die API liefert' },
  { id: 'endpunkte', label: 'Endpunkte' },
  { id: 'auth', label: 'Authentifizierung' },
  { id: 'response', label: 'Beispiel-Response' },
  { id: 'quoten', label: 'Quoten' },
  { id: 'fehler', label: 'Fehlercodes' },
  { id: 'attribution', label: 'Attribution' },
  { id: 'datenschutz', label: 'Datenschutz' },
];

const LAYERS = [
  { icon: Mountain, title: 'Terrain', text: 'Höhen und Oberflächen – die Grundlage jeder Kachel.' },
  { icon: Building2, title: 'Buildings', text: 'Gebäudehüllen und Dächer.' },
  { icon: RouteIcon, title: 'Roads', text: 'Straßen, Wege und Bahnen.' },
  { icon: Waves, title: 'Water', text: 'Seen, Flüsse und Uferlinien.' },
  { icon: Anchor, title: 'Bathy', text: 'Seegründe (Bathymetrie).' },
  { icon: Activity, title: 'Health', text: 'Status der API.' },
];

const ENDPOINTS: [string, string, string][] = [
  ['/v1/terrain/{z}/{x}/{y}', 'Höhenmodell und Oberflächen der Kachel', 'swissALTI3D, basemap.at, OSM'],
  ['/v1/buildings/{z}/{x}/{y}', 'Gebäudehüllen und Dachformen', 'swissBUILDINGS3D 3.0, Dachmodell Wien (LOD2.1), OSM'],
  ['/v1/roads/{z}/{x}/{y}', 'Straßen, Wege, Bahnen', 'swissTLM3D, basemap.at, OSM'],
  ['/v1/water/{z}/{x}/{y}', 'Seen, Flüsse, Uferlinien', 'swissTLM3D, OSM'],
  ['/v1/bathy/{z}/{x}/{y}', 'Seegründe', 'swissBATHY3D'],
  ['/v1/health', 'Status der API (ohne Kacheldaten)', '–'],
];

const QUOTAS: { id: PlanId; requests: string; volume: string; servers: string; note?: string }[] = [
  { id: 'demo', requests: '1.000', volume: '500 MB', servers: '1', note: 'begrenzte Region, nicht kommerziell' },
  { id: 'world', requests: '100.000', volume: '5 GB', servers: '1', note: 'Explorer-Quote, 12 Monate inklusive' },
  { id: 'explorer', requests: '100.000', volume: '5 GB', servers: '1' },
  { id: 'builder', requests: '500.000', volume: '25 GB', servers: '3' },
  { id: 'studio', requests: '2.000.000', volume: '100 GB', servers: '10' },
];

const ERRORS: [string, string, string, string][] = [
  ['401', 'Unauthorized', 'API-Key fehlt oder ist ungültig.', 'Header prüfen; Key im Konto neu erzeugen.'],
  ['403', 'Forbidden', 'Plan oder Region ist für diesen Key nicht freigeschaltet.', 'Plan upgraden oder Region im Konto prüfen.'],
  ['429', 'Too Many Requests', 'Monatliche Quote überschritten.', 'Bis zum nächsten Abrechnungszeitraum warten oder Plan wechseln.'],
  ['500', 'Internal Server Error', 'Unerwarteter Fehler auf unserer Seite.', 'Später erneut versuchen; bei Dauerfehlern Support kontaktieren.'],
];

const EXAMPLE_REQUEST = `curl -H "Authorization: Bearer demo_key_3f9a…" \\
  ${BASE_URL}/v1/terrain/12/2132/1442`;

const EXAMPLE_RESPONSE = `{
  "tile": "12/2132/1442",
  "layer": "terrain",
  "source": ["swisstopo"],
  "dataset": ["swissALTI3D"],
  "license": ["OGD swisstopo"],
  "attribution": "© swisstopo – swissALTI3D (OGD); Daten verändert",
  "generated": "2026-12-06T10:15:00Z",
  "data": "base64-encoded-binary…"
}`;

const EXAMPLE_ERROR = `HTTP/1.1 429 Too Many Requests
{
  "error": "quota_exceeded",
  "message": "Monatliche Quote überschritten.",
  "plan": "explorer"
}`;

export default function Api() {
  usePageTitle('Terrain API');
  const planName = (id: PlanId) => PLANS.find((p) => p.id === id)!.name;

  return (
    <>
      <PageHero
        title="Geodaten."
        highlight="Direkt in deine Welt."
        lead="Die Terrain API liefert Terrain, Gebäudehüllen, Straßen und Seegründe als Kacheln. Authentifiziere dich mit deinem API-Key und generiere genau die Region, die du brauchst."
      >
        <div className={styles.heroCtas}>
          <Button to="/preise" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
            API-Plan wählen
          </Button>
          <Button href="#endpunkte" size="lg" variant="outline-light">
            Endpunkte ansehen
          </Button>
        </div>
      </PageHero>

      <div className={`container ${styles.top}`}>
        <DemoNotice>
          Demo-Dokumentation; keine echte API. Es gibt keine echten Endpunkte, Keys oder Daten. Die Beispiele zeigen,
          wie die API in einer echten Umsetzung aussehen könnte.
        </DemoNotice>
      </div>

      <div className={`container ${styles.layout}`}>
        <nav className={styles.toc} aria-label="Inhalt dieser Seite">
          <h2 className={styles.tocTitle}>Auf dieser Seite</h2>
          <ol>
            {TOC.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.docs}>
          {/* --------------------------------------------------------- layers */}
          <section id="liefert" aria-labelledby="liefert-title" className={styles.block}>
            <SectionHeading id="liefert-title" eyebrow="Überblick" title="Was die API" highlight="liefert." />
            <ul className={styles.layers}>
              {LAYERS.map(({ icon: Icon, title, text }) => (
                <li key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <p className={styles.text}>
              Abgedeckt sind Österreich, die Schweiz und Liechtenstein. Die Kacheln werden vom TerraPlusMinus-Plugin auf
              deinem Server abgerufen und dort in Blöcke umgewandelt – du musst die API nicht selbst ansprechen, kannst
              es für eigene Tools aber tun. Rohdaten-Downloads sind nicht vorgesehen.
            </p>
          </section>

          {/* ------------------------------------------------------ endpoints */}
          <section id="endpunkte" aria-labelledby="endpunkte-title" className={styles.block}>
            <SectionHeading id="endpunkte-title" eyebrow="Referenz" title="Endpunkte" highlight="(Demo)" />
            <p className={styles.text}>
              Basis-URL (fiktiv): <code>{BASE_URL}</code>. Alle Kachel-Endpunkte verwenden das übliche XYZ-Schema:{' '}
              <code>{'{z}'}</code> = Zoomstufe, <code>{'{x}'}</code>/<code>{'{y}'}</code> = Kachelspalte und -zeile.
              Alle Anfragen sind <code>GET</code>-Requests über HTTPS.
            </p>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Endpunkte der Terrain API">
              <table className="table">
                <caption>Endpunkte der Terrain API (Demo-Dokumentation)</caption>
                <thead>
                  <tr>
                    <th scope="col">Methode und Pfad</th>
                    <th scope="col">Liefert</th>
                    <th scope="col">Hauptquellen</th>
                  </tr>
                </thead>
                <tbody>
                  {ENDPOINTS.map(([path, what, src]) => (
                    <tr key={path}>
                      <th scope="row">
                        <code className={styles.endpoint}>
                          <span className={styles.method}>GET</span> {path}
                        </code>
                      </th>
                      <td>{what}</td>
                      <td>{src}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ----------------------------------------------------------- auth */}
          <section id="auth" aria-labelledby="auth-title" className={styles.block}>
            <SectionHeading id="auth-title" eyebrow="Sicherheit" title="Authentifizierung" />
            <p className={styles.text}>
              Jede Anfrage braucht deinen API-Key im <code>Authorization</code>-Header:
            </p>
            <pre className={styles.code} tabIndex={0} role="region" aria-label="Codebeispiel: Authorization-Header">
              <code>Authorization: Bearer &lt;API_KEY&gt;</code>
            </pre>
            <p className={styles.text}>Beispiel-Anfrage für eine Terrain-Kachel (Raum Bern) mit einem Demo-Key:</p>
            <pre className={styles.code} tabIndex={0} role="region" aria-label="Codebeispiel: Anfrage mit curl">
              <code>{EXAMPLE_REQUEST}</code>
            </pre>
            <ul className={styles.hints}>
              <li>
                <KeyRound aria-hidden="true" />
                <span>
                  Behandle deinen Key wie ein Passwort: nicht in öffentliche Repositories oder Screenshots. Im{' '}
                  <Link to="/konto">Konto</Link> kannst du ihn rotieren (Demo).
                </span>
              </li>
              <li>
                <ShieldCheck aria-hidden="true" />
                <span>Keys werden bei uns nur gehasht gespeichert und im Dashboard maskiert angezeigt.</span>
              </li>
            </ul>
          </section>

          {/* ------------------------------------------------------- response */}
          <section id="response" aria-labelledby="response-title" className={styles.block}>
            <SectionHeading id="response-title" eyebrow="Beispiel" title="So sieht eine" highlight="Antwort aus." />
            <p className={styles.text}>
              Antwort auf <code>GET /v1/terrain/12/2132/1442</code> (gekürzt). Jede Antwort enthält Quelle, Lizenz und
              Attribution der verwendeten Daten.
            </p>
            <pre className={styles.code} tabIndex={0} role="region" aria-label="Beispiel-Response im JSON-Format">
              <code>{EXAMPLE_RESPONSE}</code>
            </pre>
          </section>

          {/* --------------------------------------------------------- quotas */}
          <section id="quoten" aria-labelledby="quoten-title" className={styles.block}>
            <SectionHeading id="quoten-title" eyebrow="Limits" title="Quoten" highlight="je Plan." />
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Quoten je Plan">
              <table className={`table ${styles.numTable}`}>
                <caption>API-Quoten je Plan (pro Monat)</caption>
                <thead>
                  <tr>
                    <th scope="col">Plan</th>
                    <th scope="col">Preis</th>
                    <th scope="col">Requests/Monat</th>
                    <th scope="col">Datenvolumen/Monat</th>
                    <th scope="col">Server</th>
                  </tr>
                </thead>
                <tbody>
                  {QUOTAS.map((q) => {
                    const plan = PLANS.find((p) => p.id === q.id)!;
                    return (
                      <tr key={q.id}>
                        <th scope="row">
                          {planName(q.id)}
                          {q.note && <span className={styles.note}>{q.note}</span>}
                        </th>
                        <td>
                          {plan.priceLabel}
                          {plan.interval === 'Monat' ? ' / Monat' : ' einmalig'}
                        </td>
                        <td>{q.requests}</td>
                        <td>{q.volume}</td>
                        <td>{q.servers}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className={styles.small}>
              Mehr als 10 Server oder individuelle Daten: B2B auf Anfrage über das <Link to="/kontakt">Kontaktformular</Link>.
              Preise inkl. 20 % USt.; Details auf der Seite <Link to="/preise">Preise</Link>.
            </p>
          </section>

          {/* --------------------------------------------------------- errors */}
          <section id="fehler" aria-labelledby="fehler-title" className={styles.block}>
            <SectionHeading id="fehler-title" eyebrow="Fehler" title="Fehlercodes" highlight="im Überblick." />
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Fehlercodes">
              <table className="table">
                <caption>HTTP-Fehlercodes der Terrain API</caption>
                <thead>
                  <tr>
                    <th scope="col">Code</th>
                    <th scope="col">Bedeutung</th>
                    <th scope="col">Was tun?</th>
                  </tr>
                </thead>
                <tbody>
                  {ERRORS.map(([code, name, meaning, todo]) => (
                    <tr key={code}>
                      <th scope="row">
                        <code>{code}</code> <span className={styles.note}>{name}</span>
                      </th>
                      <td>{meaning}</td>
                      <td>{todo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.text}>Fehlerantworten enthalten einen maschinenlesbaren Code und eine Meldung:</p>
            <pre className={styles.code} tabIndex={0} role="region" aria-label="Beispiel einer Fehlerantwort">
              <code>{EXAMPLE_ERROR}</code>
            </pre>
          </section>

          {/* ---------------------------------------------------- attribution */}
          <section id="attribution" aria-labelledby="attribution-title" className={styles.block}>
            <SectionHeading id="attribution-title" eyebrow="Lizenzen" title="Attribution &" highlight="Share-Alike." />
            <div className={styles.prose}>
              <p>
                Jede API-Antwort trägt in den Feldern <code>source</code>, <code>license</code> und{' '}
                <code>attribution</code> die Quellenangabe der enthaltenen Daten. Wenn du die generierte Welt
                öffentlich zeigst (z. B. auf deinem Server, in Videos oder auf deiner Website), nenne diese Quellen.
              </p>
              <p className={styles.attr}>{DISCLAIMERS.geodata}</p>
              <p>
                <strong>OpenStreetMap / ODbL 1.0:</strong> Aus OSM abgeleitete Daten unterliegen der Open Database
                License. Gibst du eine daraus abgeleitete Datenbank öffentlich weiter, muss sie ebenfalls unter der ODbL
                stehen (Share-Alike). Du erwirbst keine exklusiven Rechte an den Geodaten; Weiterverkauf von API-Daten
                ist nicht gestattet.
              </p>
              <p>
                Alle Quellen, Datensätze und Lizenztexte: <Link to="/quellen#geodaten">Datenquellen</Link> ·
                Nutzungsrechte: <Link to="/lizenz#rechte">Lizenz</Link>.
              </p>
            </div>
          </section>

          {/* -------------------------------------------------------- privacy */}
          <section id="datenschutz" aria-labelledby="datenschutz-title" className={styles.block}>
            <SectionHeading id="datenschutz-title" eyebrow="Datenschutz" title="Was wir bei" highlight="API-Aufrufen speichern." />
            <div className={styles.prose}>
              <p>
                Die API verarbeitet Kachelkoordinaten, keine Spieleridentitäten. Für Bereitstellung, Missbrauchsschutz und
                Abrechnung protokollieren wir je Anfrage:
              </p>
              <ul>
                <li>Key-ID (nicht den Key selbst)</li>
                <li>IP-Adresse</li>
                <li>Zeitstempel</li>
                <li>angefragter Endpunkt bzw. Kachel und übertragenes Datenvolumen</li>
              </ul>
              <p>
                API-Logs werden nach 30 Tagen gelöscht, Abrechnungsdaten nach 12 Monaten. Details zu Zweck,
                Rechtsgrundlage und deinen Rechten in der{' '}
                <Link to="/datenschutz#api">Datenschutzerklärung (Abschnitt API)</Link>.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* ------------------------------------------------------------- CTA */}
      <section className={styles.cta} aria-labelledby="api-cta-title">
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h2 id="api-cta-title">
              Bereit für deinen <span className="hl">API-Key?</span>
            </h2>
            <p>
              Teste kostenlos mit der Demo oder wähle einen Plan, der zu deinem Server passt. Im Demo-Shop wird kein
              echter Key erzeugt.
            </p>
          </div>
          <div className={styles.ctaBtns}>
            <Button to="/preise" size="lg" iconRight={<ArrowRight aria-hidden="true" />}>
              Plan wählen
            </Button>
            <Button to="/checkout?plan=demo" size="lg" variant="outline-light">
              Demo testen
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
