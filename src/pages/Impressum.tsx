import { Link } from 'react-router-dom';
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
  const mail = <a href={`mailto:${EMAILS.office}`}>{EMAILS.office}</a>;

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
                <small>Anschrift laut Vereinsregister (Privatadresse).</small>
              </dd>
              <dt>Vertretungsbefugt</dt>
              <dd>
                {VEREIN.representativeRole} {VEREIN.representative}. Schriftliche Ausfertigungen des Vereins bedürfen
                gemäß § 13 Abs 2 der Statuten der Unterschriften von Obmann/Obfrau und Schriftführer/in, in
                Geldangelegenheiten von Obmann/Obfrau und Kassier/in.
              </dd>
              <dt>E-Mail</dt>
              <dd>{mail}</dd>
              <dt>Telefon</dt>
              <dd>
                <a href={`tel:${VEREIN.phoneHref}`}>{VEREIN.phone}</a>
              </dd>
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
                Vertrieb des digitalen Produkts Alps BTE Terrain (Einmalkauf) samt API-Zugang für die
                Generierung von Minecraft-Welten aus offenen Geodaten; Herausgabe dieser Website zur Förderung des
                Vereinszwecks.
              </dd>
            </dl>
          </section>

          <section aria-labelledby="gewerbe-h">
            <h2 id="gewerbe-h">Gewerbe, Umsatzsteuer und Aufsicht</h2>
            <dl>
              <dt>Gewerbe</dt>
              <dd>{VEREIN.trade}</dd>
              <dt>Gewerbebehörde</dt>
              <dd>{VEREIN.tradeAuthority}</dd>
              <dt>UID-Nummer</dt>
              <dd>{VEREIN.uid}</dd>
              <dt>Umsatzsteuer</dt>
              <dd>{VEREIN.vat}</dd>
              <dt>Aufsichtsbehörde</dt>
              <dd>Landespolizeidirektion Wien als Vereinsbehörde</dd>
              <dt>Kammerzugehörigkeit</dt>
              <dd>keine</dd>
              <dt>Rechtsvorschriften</dt>
              <dd>
                <ExternalLink href={RIS.verg}>Vereinsgesetz 2002</ExternalLink>,{' '}
                <ExternalLink href={RIS.gewo}>Gewerbeordnung 1994</ExternalLink> (RIS)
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
              Die EU-Online-Streitbeilegungsplattform wurde am 20. Juli 2025 eingestellt. Verbraucher:innen können sich
              an eine Schlichtungsstelle wie die{' '}
              <ExternalLink href="https://www.ombudsstelle.at">Internet Ombudsstelle</ExternalLink> wenden; wir sind zur
              Teilnahme nicht verpflichtet (siehe <Link to="/lizenz#streitbeilegung">Lizenz</Link>).
            </p>
          </section>

          <section aria-labelledby="haftung-h">
            <h2 id="haftung-h">Haftung und Urheberrecht</h2>
            <p>
              Für Richtigkeit und Aktualität der Inhalte übernehmen wir keine Gewähr. Für verlinkte externe Seiten ist der
              jeweilige Anbieter verantwortlich; rechtswidrige Links entfernen wir nach Kenntnis umgehend (§ 17 ECG).
              Texte, Grafiken, Logo und Gestaltung sind urheberrechtlich geschützt; ausgenommen sind Open-Source- und
              Open-Data-Inhalte unter ihren Lizenzen. Nachweise: <Link to="/quellen">Datenquellen &amp; Medien</Link>.
            </p>
          </section>

          <section aria-labelledby="disclaimer-h">
            <h2 id="disclaimer-h">Hinweise</h2>
            <p>
              {DISCLAIMERS.minecraft} Minecraft ist eine Marke von Mojang Synergies AB. {DISCLAIMERS.bte}
            </p>
            <DemoNotice />
          </section>

          <p className={styles.stand}>Stand: {LEGAL_DATE}</p>
        </div>
      </div>
    </>
  );
}
