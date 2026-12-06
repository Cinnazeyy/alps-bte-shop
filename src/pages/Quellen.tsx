import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';
import { ExternalLink } from '@/components/ExternalLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { DISCLAIMERS, EMAILS } from '@/data/site';
import { GEO_SOURCES, LICENSE_LIST, LICENSE_URLS, MEDIA, OSS_PRODUCT, OSS_WEBSITE, type OssItem } from './Quellen.data';
import styles from './Quellen.module.scss';

const TOC: TocItem[] = [
  { id: 'geodaten', label: 'Geodaten' },
  { id: 'medien', label: 'Medien-Credits' },
  { id: 'open-source', label: 'Open-Source-Software' },
  { id: 'lizenztexte', label: 'Lizenztexte' },
  { id: 'hinweise', label: 'Minecraft und BuildTheEarth' },
];

function Sec({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

function OssTable({ caption, items }: { caption: string; items: OssItem[] }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={`Tabelle: ${caption}`}>
      <table className="table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Komponente</th>
            <th scope="col">Lizenz</th>
            <th scope="col">Rechteinhaber</th>
            <th scope="col">Verwendung</th>
          </tr>
        </thead>
        <tbody>
          {items.map((o) => (
            <tr key={o.name}>
              <th scope="row">
                <ExternalLink href={o.href}>{o.name}</ExternalLink>
              </th>
              <td>
                <ExternalLink href={LICENSE_URLS[o.licenseKey]}>{o.license}</ExternalLink>
              </td>
              <td>{o.holder}</td>
              <td>{o.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Quellen() {
  usePageTitle('Datenquellen, Medien & Lizenzen');

  return (
    <>
      <PageHero
        title="Datenquellen, Medien &"
        highlight="Lizenzen"
        lead="Jede Quelle, jede Lizenz, jeder Credit. Hier steht, woher die Geodaten, Bilder, Schriften und Programme stammen – und unter welchen Bedingungen wir sie nutzen."
      />
      <div className={styles.wide}>
        <LegalLayout toc={TOC}>
          <Sec id="geodaten" title="Geodaten">
            <p>
              Alps BTE Terrain erzeugt die Minecraft-Welt aus offenen Geodaten. Version 1 verwendet ausschließlich die
              folgenden Quellen. Baumbestand und Landbedeckung sind bewusst nicht enthalten.
            </p>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Geodatenquellen">
              <table className="table">
                <caption>Verwendete Geodaten und ihre Lizenzen</caption>
                <thead>
                  <tr>
                    <th scope="col">Quelle und Datensatz</th>
                    <th scope="col">Verwendung</th>
                    <th scope="col">Lizenz</th>
                    <th scope="col">Attribution</th>
                    <th scope="col">Änderungen</th>
                  </tr>
                </thead>
                <tbody>
                  {GEO_SOURCES.map((g) => (
                    <tr key={g.dataset}>
                      <th scope="row">
                        <ExternalLink href={g.href}>{g.provider}</ExternalLink>
                        <br />
                        <span className={styles.attr}>{g.dataset}</span>
                      </th>
                      <td>{g.use}</td>
                      <td>
                        <ExternalLink href={LICENSE_URLS[g.licenseKey]}>{g.license}</ExternalLink>
                      </td>
                      <td>{g.attribution}</td>
                      <td>{g.changes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Attribution im Überblick</h3>
            <ul>
              <li>Höhendaten: © swisstopo – swissALTI3D (OGD); Datenquelle: basemap.at (CC BY 4.0); Daten verändert.</li>
              <li>
                Gebäude und Dächer: © swisstopo – swissBUILDINGS3D 3.0 (OGD); © Stadt Wien – data.wien.gv.at,
                Generalisiertes Dachmodell (LOD2.1), CC BY 4.0; Daten verändert.
              </li>
              <li>
                Straßen und Gewässer: © swisstopo – swissTLM3D (OGD); © OpenStreetMap contributors (ODbL 1.0); Daten
                verändert.
              </li>
              <li>Seegründe: © swisstopo – swissBATHY3D (OGD); Daten verändert.</li>
            </ul>
            <p>
              <strong>Änderungshinweis:</strong> Alle Daten wurden für die Weltgenerierung bearbeitet, vereinfacht,
              projiziert und in Minecraft-Blöcke umgewandelt. Die generierte Welt ist eine Visualisierung und kein
              amtliches Kartenwerk.
            </p>

            <h3>Was die Lizenzen verlangen</h3>
            <ul>
              <li>
                <strong>OGD swisstopo:</strong> freie Nutzung für alle Zwecke, auch kommerziell, mit Quellenangabe „©
                swisstopo“; keine Gewährleistung.
              </li>
              <li>
                <strong>CC BY 4.0 (basemap.at, Stadt Wien):</strong> kommerzielle Nutzung erlaubt; Namensnennung, Link
                zur Lizenz und Hinweis auf Änderungen sind Pflicht; keine zusätzlichen Einschränkungen.
              </li>
              <li>
                <strong>ODbL 1.0 (OpenStreetMap):</strong> Namensnennung „© OpenStreetMap contributors“. Die ODbL
                enthält eine <em>Share-Alike</em>-Klausel: Wird eine aus OSM <em>abgeleitete Datenbank</em> öffentlich
                genutzt oder weitergegeben, muss sie ebenfalls unter der ODbL angeboten werden. Für ein bloßes
                „Produced Work“ – etwa eine gerenderte Karte – genügt die Namensnennung. Wir nutzen OSM nur ergänzend,
                nennen die Quelle in Shop, API-Dokumentation und Produkt und beanspruchen an OSM-Daten keine
                exklusiven Rechte. Soweit die generierte Welt als abgeleitete Datenbank gilt, stellen wir die betroffenen
                Daten auf Anfrage unter der ODbL bereit.
              </li>
            </ul>
            <p>
              Du erhältst mit dem Kauf keine exklusiven Rechte an den Rohdaten; sie bleiben bei ihren Anbietern. Mehr
              dazu in den <Link to="/lizenz#rechte">Lizenzbedingungen</Link>.
            </p>
          </Sec>

          <Sec id="medien" title="Medien-Credits">
            <p>
              Alle auf dieser Website verwendeten Bilder, Grafiken, Videos, Schriften, Icons und Texte mit Urheber:in
              und Lizenz. Die Screenshots zeigen Bauwerke aus dem Alps-BTE-Community-Server; sie sind Beispiele und{' '}
              <strong>nicht Teil des verkauften World Packs</strong>.
            </p>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Medien-Credits">
              <table className="table">
                <caption>Medien auf dieser Website</caption>
                <thead>
                  <tr>
                    <th scope="col">Medium</th>
                    <th scope="col">Typ</th>
                    <th scope="col">Datei / Einbindung</th>
                    <th scope="col">Urheber:in</th>
                    <th scope="col">Lizenz / Rechte</th>
                    <th scope="col">Änderungen</th>
                  </tr>
                </thead>
                <tbody>
                  {MEDIA.map((m) => (
                    <tr key={m.medium}>
                      <th scope="row">{m.medium}</th>
                      <td>{m.type}</td>
                      <td>{m.where.startsWith('/') ? <code>{m.where}</code> : m.where}</td>
                      <td>{m.author}</td>
                      <td>
                        {m.licenseKey ? (
                          <ExternalLink href={LICENSE_URLS[m.licenseKey]}>{m.license}</ExternalLink>
                        ) : (
                          m.license
                        )}
                      </td>
                      <td>{m.changes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>Hinweise zu den Screenshots</h3>
            <p>
              Die Bauwerke wurden von Mitgliedern der Alps-BTE-Community auf dem Minecraft-Server des Vereins errichtet.
              Die Nutzungsrechte an den Screenshots wurden dem Verein von den Builder:innen eingeräumt. Die im Bild
              sichtbaren Minecraft-Blocktexturen sind urheberrechtlich geschützt (© Mojang AB). Die Screenshots werden
              im Rahmen der{' '}
              <ExternalLink href={LICENSE_URLS.minecraft}>Minecraft Usage Guidelines</ExternalLink> verwendet; Mojang-
              oder Minecraft-Logos, -Schriften und -Artworks nutzen wir nicht, und das Produkt ist kein offizielles
              Minecraft-Produkt.
            </p>
            <p>
              Möchtest du als Builder:in eine Nennung oder die Entfernung eines Bildes? Schreib an{' '}
              <a href={`mailto:${EMAILS.office}?subject=${encodeURIComponent('Bildrechte')}`}>{EMAILS.office}</a>.
            </p>
          </Sec>

          <Sec id="open-source" title="Open-Source-Software">
            <p>
              Das Produkt und diese Website bauen auf Open-Source-Software auf. Diese Komponenten bleiben unter ihren
              jeweiligen Lizenzen nutzbar; unsere Lizenzbedingungen schränken diese Rechte nicht ein.
            </p>
            <OssTable caption="Komponenten der Server-Software (World Pack)" items={OSS_PRODUCT} />
            <p>
              GPL-lizenzierte Komponenten (Paper, FastAsyncWorldEdit, PluginUpdater) liefern wir nicht selbst aus; sie
              werden aus ihren offiziellen Quellen geladen. Wo wir GPL-Software weitergeben, stellen wir den
              Quellcode nach den Bedingungen der GPLv3 bereit.
            </p>
            <OssTable caption="Komponenten dieser Website" items={OSS_WEBSITE} />
          </Sec>

          <Sec id="lizenztexte" title="Lizenztexte">
            <p>Die vollständigen, offiziellen Lizenztexte findest du hier:</p>
            <ul className={styles.licenses}>
              {LICENSE_LIST.map((l) => (
                <li key={l.key}>
                  <ExternalLink href={LICENSE_URLS[l.key]}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </Sec>

          <Sec id="hinweise" title="Minecraft und BuildTheEarth">
            <div className={styles.disclaimer}>
              <p>
                <strong>{DISCLAIMERS.minecraft}</strong> Minecraft ist eine Marke von Mojang Synergies AB.
              </p>
              <p>{DISCLAIMERS.bte}</p>
            </div>
          </Sec>
        </LegalLayout>
      </div>
    </>
  );
}
