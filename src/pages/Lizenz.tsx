import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { LegalLayout } from '@/components/LegalLayout';
import { DemoNotice } from '@/components/DemoNotice';
import { ExternalLink } from '@/components/ExternalLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAILS, VEREIN } from '@/data/site';
import { MATRIX_PLANS, PLAN_MATRIX } from './Lizenz.data';
import styles from './Lizenz.module.scss';

const TOC = [
  { id: 'anbieter', label: 'Lizenzgeber und Vertrag' },
  { id: 'rechte', label: 'Erworbene Rechte' },
  { id: 'vorbehalt', label: 'Was beim Verein bleibt' },
  { id: 'open-source', label: 'Open Source und Geodaten' },
  { id: 'pflichten', label: 'Pflichten und Verbote' },
  { id: 'haftung', label: 'Haftung und Gewährleistung' },
  { id: 'laufzeit', label: 'Laufzeit und Kündigung' },
  { id: 'widerruf', label: 'Widerrufsrecht' },
  { id: 'recht', label: 'Recht und Gerichtsstand' },
  { id: 'streitbeilegung', label: 'Streitbeilegung' },
  { id: 'aenderungen', label: 'Änderungen' },
];

const a = VEREIN.address;
const ADDRESS_LINE = `${a.co}, ${a.street}, ${a.zip} ${a.city}, ${a.country}`;
const MAIL = <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>;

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
        lead="Was du kaufst, was du damit tun darfst und was beim Verein bleibt."
      />
      <LegalLayout toc={TOC} version="1.0 (Demo)">
        <DemoNotice>
          Diese Bedingungen (zugleich AGB) gelten für den Demo-Shop der LVA „Daten- und Informatikrecht“ (TU Wien). Es
          kommen keine echten Verträge zustande.
        </DemoNotice>

        <Section id="anbieter" n={1} title="Lizenzgeber und Vertrag">
          <p>
            Lizenzgeber ist der Verein <strong>{VEREIN.name}</strong> („Alps BTE“, „wir“), ZVR {VEREIN.zvr},{' '}
            {ADDRESS_LINE}, E-Mail: {MAIL}, vertreten durch den {VEREIN.representativeRole} {VEREIN.representative}{' '}
            (siehe <Link to="/impressum">Impressum</Link>).
          </p>
          <p>
            Gegenstand ist <strong>Alps BTE Terrain</strong>: das <strong>World Pack</strong> (Installer, leere Welt,
            Server-Konfiguration und 12 Monate API-Zugang im Umfang „Explorer“), <strong>API-Abos</strong> (Explorer,
            Builder, Studio) und eine kostenlose <strong>Demo</strong>. Du erwirbst keine Minecraft-Lizenz, keine
            Rohdaten und keine Bauwerke vom Community-Server; Minecraft: Java Edition und einen Server brauchst du selbst.
          </p>
          <p>
            Der Vertrag kommt zustande, wenn du im <Link to="/checkout">Checkout</Link> auf „Jetzt kaufen“ klickst und
            wir per E-Mail bestätigen. Preise sind Endpreise inkl. USt. „Verbraucher:in“ und „Unternehmer:in“ im Sinne des
            § 1 KSchG; abweichende AGB von Unternehmer:innen gelten nur mit schriftlicher Zustimmung.
          </p>
        </Section>

        <Section id="rechte" n={2} title="Erworbene Rechte">
          <p>
            Du erhältst ein <strong>einfaches, nicht ausschließliches, nicht übertragbares und nicht
            unterlizenzierbares</strong> Recht, das Produkt weltweit im Umfang deines Plans auf eigenen oder gemieteten
            Servern zu nutzen – für die Vertragsdauer, beim World Pack dauerhaft für die gekaufte Version. Die Welt darfst
            du frei bebauen; was du darin baust, gehört dir.
          </p>
          <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="matrix-caption">
            <table className={`table ${styles.matrix}`}>
              <caption id="matrix-caption">Rechte-Matrix je Plan</caption>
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
                      <td key={MATRIX_PLANS[i]}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.notes}>
            ¹ Builder: z. B. monetarisierte Videos/Streams, Spenden- oder Mitgliedsmodelle am eigenen Server – keine
            Auftragsarbeiten für Dritte. ² Studio: zusätzlich Auftrags-, Bildungs- und Agenturprojekte auf deinen
            Servern; Weitergabe an Dritte (White-Label) nur mit B2B-Vertrag. ³ Mit Quellenangabe der Geodaten (z. B.
            „Geodaten: © swisstopo, © basemap.at, © Stadt Wien, © OpenStreetMap contributors“) und nach den Regeln von
            Mojang.
          </p>
        </Section>

        <Section id="vorbehalt" n={3} title="Was beim Verein bleibt">
          <p>Alle nicht ausdrücklich eingeräumten Rechte bleiben bei uns oder den jeweiligen Rechteinhabern, insbesondere:</p>
          <ul>
            <li>Marke „Alps BTE“, Logo (Cube im Hexagon), Farbe Alps Red und Shop-Design;</li>
            <li>Urheber- und Nutzungsrechte an Installer, Konfiguration, Terrain API, Dokumentation, Texten und Bildern;</li>
            <li>von uns aufbereitete Datenbestände, soweit geschützt;</li>
            <li>Rechte Dritter (z. B. Mojang/Microsoft an Minecraft, Geodatenanbieter, PaperMC).</li>
          </ul>
        </Section>

        <Section id="open-source" n={4} title="Open Source und Geodaten">
          <p>
            Das Produkt nutzt <strong>TerraPlusMinus</strong> (© Build the Earth Germany, MIT; von uns angepasst) und{' '}
            <strong>Terra--</strong> (© SmylerMC, MIT). <strong>Paper</strong> und <strong>FastAsyncWorldEdit</strong>{' '}
            (GPLv3) liefern wir nicht mit; der Installer lädt sie von den offiziellen Quellen. Für diese Komponenten
            gelten ausschließlich ihre Lizenzen; diese Bedingungen schränken sie nicht ein.
          </p>
          <p>
            Die Welt entsteht aus Geodaten von swisstopo (OGD), basemap.at und Stadt Wien (CC BY 4.0) sowie
            OpenStreetMap (ODbL 1.0). Wir beanspruchen daran keine exklusiven Rechte. Quellenangaben sind beizubehalten;
            für abgeleitete, öffentlich genutzte Datenbanken kann das Share-alike der ODbL gelten. Details und Lizenztexte:{' '}
            <Link to="/quellen">Datenquellen &amp; Medien</Link>.
          </p>
        </Section>

        <Section id="pflichten" n={5} title="Pflichten und Verbote">
          <p>Du hältst deinen API-Key geheim, meldest Missbrauch und nutzt Minecraft nur mit eigener Lizenz. Verboten ist:</p>
          <ul>
            <li>API-Keys teilen, weiterverkaufen oder veröffentlichen;</li>
            <li>Rohdaten oder API-Daten weiterverkaufen oder als konkurrierendes Dataset anbieten;</li>
            <li>Installer oder Welt als eigenes Produkt weiterverbreiten;</li>
            <li>Copyright-, Lizenz- oder Quellenhinweise entfernen;</li>
            <li>unsere Marke für eigene Produkte nutzen oder eine Verbindung zu uns vortäuschen;</li>
            <li>Quoten oder Sicherheitsmaßnahmen umgehen, die API scrapen oder rechtswidrig nutzen.</li>
          </ul>
          <p>Bei schweren Verstößen können wir den Key sperren und aus wichtigem Grund kündigen.</p>
        </Section>

        <Section id="haftung" n={6} title="Haftung und Gewährleistung">
          <p>
            Die generierten Welten sind Visualisierungen, keine amtlichen Pläne, und nicht für Navigation, Bauplanung oder
            Sicherheitszwecke geeignet.
          </p>
          <ul>
            <li>
              <strong>Unbeschränkt</strong> haften wir bei Vorsatz, grober Fahrlässigkeit und für Personenschäden. Die
              Haftung nach dem Produkthaftungsgesetz (PHG) und andere zwingende Ansprüche bleiben unberührt.
            </li>
            <li>
              <strong>Verbraucher:innen:</strong> Bei leichter Fahrlässigkeit haften wir – außer bei Personenschäden –
              nicht für Folgeschäden und entgangenen Gewinn, soweit § 6 Abs 1 Z 9 KSchG dies zulässt.
            </li>
            <li>
              <strong>Unternehmer:innen:</strong> Haftung für leichte Fahrlässigkeit ist ausgeschlossen (außer
              Personenschäden); sonst begrenzt auf das in den letzten 12 Monaten gezahlte Entgelt.
            </li>
            <li>
              Keine Gewähr für Richtigkeit und Aktualität der Geodaten Dritter, für Änderungen an Minecraft durch
              Mojang/Microsoft, für Drittsoftware (Paper, FAWE) und – außer im SLA des Studio-Plans – für
              unterbrechungsfreie API-Verfügbarkeit.
            </li>
            <li>Für Backups deiner Welt bist du selbst verantwortlich.</li>
          </ul>
          <p>
            <strong>Gewährleistung:</strong> Verbraucher:innen haben die gesetzlichen Rechte nach dem
            Verbrauchergewährleistungsgesetz (VGG), die hier weder ausgeschlossen noch eingeschränkt werden (2 Jahre für
            den Download; beim API-Zugang für die gesamte Bereitstellungsdauer; Updates nach § 7 VGG). Für
            Unternehmer:innen gilt eine Frist von 12 Monaten.
          </p>
        </Section>

        <Section id="laufzeit" n={7} title="Laufzeit und Kündigung">
          <ul>
            <li>
              <strong>API-Abos</strong> verlängern sich monatlich und sind jederzeit zum Ende des Abrechnungszeitraums per
              E-Mail an {MAIL} kündbar.
            </li>
            <li>
              Beim <strong>World Pack</strong> endet der API-Zugang nach 12 Monaten automatisch.
            </li>
            <li>
              Nach Vertragsende wird der API-Key deaktiviert; bereits generierte Weltteile bleiben nutzbar. Die Kündigung
              aus wichtigem Grund bleibt unberührt. Zur Speicherdauer deiner Daten siehe{' '}
              <Link to="/datenschutz#bestellung">Datenschutz</Link>.
            </li>
          </ul>
        </Section>

        <Section id="widerruf" n={8} title="Widerrufsrecht für Verbraucher:innen">
          <p>
            Verbraucher:innen haben bei Online-Verträgen ein Rücktrittsrecht nach § 11 FAGG. Es{' '}
            <strong>erlischt</strong> beim Download (World Pack), wenn du im Checkout per eigener, nicht vorausgewählter
            Checkbox ausdrücklich dem sofortigen Beginn zugestimmt, den Verlust des Widerrufsrechts bestätigt und eine
            Vertragsbestätigung erhalten hast (§ 18 Abs 1 Z 11 FAGG). Beim API-Zugang zahlst du bei Widerruf nach
            vorzeitigem Beginn einen anteiligen Betrag (§ 16 FAGG).
          </p>

          <div className={styles.belehrung}>
            <h3>Widerrufsbelehrung</h3>
            <p>
              Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Frist
              beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses. Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (
              {VEREIN.name}, {ADDRESS_LINE}, E-Mail: {EMAILS.office}) mittels einer eindeutigen Erklärung (z. B. Brief
              oder E-Mail) über Ihren Entschluss informieren. Sie können dafür das Muster-Widerrufsformular verwenden, das
              jedoch nicht vorgeschrieben ist. Zur Fristwahrung reicht die rechtzeitige Absendung.
            </p>
            <p>
              <strong>Folgen des Widerrufs:</strong> Wir zahlen alle Zahlungen unverzüglich, spätestens binnen vierzehn
              Tagen ab Eingang des Widerrufs, mit demselben Zahlungsmittel und ohne Entgelte zurück. Haben Sie verlangt,
              dass die Dienstleistung während der Widerrufsfrist beginnt, zahlen Sie einen angemessenen Betrag für den
              bis zum Widerruf erbrachten Anteil. Bei digitalen Inhalten erlischt das Widerrufsrecht unter den oben
              genannten Voraussetzungen.
            </p>
            <h3>Muster-Widerrufsformular</h3>
            <p className={styles.formular}>
              An {VEREIN.name}, {ADDRESS_LINE}, E-Mail: {EMAILS.office}:<br />
              Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden
              Waren (*) / die Erbringung der folgenden Dienstleistung (*)
              <br />
              Bestellt am (*) / erhalten am (*)
              <br />
              Name und Anschrift des/der Verbraucher(s)
              <br />
              Unterschrift (nur bei Mitteilung auf Papier), Datum
              <br />
              (*) Unzutreffendes streichen.
            </p>
          </div>
          <p>
            So widerrufst du: per E-Mail an{' '}
            <a href={`mailto:${EMAILS.office}?subject=Widerruf`}>{EMAILS.office}</a> (Betreff „Widerruf“) oder per Post
            an die obige Adresse.
          </p>
        </Section>

        <Section id="recht" n={9} title="Anwendbares Recht und Gerichtsstand">
          <p>
            Es gilt österreichisches Recht ohne UN-Kaufrecht und Verweisungsnormen; zwingender Verbraucherschutz deines
            Aufenthaltsstaates bleibt erhalten. Für Verbraucher:innen gelten die gesetzlichen Gerichtsstände (§ 14 KSchG),
            für Unternehmer:innen das sachlich zuständige Gericht in Wien.
          </p>
        </Section>

        <Section id="streitbeilegung" n={10} title="Streitbeilegung">
          <p>
            Bitte wende dich zuerst an {MAIL}. Die EU-Online-Streitbeilegungsplattform wurde am 20. Juli 2025
            eingestellt. Verbraucher:innen können sich an eine Schlichtungsstelle wie die{' '}
            <ExternalLink href="https://www.ombudsstelle.at">Internet Ombudsstelle</ExternalLink> wenden; wir sind zur
            Teilnahme nicht verpflichtet.
          </p>
        </Section>

        <Section id="aenderungen" n={11} title="Änderungen und Schlussbestimmungen">
          <p>
            Änderungen gelten für künftige Bestellungen. Bei laufenden Abos informieren wir 30 Tage vorher per E-Mail;
            nachteilige Änderungen gelten nur mit deiner Zustimmung. Ist eine Bestimmung unwirksam, bleibt der Rest
            wirksam.
          </p>
        </Section>
      </LegalLayout>
    </>
  );
}
