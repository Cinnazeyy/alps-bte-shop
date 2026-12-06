import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, UserRound } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { LegalLayout } from '@/components/LegalLayout';
import { DemoNotice } from '@/components/DemoNotice';
import { ExternalLink } from '@/components/ExternalLink';
import { Button } from '@/components/Button';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAILS, VEREIN } from '@/data/site';
import { COMPONENT_MATRIX, MATRIX_PLANS, PLAN_MATRIX } from './Lizenz.data';
import styles from './Lizenz.module.scss';

const TOC = [
  { id: 'anbieter', label: 'Wer wir sind' },
  { id: 'gegenstand', label: 'Was du kaufst' },
  { id: 'begriffe', label: 'Begriffe' },
  { id: 'rechte', label: 'Erworbene Rechte' },
  { id: 'vorbehalt', label: 'Was bei uns bleibt' },
  { id: 'open-source', label: 'Open-Source-Komponenten' },
  { id: 'geodaten', label: 'Geodaten-Lizenzen' },
  { id: 'pflichten', label: 'Pflichten und Verbote' },
  { id: 'haftung', label: 'Haftung' },
  { id: 'gewaehrleistung', label: 'Gewährleistung und Updates' },
  { id: 'laufzeit', label: 'Laufzeit und Kündigung' },
  { id: 'widerruf', label: 'Widerrufsrecht für Verbraucher' },
  { id: 'recht', label: 'Anwendbares Recht, Gerichtsstand' },
  { id: 'streitbeilegung', label: 'Streitbeilegung' },
  { id: 'aenderungen', label: 'Änderungen, Schlussbestimmungen' },
];

const a = VEREIN.address;
const ADDRESS_LINE = `${a.co}, ${a.street}, ${a.zip} ${a.city}, ${a.country}`;

/** Heading + section wrapper so every section gets id + aria-labelledby. */
function Section({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>
        {n}. {title}
      </h2>
      {children}
    </section>
  );
}

