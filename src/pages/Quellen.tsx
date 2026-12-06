import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';
import { ExternalLink } from '@/components/ExternalLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { DISCLAIMERS, EMAILS } from '@/data/site';
import { GEO_SOURCES, LICENSE_LIST, LICENSE_URLS, MEDIA, OSS } from './Quellen.data';
import styles from './Quellen.module.scss';

const TOC: TocItem[] = [
  { id: 'geodaten', label: 'Geodaten' },
  { id: 'medien', label: 'Medien-Credits' },
  { id: 'open-source', label: 'Open-Source-Software' },
  { id: 'lizenztexte', label: 'Lizenztexte' },
];

function Sec({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

export default function Quellen() {
  usePageTitle('Datenquellen, Medien & Lizenzen');

  return (
    <>
      <PageHero
        title="Datenquellen, Medien &"
        highlight="Lizenzen"
        lead="Woher Geodaten, Bilder, Schriften und Software stammen und unter welcher Lizenz wir sie nutzen."
      />
      <div className={styles.wide}>
        <LegalLayout toc={TOC}>
          <Sec id="geodaten" title="Geodaten">
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Geodatenquellen">
              <table className="table">
                <caption>Verwendete Geodaten</caption>
                <thead>
                  <tr>
                    <th scope="col">Quelle</th>
                    <th scope="col">Verwendung</th>
                    <th scope="col">Lizenz</th>
                    <th scope="col">Attribution</th>
                  </tr>
                </thead>
                <tbody>
                  {GEO_SOURCES.map((g) => (
                    <tr key={g.source}>
                      <th scope="row">{g.source}</th>
                      <td>{g.use}</td>
                      <td>
                        <ExternalLink href={LICENSE_URLS[g.key]}>{g.license}</ExternalLink>
                      </td>
                      <td>{g.attribution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Alle Daten wurden bearbeitet, vereinfacht, projiziert und in Minecraft-Blöcke umgewandelt; die Welt ist
              eine Visualisierung, kein amtliches Kartenwerk. OGD und CC BY 4.0 erlauben kommerzielle Nutzung mit
              Namensnennung und Änderungshinweis. Die ODbL verlangt zusätzlich Share-Alike für abgeleitete Datenbanken;
              solche Daten stellen wir auf Anfrage unter der ODbL bereit. Exklusive Rechte an den Rohdaten beanspruchen
              wir nicht (siehe <Link to="/lizenz#rechte">Lizenz</Link>). Soweit Datenbankherstellerrechte nach §§ 76c ff
              UrhG bestehen, bleiben sie beim jeweiligen Anbieter; die Nutzung erfolgt im Rahmen der genannten Lizenzen.
            </p>
          </Sec>

          <Sec id="medien" title="Medien-Credits">
            <p>
              Die Screenshots zeigen teils generiertes Terrain, teils Bauwerke vom Alps-BTE-Community-Server; die
              Bauwerke sind Beispiele und <strong>nicht im Produkt enthalten</strong>. Die sichtbaren Minecraft-Texturen
              sind © Mojang; die Nutzung
              erfolgt nach den <ExternalLink href={LICENSE_URLS.minecraft}>Minecraft Usage Guidelines</ExternalLink>.
            </p>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Medien-Credits">
              <table className="table">
                <caption>Medien auf dieser Website</caption>
                <thead>
                  <tr>
                    <th scope="col">Medium</th>
                    <th scope="col">Typ</th>
                    <th scope="col">Urheber:in / Lizenz</th>
                  </tr>
                </thead>
                <tbody>
                  {MEDIA.map((m) => (
                    <tr key={m.medium}>
                      <th scope="row">{m.medium}</th>
                      <td>{m.type}</td>
                      <td>
                        {m.rights}
                        {m.key === 'minecraft' && '; Minecraft-Texturen © Mojang, Nutzung nach Minecraft Usage Guidelines'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Fragen zu Bildrechten: <a href={`mailto:${EMAILS.office}?subject=Bildrechte`}>{EMAILS.office}</a>.{' '}
              {DISCLAIMERS.minecraft}
            </p>
          </Sec>

          <Sec id="open-source" title="Open-Source-Software">
            <p>
              Diese Komponenten bleiben unter ihren eigenen Lizenzen nutzbar; unsere Bedingungen schränken das nicht ein.
              GPL-Komponenten liefern wir nicht selbst aus.
            </p>
            <div className="table-wrap" tabIndex={0} role="region" aria-label="Tabelle: Open-Source-Software">
              <table className="table">
                <caption>Open-Source-Komponenten von Produkt und Website</caption>
                <thead>
                  <tr>
                    <th scope="col">Komponente</th>
                    <th scope="col">Lizenz</th>
                    <th scope="col">Rechteinhaber</th>
                    <th scope="col">Hinweis</th>
                  </tr>
                </thead>
                <tbody>
                  {OSS.map((o) => (
                    <tr key={o.name}>
                      <th scope="row">
                        <ExternalLink href={o.href}>{o.name}</ExternalLink>
                      </th>
                      <td>{o.license}</td>
                      <td>{o.holder}</td>
                      <td>{o.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Sec>

          <Sec id="lizenztexte" title="Lizenztexte">
            <ul className={styles.licenses}>
              {LICENSE_LIST.map((l) => (
                <li key={l.key}>
                  <ExternalLink href={LICENSE_URLS[l.key]}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </Sec>
        </LegalLayout>
      </div>
    </>
  );
}
