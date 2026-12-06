import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { DemoNotice } from '@/components/DemoNotice';
import { ExternalLink } from '@/components/ExternalLink';
import { usePageTitle } from '@/hooks/usePageTitle';
import { DISCLAIMERS, EMAILS, LEGAL_DATE, VEREIN } from '@/data/site';
import styles from './Impressum.module.scss';

const RIS = {
  verg: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20001917',
  gewo: 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10007517',
};

export default function Impressum() {
  usePageTitle('Impressum');
  const a = VEREIN.address;
  const mail = (
    <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>
  );

  return (
    <>
      <PageHero title="Impressum" lead="Informationen und Offenlegung nach österreichischem Recht." />

      <div className="section container--narrow">
        <div className="prose">
          <p className={styles.basis}>
            Informationen gemäß § 5 E-Commerce-Gesetz (ECG) und Offenlegung gemäß § 24 und § 25 Mediengesetz
            (MedienG). Der Verein ist nicht im Firmenbuch eingetragen; Angaben nach § 14 Unternehmensgesetzbuch (UGB)
            entfallen daher.
          </p>

          <section aria-labelledby="inhaber-h">
            <h2 id="inhaber-h">Medieninhaber und Diensteanbieter</h2>
            <dl>
              <dt>Name</dt>
              <dd>{VEREIN.name}</dd>
              <dt>Rechtsform</dt>
              <dd>{VEREIN.legalForm}</dd>
              <dt>ZVR-Zahl</dt>
              <dd>{VEREIN.zvr}</dd>
              <dt>Zuständige Vereinsbehörde</dt>
              <dd>Landespolizeidirektion Wien</dd>
              <dt>Sitz</dt>
              <dd>
                {VEREIN.seat}, {a.country}
              </dd>
              <dt>Anschrift</dt>
              <dd>
                <address>
                  {a.co}
                  <br />
                  {a.street}
                  <br />
                  {a.zip} {a.city}
                  <br />
                  {a.country}
                </address>
              </dd>
              <dt>Vertretungsbefugt</dt>
              <dd>
                {VEREIN.representativeRole} {VEREIN.representative}
              </dd>
              <dt>E-Mail</dt>
              <dd>{mail}</dd>
              <dt>Kontaktformular</dt>
              <dd>
                <Link to="/kontakt">Zur Kontaktseite</Link>
              </dd>
            </dl>
          </section>

          <section aria-labelledby="zweck-h">
            <h2 id="zweck-h">Vereinszweck und Unternehmensgegenstand</h2>
            <dl>
              <dt>Vereinszweck</dt>
              <dd>{VEREIN.purpose}</dd>
              <dt>Unternehmensgegenstand des Shops</dt>
              <dd>
                Vertrieb digitaler Produkte (Alps BTE Terrain World Pack) und Bereitstellung von API-Diensten für die
                Generierung von Minecraft-Welten aus offenen Geodaten; Herausgabe dieser Website zur Förderung des
                Vereinszwecks.
              </dd>
            </dl>
          </section>

          <section aria-labelledby="gewerbe-h">
            <h2 id="gewerbe-h">Gewerbe, Umsatzsteuer und Aufsicht</h2>
            <div className={styles.callout} role="note" aria-label="Hinweis zur Demo-Website">
              <Info aria-hidden="true" />
              <p>
                <strong>Für diese Demo-Website:</strong> Keine Gewerbeberechtigung und keine UID angegeben – vor
                echtem Betrieb zu prüfen (Gewerbebehörde: Magistrat der Stadt Wien).
              </p>
            </div>
            <dl>
              <dt>Gewerbeberechtigung</dt>
              <dd>keine angegeben (vor echtem Betrieb zu prüfen)</dd>
              <dt>Gewerbebehörde</dt>
              <dd>Magistrat der Stadt Wien (im Fall einer Gewerbeanmeldung)</dd>
              <dt>UID-Nummer</dt>
              <dd>
                keine angegeben. Die Preise im Demo-Shop sind inkl. 20 % USt. ausgewiesen; der umsatzsteuerliche
                Status des Vereins wird vor echtem Betrieb geprüft.
              </dd>
              <dt>Aufsichtsbehörde</dt>
              <dd>Landespolizeidirektion Wien als Vereinsbehörde</dd>
              <dt>Kammerzugehörigkeit</dt>
              <dd>keine</dd>
              <dt>Anwendbare Rechtsvorschriften</dt>
              <dd>
                <ExternalLink href={RIS.verg}>Vereinsgesetz 2002 (VerG)</ExternalLink>,{' '}
                <ExternalLink href={RIS.gewo}>Gewerbeordnung 1994 (GewO)</ExternalLink> – abrufbar im
                Rechtsinformationssystem des Bundes (RIS)
              </dd>
            </dl>
          </section>

          <section aria-labelledby="medieng-h">
            <h2 id="medieng-h">Offenlegung nach § 25 Mediengesetz</h2>
            <dl>
              <dt>Medieninhaber und Herausgeber</dt>
              <dd>
                {VEREIN.name}, Sitz {VEREIN.seat}
              </dd>
              <dt>Vorstand</dt>
              <dd>
                {VEREIN.representativeRole}: {VEREIN.representative}
              </dd>
              <dt>Vereinszweck</dt>
              <dd>siehe oben</dd>
              <dt>Beteiligungen</dt>
              <dd>keine</dd>
              <dt>Grundlegende Richtung</dt>
              <dd>
                Information über Alps BTE Terrain und dessen Vertrieb sowie über das Alps-BTE-Projekt; Förderung des
                Vereinszwecks. Keine politische Ausrichtung.
              </dd>
            </dl>
          </section>

          <section aria-labelledby="streit-h">
            <h2 id="streit-h">Verbraucherstreitbeilegung</h2>
            <p>
              Die Online-Streitbeilegungsplattform der EU wurde mit 20. Juli 2025 eingestellt. Verbraucher:innen können
              sich freiwillig an eine staatlich anerkannte Schlichtungsstelle wenden, etwa die{' '}
              <ExternalLink href="https://www.ombudsstelle.at">Internet Ombudsstelle</ExternalLink>. Wir sind zur
              Teilnahme nicht verpflichtet. Am schnellsten erreichst du uns direkt unter {mail}. Mehr dazu in den{' '}
              <Link to="/lizenz#streitbeilegung">Lizenz- und Nutzungsbedingungen</Link>.
            </p>
          </section>

          <section aria-labelledby="haftung-h">
            <h2 id="haftung-h">Haftung für Inhalte und Links</h2>
            <p>
              Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und
              Aktualität übernehmen wir dennoch keine Gewähr. Diese Website enthält Links zu externen Websites, auf deren
              Inhalte wir keinen Einfluss haben; für diese Inhalte ist der jeweilige Anbieter verantwortlich. Zum
              Zeitpunkt der Verlinkung waren keine Rechtsverstöße erkennbar. Werden uns Rechtsverletzungen bekannt,
              entfernen wir die betreffenden Links umgehend (§ 17 ECG).
            </p>
          </section>

          <section aria-labelledby="urheber-h">
            <h2 id="urheber-h">Urheberrecht</h2>
            <p>
              Texte, Grafiken, Logo und Gestaltung dieser Website sind urheberrechtlich geschützt. Eine Vervielfältigung,
              Bearbeitung oder Verbreitung außerhalb der gesetzlichen Grenzen bedarf unserer Zustimmung. Ausgenommen sind
              Open-Source- und Open-Data-Inhalte, die unter ihren jeweiligen Lizenzen stehen. Quellen, Lizenzen und
              Bildnachweise findest du auf der Seite <Link to="/quellen">Datenquellen &amp; Medien</Link>.
            </p>
          </section>

          <section aria-labelledby="disclaimer-h">
            <h2 id="disclaimer-h">Minecraft und BuildTheEarth</h2>
            <p>{DISCLAIMERS.minecraft} Minecraft ist eine Marke von Mojang Synergies AB.</p>
            <p>{DISCLAIMERS.bte}</p>
            <p>{DISCLAIMERS.build}</p>
          </section>

          <section aria-labelledby="demo-h">
            <h2 id="demo-h">Hinweis: Lehrveranstaltung und Demo</h2>
            <DemoNotice />
            <p>
              Diese Website ist ein Praxisbeispiel für die Lehrveranstaltung „Daten- und Informatikrecht“ an der TU Wien.
              Sie stellt einen möglichen Webshop des Vereins dar; Bestellungen, Zahlungen, Konten und API-Keys sind
              simuliert.
            </p>
          </section>

          <p className={styles.stand}>Stand: {LEGAL_DATE}</p>
        </div>
      </div>
    </>
  );
}