export default function Lizenz() {
  usePageTitle('Lizenz & AGB');
  return (
    <>
      <PageHero
        title="Lizenz &"
        highlight="Nutzungsbedingungen"
        lead="Was du kaufst, was du damit tun darfst und was bei uns bleibt – transparent und in normaler Sprache."
      />
      <LegalLayout toc={TOC} version="1.0 (Demo)">
        <DemoNotice>
          Diese Lizenz- und Nutzungsbedingungen (zugleich AGB) gelten für den Demo-Shop im Rahmen der Lehrveranstaltung
          „Daten- und Informatikrecht“ (TU Wien). Es kommen keine echten Verträge zustande. Vor einem echten Verkauf
          werden sie rechtlich geprüft.
        </DemoNotice>

        <Section id="anbieter" n={1} title="Wer wir sind">
          <p>
            Anbieter und Lizenzgeber ist der Verein <strong>{VEREIN.name}</strong> („Alps BTE“, „wir“), ZVR-Zahl{' '}
            {VEREIN.zvr}, Sitz {VEREIN.seat}, {ADDRESS_LINE}, E-Mail:{' '}
            <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>. Vertreten durch den {VEREIN.representativeRole}{' '}
            {VEREIN.representative}. Weitere Angaben findest du im <Link to="/impressum">Impressum</Link>.
          </p>
          <p>
            Diese Bedingungen gelten für alle Verträge über Alps BTE Terrain zwischen uns und dir – egal ob du als
            Verbraucher:in oder als Unternehmer:in kaufst. Wo für Verbraucher:innen etwas anderes gilt, sagen wir das
            ausdrücklich. Abweichende Bedingungen von Unternehmer:innen gelten nur, wenn wir ihnen schriftlich zustimmen.
          </p>
        </Section>

        <Section id="gegenstand" n={2} title="Was du kaufst">
          <p>Mit dem Kauf erwirbst du je nach Produkt:</p>
          <ul>
            <li>
              <strong>World Pack</strong> (Einmalzahlung): einen Download des Installers, eine leere Welt, die
              vorbereitete Server-Konfiguration und einen API-Zugang im Umfang des Explorer-Plans für 12 Monate.
            </li>
            <li>
              <strong>API-Abo</strong> (Explorer, Builder, Studio): einen zeitlich begrenzten API-Zugang mit der Quote
              deines Plans.
            </li>
            <li>
              <strong>Demo</strong>: einen kostenlosen, auf eine Region in Wien (10 × 10 km) und 1.000 Requests pro Monat
              begrenzten Zugang zum Ausprobieren.
            </li>
          </ul>
          <p>
            Du kaufst <strong>keine</strong> Minecraft-Lizenz, <strong>keine</strong> Rohdaten, <strong>keine</strong>{' '}
            Gebäude oder Bauwerke aus dem Alps-BTE-Community-Server und <strong>keine</strong> exklusiven Rechte an den
            Geodaten. Für den Betrieb brauchst du eine eigene Minecraft: Java Edition und einen eigenen Server.
          </p>
          <p>
            Die Darstellung der Pläne auf der Seite <Link to="/preise">Preise</Link> ist noch kein verbindliches Angebot.
            Der Vertrag kommt zustande, wenn du im <Link to="/checkout">Checkout</Link> auf „Jetzt kaufen“ klickst und
            wir die Bestellung per E-Mail bestätigen. Alle Preise sind Endpreise inkl. gesetzlicher Umsatzsteuer.
          </p>
        </Section>

        <Section id="begriffe" n={3} title="Begriffe">
          <dl>
            <dt>World Pack</dt>
            <dd>Paket aus Installer, leerer Welt, Server-Konfiguration und 12 Monaten API-Zugang (Explorer).</dd>
            <dt>API-Abo</dt>
            <dd>Monatlich laufender Zugang zur Terrain API in den Plänen Explorer, Builder oder Studio.</dd>
            <dt>Plan</dt>
            <dd>Der von dir gebuchte Leistungsumfang (Demo, World Pack, Explorer, Builder, Studio oder B2B).</dd>
            <dt>API-Key</dt>
            <dd>Persönlicher, geheim zu haltender Schlüssel, mit dem sich dein Server bei der Terrain API anmeldet.</dd>
            <dt>Welt</dt>
            <dd>
              Die Minecraft-Welt, die auf deinem Server beim Erkunden aus Geodaten generiert wird. Sie enthält keine
              handgebauten Gebäude.
            </dd>
            <dt>Geodaten</dt>
            <dd>
              Höhen-, Gebäude-, Straßen- und Gewässerdaten Dritter (swisstopo, basemap.at, Stadt Wien, OpenStreetMap),
              die wir für die Weltgenerierung aufbereiten.
            </dd>
            <dt>Open-Source-Komponenten</dt>
            <dd>Software Dritter unter freien Lizenzen (MIT, GPLv3), die mit dem Produkt genutzt wird.</dd>
            <dt>Verbraucher:in / Unternehmer:in</dt>
            <dd>Im Sinne des § 1 Konsumentenschutzgesetz (KSchG).</dd>
          </dl>
        </Section>

        <Section id="rechte" n={4} title="Erworbene Rechte">
          <p>
            Wir räumen dir ein <strong>einfaches, nicht ausschließliches, nicht übertragbares und nicht
            unterlizenzierbares</strong> Recht ein, das Produkt im Rahmen deines Plans zu nutzen:
          </p>
          <ul>
            <li>auf deinem eigenen Minecraft-Server bzw. auf einem von dir gemieteten Server;</li>
            <li>für private Zwecke;</li>
            <li>für kommerzielle Zwecke nur, wenn dein Plan es ausdrücklich erlaubt (Builder, Studio, B2B);</li>
            <li>im Umfang der gebuchten Serveranzahl und API-Quote;</li>
            <li>
              weltweit, für die Dauer des Vertrags – beim World Pack dauerhaft für die erworbene Version von Installer,
              Welt und Konfiguration.
            </li>
          </ul>
          <p>
            Die Welt, die auf deinem Server entsteht, darfst du frei bebauen und verändern. Was du selbst darin baust,
            gehört dir. Andere Personen dürfen auf deinem Server mitspielen.
          </p>

          <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="matrix-plan-caption">
            <table className={`table ${styles.matrix}`}>
              <caption id="matrix-plan-caption">Rechte-Matrix: Was du je Plan darfst</caption>
              <thead>
                <tr>
                  <th scope="col">Recht</th>
                  {MATRIX_PLANS.map((p) => (
                    <th scope="col" key={p}>
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PLAN_MATRIX.map((row) => (
                  <tr key={row.right}>
                    <th scope="row">{row.right}</th>
                    {row.values.map((v, i) => (
                      <td key={MATRIX_PLANS[i]} className={v.startsWith('Nein') ? styles.no : undefined}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol className={styles.notes} aria-label="Anmerkungen zur Rechte-Matrix">
            <li>
              ¹ <strong>Kleiner kommerzieller Umfang (Builder):</strong> z. B. monetarisierte Videos und Streams,
              Spenden- oder Mitgliedschaftsmodelle auf deinem eigenen Server, Events. Nicht umfasst sind Auftragsarbeiten
              für Dritte und die Weitergabe der Welt an Kund:innen.
            </li>
            <li>
              ² <strong>Kommerzielle Nutzung (Studio):</strong> zusätzlich Auftragsproduktionen, Bildungs- und
              Agenturprojekte auf deinen Servern. Die Weitergabe der Welt oder des Installers an Dritte (White-Label,
              On-Prem) ist nur mit einer gesonderten B2B-Vereinbarung erlaubt.
            </li>
            <li>
              ³ <strong>Screenshots und Videos</strong> deiner eigenen Welt darfst du veröffentlichen, etwa auf YouTube
              oder Social Media. Weil die Welt auf Geodaten beruht, nenne bitte die Quellen (z. B. in der
              Videobeschreibung): „Geodaten: © swisstopo, © basemap.at, © Stadt Wien, © OpenStreetMap contributors“.
              Halte dich außerdem an die Regeln von Mojang für Minecraft-Inhalte.
            </li>
          </ol>
        </Section>

        <Section id="vorbehalt" n={5} title="Was bei uns bleibt">
          <p>
            Alle Rechte, die wir dir nicht ausdrücklich einräumen, bleiben bei uns oder bei den jeweiligen
            Rechteinhabern. Dazu gehören insbesondere:
          </p>
          <ul>
            <li>die Marke „Alps BTE“, das Logo (Cube im Hexagon), die Farbe Alps Red und das Shop-Design;</li>
            <li>Installer, Konfigurationen, Terrain API, Dokumentation, Texte, Bilder und Support-Materialien;</li>
            <li>die von uns erstellten oder aufbereiteten Datenbestände, soweit sie rechtlich geschützt sind;</li>
            <li>die Rechte Dritter an Software, Daten, Schriften und Inhalten (z. B. Mojang, swisstopo, PaperMC).</li>
          </ul>
          <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="matrix-comp-caption">
            <table className="table">
              <caption id="matrix-comp-caption">Wer welche Rechte hält – nach Komponente</caption>
              <thead>
                <tr>
                  <th scope="col">Komponente</th>
                  <th scope="col">Rechteinhaber / Lizenz</th>
                  <th scope="col">Du darfst</th>
                  <th scope="col">Du darfst nicht</th>
                </tr>
              </thead>
              <tbody>
                {COMPONENT_MATRIX.map((r) => (
                  <tr key={r.component}>
                    <th scope="row">{r.component}</th>
                    <td>{r.holder}</td>
                    <td>{r.may}</td>
                    <td>{r.mayNot}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="open-source" n={6} title="Open-Source-Komponenten">
          <p>
            Das Produkt nutzt Open-Source-Software, insbesondere <strong>TerraPlusMinus</strong> (© Build the Earth
            Germany, MIT-Lizenz; von uns für die Terrain API angepasst) und <strong>Terra--</strong> (© SmylerMC,
            MIT-Lizenz). Diese Komponenten liefern wir mit ihren Copyright- und Lizenzhinweisen aus.
          </p>
          <p>
            Der Server <strong>Paper</strong> und das Plugin <strong>FastAsyncWorldEdit</strong> stehen unter der GNU
            General Public License v3 (GPLv3). Wir liefern sie <strong>nicht</strong> mit: Der Installer lädt sie direkt
            von den offiziellen Quellen der jeweiligen Projekte herunter und zeigt dir deren Lizenz an.
          </p>
          <p>
            Für alle Open-Source-Komponenten gelten ausschließlich ihre eigenen Lizenzen. Deine Rechte aus diesen
            Lizenzen bleiben unberührt; diese Bedingungen schränken sie nicht ein. Copyright- und Lizenzhinweise darfst
            du nicht entfernen. Quellen, Versionen und Lizenztexte findest du unter{' '}
            <Link to="/quellen#open-source">Datenquellen &amp; Medien – Open Source</Link>.
          </p>
        </Section>

        <Section id="geodaten" n={7} title="Geodaten-Lizenzen">
          <p>Die Welt wird aus Geodaten folgender Anbieter generiert. Für diese Daten gelten deren Lizenzen:</p>
          <ul>
            <li>
              <strong>swisstopo</strong> (swissALTI3D, swissBUILDINGS3D, swissTLM3D, swissBATHY3D) –{' '}
              <ExternalLink href="https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices">
                OGD-Nutzungsbedingungen swisstopo
              </ExternalLink>
              , Quellenangabe „© swisstopo“;
            </li>
            <li>
              <strong>basemap.at</strong> –{' '}
              <ExternalLink href="https://creativecommons.org/licenses/by/4.0/deed.de">CC BY 4.0</ExternalLink>,
              „© basemap.at“;
            </li>
            <li>
              <strong>Stadt Wien – data.wien.gv.at</strong> (Generalisiertes Dachmodell) –{' '}
              <ExternalLink href="https://creativecommons.org/licenses/by/4.0/deed.de">CC BY 4.0</ExternalLink>,
              „© Stadt Wien – data.wien.gv.at“;
            </li>
            <li>
              <strong>OpenStreetMap</strong> (nur als Ergänzung, wo keine amtlichen Daten vorliegen) –{' '}
              <ExternalLink href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</ExternalLink>,
              „© OpenStreetMap contributors“.
            </li>
          </ul>
          <p>
            Wir haben die Daten für die Weltgenerierung bearbeitet, vereinfacht, projiziert und in Minecraft-Blöcke
            umgewandelt. Wir beanspruchen <strong>keine exklusiven Rechte</strong> an diesen Daten; du erhältst sie auch
            nicht als Rohdaten. Die vorgeschriebenen Quellenangaben musst du beibehalten. Wenn du aus der Welt eine
            Datenbank ableitest und öffentlich nutzt oder weitergibst, kann die Share-alike-Pflicht der ODbL gelten:
            Diese Datenbank müsstest du dann ebenfalls unter der ODbL anbieten. Details und vollständige Attributionen:{' '}
            <Link to="/quellen#geodaten">Datenquellen &amp; Medien – Geodaten</Link>.
          </p>
        </Section>

        <Section id="pflichten" n={8} title="Pflichten und Verbote">
          <p>Du verpflichtest dich,</p>
          <ul>
            <li>deinen API-Key geheim zu halten und uns einen Missbrauch unverzüglich zu melden;</li>
            <li>die Quellenangaben der Geodaten und die Lizenzhinweise der Open-Source-Komponenten beizubehalten;</li>
            <li>Minecraft nur mit einer eigenen, gültigen Lizenz und nach der Minecraft-EULA zu nutzen.</li>
          </ul>
          <p>Du darfst nicht:</p>
          <ul>
            <li>API-Keys weiterverkaufen, teilen oder öffentlich zugänglich machen;</li>
            <li>Rohdaten oder aus der API gewonnene Datenbestände weiterverkaufen oder als konkurrierendes Dataset anbieten;</li>
            <li>den Installer oder die Welt als eigenes Konkurrenzprodukt weiterverbreiten;</li>
            <li>Copyright-, Lizenz- oder Quellenhinweise entfernen;</li>
            <li>die Marke „Alps BTE“ oder unser Logo für eigene Produkte nutzen oder den Eindruck erwecken, mit uns verbunden zu sein;</li>
            <li>Quoten umgehen, die API automatisiert auslesen (Scraping) oder Sicherheitsmaßnahmen umgehen;</li>
            <li>das Produkt für rechtswidrige Zwecke nutzen.</li>
          </ul>
          <p>
            Bei einem schwerwiegenden Verstoß können wir den API-Key sperren und den Vertrag aus wichtigem Grund
            kündigen (siehe <a href="#laufzeit">Laufzeit und Kündigung</a>).
          </p>
        </Section>

        <Section id="haftung" n={9} title="Haftung">
          <p>
            <strong>Visualisierung, kein amtlicher Plan.</strong> Die Geodaten und die generierten Welten sind
            Visualisierungen. Sie sind keine amtlichen Pläne und nicht für Navigation, Bauplanung, Sicherheits- oder
            Rettungszwecke geeignet.
          </p>
          <h3>Unbeschränkte Haftung</h3>
          <p>
            Wir haften unbeschränkt für Schäden, die wir oder unsere Erfüllungsgehilf:innen vorsätzlich oder grob
            fahrlässig verursachen, sowie für Personenschäden (Verletzung von Leben, Körper oder Gesundheit). Die
            Haftung nach dem Produkthaftungsgesetz (PHG) und andere zwingende gesetzliche Ansprüche bleiben unberührt.
          </p>
          <h3>Leichte Fahrlässigkeit</h3>
          <ul>
            <li>
              <strong>Verbraucher:innen:</strong> Bei leichter Fahrlässigkeit haften wir – außer bei Personenschäden –
              nicht für Folgeschäden, entgangenen Gewinn und mittelbare Schäden, soweit dies nach § 6 Abs 1 Z 9 KSchG
              zulässig ist. Für die Erfüllung unserer Hauptleistungspflichten haften wir nach den gesetzlichen Regeln.
            </li>
            <li>
              <strong>Unternehmer:innen:</strong> Die Haftung für leichte Fahrlässigkeit ist ausgeschlossen, ausgenommen
              Personenschäden. Im Übrigen ist unsere Haftung je Schadensfall auf das Entgelt begrenzt, das du in den 12
              Monaten vor dem Schadensereignis an uns gezahlt hast – beim World Pack auf den Kaufpreis.
            </li>
          </ul>
          <h3>Leistungen Dritter und Verfügbarkeit</h3>
          <ul>
            <li>
              Für die inhaltliche Richtigkeit, Vollständigkeit und Aktualität der Geodaten Dritter übernehmen wir keine
              Gewähr über das hinaus, was wir in der Produktbeschreibung zusagen. Die Anbieter stellen ihre Daten
              ebenfalls ohne Gewähr bereit.
            </li>
            <li>
              Wir haften nicht für Änderungen an Minecraft durch Mojang oder Microsoft (z. B. Spiel-Updates oder geänderte
              Nutzungsbedingungen), die die Kompatibilität beeinträchtigen. Wir bemühen uns, das Produkt im Rahmen der
              Updates anzupassen.
            </li>
            <li>
              Für Server-Software Dritter, die der Installer aus offiziellen Quellen lädt (z. B. Paper,
              FastAsyncWorldEdit), und für deinen Server oder Hoster sind wir nicht verantwortlich.
            </li>
            <li>
              Wir bemühen uns um hohe Verfügbarkeit der API, garantieren aber – außer im Rahmen des SLA des Studio-Plans
              – keine unterbrechungsfreie Bereitstellung.
            </li>
          </ul>
          <p>
            <strong>Backups:</strong> Du bist für regelmäßige Sicherungen deiner Welt und Serverdaten selbst
            verantwortlich. Bei Datenverlust haften wir nur für den Aufwand, der bei ordnungsgemäßer Datensicherung zur
            Wiederherstellung nötig gewesen wäre – außer bei Vorsatz oder grober Fahrlässigkeit.
          </p>
          <p>
            Die gesetzliche Gewährleistung bleibt von diesem Abschnitt unberührt (siehe{' '}
            <a href="#gewaehrleistung">Gewährleistung und Updates</a>).
          </p>
        </Section>

        <Section id="gewaehrleistung" n={10} title="Gewährleistung und Updates">
          <p>
            <strong>Verbraucher:innen</strong> haben die gesetzlichen Gewährleistungsrechte nach dem
            Verbrauchergewährleistungsgesetz (VGG); diese werden durch diese Bedingungen weder ausgeschlossen noch
            eingeschränkt. Für einmalig bereitgestellte digitale Inhalte (Download des World Packs) beträgt die
            Gewährleistungsfrist zwei Jahre ab Bereitstellung; für fortlaufend bereitgestellte Leistungen (API-Zugang)
            haften wir für Mängel während des gesamten Bereitstellungszeitraums. Zunächst kannst du Verbesserung
            verlangen; ist das nicht möglich oder gelingt es nicht, Preisminderung oder Vertragsauflösung.
          </p>
          <p>
            <strong>Aktualisierungen:</strong> Updates, die nötig sind, damit das Produkt vertragsgemäß bleibt
            (einschließlich Sicherheitsupdates), stellen wir Verbraucher:innen für den gesetzlich vorgesehenen Zeitraum
            bereit (§ 7 VGG). Darüber hinaus sind funktionale Updates beim World Pack 12 Monate inklusive, in den
            API-Abos laufend. Installierst du ein bereitgestelltes Update nicht, haften wir nicht für Mängel, die allein
            darauf beruhen, sofern wir dich über das Update und die Folgen informiert haben.
          </p>
          <p>
            <strong>Unternehmer:innen:</strong> Die Gewährleistungsfrist beträgt 12 Monate ab Bereitstellung. Mängel
            sind uns ohne unnötigen Aufschub mitzuteilen.
          </p>
        </Section>

        <Section id="laufzeit" n={11} title="Laufzeit und Kündigung">
          <ul>
            <li>
              <strong>API-Abos</strong> laufen monatlich und verlängern sich automatisch um einen weiteren Monat. Du kannst
              sie jederzeit zum Ende des laufenden Abrechnungszeitraums kündigen – im{' '}
              <Link to="/konto">Konto</Link> oder per E-Mail an{' '}
              <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>.
            </li>
            <li>
              <strong>World Pack:</strong> Einmalzahlung. Der inkludierte API-Zugang endet nach 12 Monaten automatisch,
              ohne dass du kündigen musst. Du kannst ihn durch ein API-Abo verlängern.
            </li>
            <li>
              Nach Vertragsende deaktivieren wir den API-Key. Bereits generierte Teile deiner Welt bleiben auf deinem
              Server nutzbar; neue Bereiche können ohne aktiven API-Zugang nicht mehr generiert werden.
            </li>
            <li>
              Das Recht beider Seiten zur Kündigung aus wichtigem Grund bleibt unberührt – für uns etwa bei
              Weiterverkauf eines API-Keys oder Umgehung von Sicherheitsmaßnahmen trotz Aufforderung, dies zu
              unterlassen.
            </li>
            <li>
              Deine Kontodaten löschen wir nach Vertragsende, soweit keine gesetzlichen Aufbewahrungspflichten (z. B.
              für Rechnungen, 7 Jahre nach § 132 BAO) bestehen. Mehr dazu in der{' '}
              <Link to="/datenschutz#bestellung">Datenschutzerklärung</Link>.
            </li>
          </ul>
        </Section>

        <Section id="widerruf" n={12} title="Widerrufsrecht für Verbraucher">
          <p>
            Wenn du als Verbraucher:in einen Vertrag mit uns über das Internet abschließt, hast du nach dem Fern- und
            Auswärtsgeschäfte-Gesetz (FAGG) ein Widerrufsrecht (im Gesetz „Rücktrittsrecht“, § 11 FAGG). Für
            Unternehmer:innen gilt es nicht.
          </p>
          <h3>Wann das Widerrufsrecht vorzeitig erlischt</h3>
          <ul>
            <li>
              <strong>Digitale Inhalte (Download im World Pack):</strong> Das Widerrufsrecht erlischt, sobald wir mit der
              Bereitstellung beginnen, wenn du vorher ausdrücklich zugestimmt hast, dass wir vor Ablauf der Widerrufsfrist
              beginnen, und bestätigt hast, dass du dadurch dein Widerrufsrecht verlierst, und wir dir eine Bestätigung
              des Vertrags zur Verfügung gestellt haben (§ 18 Abs 1 Z 11 FAGG). Die Zustimmung gibst du im Checkout über
              eine eigene, nicht vorausgewählte Checkbox.
            </li>
            <li>
              <strong>Dienstleistungen (API-Abo, API-Zugang im World Pack):</strong> Verlangst du ausdrücklich, dass wir
              schon während der Widerrufsfrist mit der Leistung beginnen, kannst du trotzdem widerrufen. Du zahlst dann
              einen anteiligen Betrag für die bis zum Widerruf erbrachte Leistung (§ 16 FAGG). Ist die Leistung bereits
              vollständig erbracht, erlischt das Widerrufsrecht (§ 18 Abs 1 Z 1 FAGG).
            </li>
            <li>
              Die kostenlose <strong>Demo</strong> verursacht keine Kosten; du kannst sie jederzeit beenden.
            </li>
          </ul>

          <div className={styles.belehrung} role="region" aria-labelledby="belehrung-h">
            <h3 id="belehrung-h">Widerrufsbelehrung</h3>
            <h4>Widerrufsrecht</h4>
            <p>
              Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die
              Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.
            </p>
            <p>
              Um Ihr Widerrufsrecht auszuüben, müssen Sie uns ({VEREIN.name}, {ADDRESS_LINE}, E-Mail:{' '}
              <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>) mittels einer eindeutigen Erklärung (z. B. ein mit
              der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen,
              informieren. Sie können dafür das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht
              vorgeschrieben ist. Sie können auch die Schaltfläche „Vertrag widerrufen“ in Ihrem Konto nutzen.
            </p>
            <p>
              Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts
              vor Ablauf der Widerrufsfrist absenden.
            </p>
            <h4>Folgen des Widerrufs</h4>
            <p>
              Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben,
              unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über
              Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe
              Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde
              ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte
              berechnet.
            </p>
            <p>
              Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns
              einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der
              Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen
              im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.
            </p>
            <h4>Erlöschen des Widerrufsrechts bei digitalen Inhalten</h4>
            <p>
              Das Widerrufsrecht erlischt bei Verträgen über nicht auf einem körperlichen Datenträger gelieferte digitale
              Inhalte, wenn wir mit Ihrer ausdrücklichen Zustimmung und Ihrer Bestätigung, dass Sie dadurch Ihr
              Widerrufsrecht verlieren, und nach Zurverfügungstellung einer Vertragsbestätigung mit der Bereitstellung
              begonnen haben.
            </p>

            <div className={styles.formular} role="group" aria-labelledby="formular-h">
              <h4 id="formular-h">Muster-Widerrufsformular</h4>
              <p className={styles.formHint}>
                (Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es
                zurück.)
              </p>
              <ul className={styles.formLines}>
                <li>
                  An {VEREIN.name}, {ADDRESS_LINE}, E-Mail: {EMAILS.office}:
                </li>
                <li>
                  Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden
                  Waren (*) / die Erbringung der folgenden Dienstleistung (*)
                </li>
                <li>Bestellt am (*) / erhalten am (*)</li>
                <li>Name des/der Verbraucher(s)</li>
                <li>Anschrift des/der Verbraucher(s)</li>
                <li>Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)</li>
                <li>Datum</li>
              </ul>
              <p className={styles.formHint}>(*) Unzutreffendes streichen.</p>
            </div>
          </div>

          <h3>So widerrufst du</h3>
          <ul className={styles.ways}>
            <li>
              <Mail aria-hidden="true" />
              <span>
                Per E-Mail an <a href={`mailto:${EMAILS.office}?subject=Widerruf`}>{EMAILS.office}</a> (Betreff
                „Widerruf“)
              </span>
            </li>
            <li>
              <MapPin aria-hidden="true" />
              <span>
                Per Post an {VEREIN.name}, {ADDRESS_LINE}
              </span>
            </li>
            <li>
              <UserRound aria-hidden="true" />
              <span>Online über die Schaltfläche „Vertrag widerrufen“ in deinem Konto</span>
            </li>
          </ul>
          <Button to="/konto" variant="dark">
            Zum Konto (Vertrag widerrufen)
          </Button>
        </Section>

        <Section id="recht" n={13} title="Anwendbares Recht und Gerichtsstand">
          <p>
            Es gilt österreichisches Recht unter Ausschluss des UN-Kaufrechts (CISG) und der Verweisungsnormen des
            internationalen Privatrechts. Bist du Verbraucher:in mit gewöhnlichem Aufenthalt in einem anderen Staat,
            bleiben dir die zwingenden Verbraucherschutzbestimmungen dieses Staates erhalten.
          </p>
          <p>
            Für Klagen gegen Verbraucher:innen, die in Österreich ihren Wohnsitz, gewöhnlichen Aufenthalt oder
            Beschäftigungsort haben, ist nur das Gericht zuständig, in dessen Sprengel einer dieser Orte liegt (§ 14
            KSchG); im Übrigen gelten für Verbraucher:innen die gesetzlichen Gerichtsstände. Gegenüber
            Unternehmer:innen ist ausschließlicher Gerichtsstand das sachlich zuständige Gericht in Wien.
          </p>
        </Section>

        <Section id="streitbeilegung" n={14} title="Streitbeilegung">
          <p>
            Bei Problemen schreib uns bitte zuerst an <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a> – wir
            antworten in der Regel innerhalb weniger Werktage.
          </p>
          <p>
            Die frühere Online-Streitbeilegungsplattform (OS-Plattform) der EU wurde mit 20. Juli 2025 eingestellt und
            steht nicht mehr zur Verfügung. Als Verbraucher:in kannst du dich freiwillig an eine staatlich anerkannte
            Verbraucherschlichtungsstelle wenden, etwa die{' '}
            <ExternalLink href="https://www.ombudsstelle.at">Internet Ombudsstelle</ExternalLink> oder die{' '}
            <ExternalLink href="https://www.verbraucherschlichtung.at">Schlichtung für Verbrauchergeschäfte</ExternalLink>
            . Wir sind zur Teilnahme an einem solchen Verfahren nicht verpflichtet und entscheiden im Einzelfall, ob wir
            teilnehmen. Dein Recht, die Gerichte anzurufen, bleibt unberührt.
          </p>
        </Section>

        <Section id="aenderungen" n={15} title="Änderungen und Schlussbestimmungen">
          <p>
            Wir können diese Bedingungen anpassen, wenn sich Produkt, Rechtslage oder Technik ändern. Änderungen gelten
            für künftige Bestellungen. Für laufende Abos teilen wir dir Änderungen mindestens 30 Tage vorher per E-Mail
            mit; nachteilige Änderungen werden nur mit deiner Zustimmung wirksam. Stimmst du nicht zu, kannst du das Abo
            zum Ende des Abrechnungszeitraums kündigen.
          </p>
          <p>
            Sollte eine Bestimmung unwirksam sein, bleiben die übrigen Bestimmungen wirksam. Gegenüber
            Unternehmer:innen tritt an die Stelle der unwirksamen Bestimmung eine wirksame Regelung, die ihrem Zweck am
            nächsten kommt.
          </p>
          <p>Die jeweils aktuelle Version ist auf dieser Seite datiert und versioniert.</p>
        </Section>
      </LegalLayout>
    </>
  );
}
