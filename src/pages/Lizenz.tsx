import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { LegalLayout } from '@/components/LegalLayout';
import { DemoNotice } from '@/components/DemoNotice';
import { ExternalLink } from '@/components/ExternalLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { EMAILS, PRODUCT, VEREIN } from '@/data/site';
import { RIGHTS } from './Lizenz.data';
import styles from './Lizenz.module.scss';

const TOC = [
  { id: 'anbieter', label: 'Lizenzgeber und Vertrag' },
  { id: 'rechte', label: 'Erworbene Rechte' },
  { id: 'vorbehalt', label: 'Was beim Verein bleibt' },
  { id: 'open-source', label: 'Open Source und Geodaten' },
  { id: 'pflichten', label: 'Pflichten und Verbote' },
  { id: 'haftung', label: 'Haftung und Gewährleistung' },
  { id: 'dauer', label: 'Dauer von Lizenz und API-Zugang' },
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
          Diese Bedingungen (zugleich AGB) gelten nur für die Demo. Es kommen keine echten Verträge zustande.
        </DemoNotice>

        <Section id="anbieter" n={1} title="Lizenzgeber und Vertrag">
          <p>
            Lizenzgeber ist der Verein <strong>{VEREIN.name}</strong> („Alps BTE“, „wir“), ZVR {VEREIN.zvr},{' '}
            {ADDRESS_LINE}, E-Mail: {MAIL}, vertreten durch den {VEREIN.representativeRole} {VEREIN.representative}{' '}
            (siehe <Link to="/impressum">Impressum</Link>).
          </p>
          <p>
            Gegenstand ist <strong>{PRODUCT.name}</strong> als <strong>Einmalkauf</strong> zum Preis von{' '}
            {PRODUCT.priceLabel}: Installer, vorkonfigurierter Server mit TerraPlusMinus und leerer Welt, ein
            persönlicher API-Key ({PRODUCT.fairUse}), Updates für 12 Monate und E-Mail-Support.
            Der Kauf ist einmalig. Du erwirbst keine Minecraft-Lizenz, keine Rohdaten und keine Bauwerke vom
            Community-Server; Minecraft: Java Edition und die nötige Hardware/Infrastruktur brauchst du selbst.
          </p>
          <p>
            Der Vertrag kommt zustande, wenn du im <Link to="/checkout">Checkout</Link> auf „Zahlungspflichtig
            bestellen“ klickst und wir per E-Mail bestätigen. Preise sind Endpreise in EUR; Umsatzsteuer wird aufgrund
            der Kleinunternehmerregelung nicht ausgewiesen. „Verbraucher:in“ und „Unternehmer:in“ im Sinne des
            § 1 KSchG; abweichende AGB von Unternehmer:innen gelten nur mit schriftlicher Zustimmung.
          </p>
          <p>
            Die Zahlung erfolgt über die im Checkout angebotenen Zahlungsarten (Demo: Kreditkarte, PayPal, SEPA).
            Digitale Inhalte werden unmittelbar nach der Bestellung bereitgestellt; Versandkosten fallen nicht an.
            Vertragssprache ist Deutsch.
          </p>
        </Section>

        <Section id="rechte" n={2} title="Erworbene Rechte">
          <p>
            Du erhältst ein <strong>einfaches, nicht ausschließliches, nicht übertragbares und nicht
            unterlizenzierbares</strong> Recht, das Produkt zeitlich unbefristet für <strong>private, nicht-kommerzielle
            Zwecke auf einem (1) eigenen oder gemieteten Server</strong> zu nutzen. Die Welt darfst du frei bebauen; was
            du darin baust, gehört dir. Kommerzielle Nutzung ist nur nach Anfrage und gesonderter Vereinbarung erlaubt.
          </p>
          <div className="table-wrap" tabIndex={0} role="region" aria-labelledby="rights-caption">
            <table className="table">
              <caption id="rights-caption">Rechte im Überblick</caption>
              <thead>
                <tr>
                  <th scope="col">Nutzung</th>
                  <th scope="col">Erlaubt?</th>
                </tr>
              </thead>
              <tbody>
                {RIGHTS.map((row) => (
                  <tr key={row.use}>
                    <th scope="row">{row.use}</th>
                    <td>{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.notes}>
            ¹ Mit Quellenangabe der Geodaten (z. B. „Geodaten: © swisstopo, © basemap.at, © Stadt Wien, © OpenStreetMap contributors“) und nach den Regeln von
            Mojang.
          </p>
        </Section>

        <Section id="vorbehalt" n={3} title="Was beim Verein bleibt">
          <p>Alle nicht ausdrücklich eingeräumten Rechte bleiben bei uns oder den jeweiligen Rechteinhabern, insbesondere:</p>
          <ul>
            <li>Marke „Alps BTE“, Logo (Flaggenwürfel), Farbe Alps Red und Shop-Design;</li>
            <li>Urheber- und Nutzungsrechte an Installer, Konfiguration, Terrain API, Dokumentation, Texten und Bildern;</li>
            <li>von uns aufbereitete Datenbestände, soweit geschützt;</li>
            <li>Rechte Dritter (z. B. Mojang/Microsoft an Minecraft, Geodatenanbieter, PaperMC).</li>
          </ul>
        </Section>

        <Section id="open-source" n={4} title="Open Source und Geodaten">
          <p>
            Das Produkt nutzt unseren stark erweiterten Fork von <strong>TerraPlusMinus</strong> (MIT; Basis: © Build the
            Earth Germany) und{' '}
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
            <li>das Fair-Use-Kontingent oder Sicherheitsmaßnahmen umgehen, die API scrapen oder rechtswidrig nutzen.</li>
          </ul>
          <p>Bei schweren Verstößen können wir den API-Key sperren.</p>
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
              <strong>Verbraucher:innen:</strong> Bei leichter Fahrlässigkeit haften wir, außer bei Personenschäden,
              nicht für Folgeschäden und entgangenen Gewinn, soweit § 6 Abs 1 Z 9 KSchG dies zulässt.
            </li>
            <li>
              <strong>Unternehmer:innen:</strong> Haftung für leichte Fahrlässigkeit ist ausgeschlossen (außer
              Personenschäden); sonst begrenzt auf den Kaufpreis.
            </li>
            <li>
              Keine Gewähr für Richtigkeit und Aktualität der Geodaten Dritter, für Änderungen an Minecraft durch
              Mojang/Microsoft, für Drittsoftware (Paper, FAWE) und für unterbrechungsfreie API-Verfügbarkeit.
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

        <Section id="dauer" n={7} title="Dauer der Lizenz und des API-Zugangs">
          <ul>
            <li>
              Die <strong>Lizenz</strong> ist zeitlich unbefristet; die gekaufte Version darfst du dauerhaft nutzen.
            </li>
            <li>
              Der <strong>API-Zugang</strong> besteht, solange das Angebot betrieben wird, im Rahmen des
              Fair-Use-Kontingents; eine Einstellung kündigen wir mindestens <strong>3 Monate</strong> vorher per E-Mail
              an.
            </li>
            <li>
              Bei Verstößen gegen diese Bedingungen oder die Fair-Use-Regeln können wir den API-Key sperren. Bereits
              generierte Weltteile bleiben nutzbar. Zur Speicherdauer deiner Daten siehe{' '}
              <Link to="/datenschutz#bestellung">Datenschutz</Link>.
            </li>
          </ul>
        </Section>

        <Section id="widerruf" n={8} title="Widerrufsrecht für Verbraucher:innen">
          <p>
            Verbraucher:innen haben bei Online-Verträgen ein Rücktrittsrecht nach § 11 FAGG. Da {PRODUCT.name} ein
            digitaler Inhalt ist, <strong>erlischt</strong> es mit Beginn der Bereitstellung (Download bzw. Anzeige des
            API-Keys), wenn du im Checkout per eigener, nicht vorausgewählter Checkbox ausdrücklich zugestimmt hast, dass
            wir vor Ablauf der Widerrufsfrist beginnen, deine Kenntnis vom Verlust des Widerrufsrechts bestätigt hast
            und eine Vertragsbestätigung erhalten hast (§ 18 Abs 1 Z 11 FAGG). Der API-Zugang ist Teil dieses Kaufs.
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
              Tagen ab Eingang des Widerrufs, mit demselben Zahlungsmittel und ohne Entgelte zurück. Das Widerrufsrecht
              erlischt vorzeitig, wenn wir mit Ihrer ausdrücklichen Zustimmung und Ihrer Bestätigung der Kenntnis vom
              Verlust des Widerrufsrechts vor Ablauf der Widerrufsfrist mit der Bereitstellung der digitalen Inhalte
              begonnen haben.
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
            Du kannst deinen Widerruf auch über unsere <Link to="/widerruf">Online-Widerrufsfunktion</Link> unter
            /widerruf erklären.
          </p>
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
            Änderungen gelten nur für künftige Bestellungen; für bereits gekaufte Lizenzen gelten nachteilige Änderungen
            nur mit deiner Zustimmung. Ist eine Bestimmung unwirksam, bleibt der Rest
            wirksam.
          </p>
        </Section>
      </LegalLayout>
    </>
  );
}
