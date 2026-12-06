import { Check, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { DISCLAIMERS } from '@/data/site';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PLAN_INFO, eur2, type PlanInfo } from './Preise.data';
import styles from './Preise.module.scss';

const B2B = {
  name: 'B2B Custom',
  tagline: 'Für Gemeinden, Bildungseinrichtungen und größere Projekte.',
  features: ['Mehr als 10 Server', 'On-Prem/White-Label', 'Schulung', 'Individuelle Daten'],
};

/** Comparison rows – values per plan id (briefing E.3). */
const COMPARE: { label: string; values: Record<string, string> }[] = [
  {
    label: 'Preis (inkl. 20 % USt.)',
    values: { demo: '0 €', world: '39 € einmalig', explorer: '9,90 €/Monat', builder: '24,90 €/Monat', studio: '79 €/Monat' },
  },
  { label: 'Server', values: { demo: '1', world: '1', explorer: '1', builder: '3', studio: '10' } },
  {
    label: 'Datenvolumen',
    values: { demo: '500 MB', world: '5 GB/Monat', explorer: '5 GB/Monat', builder: '25 GB/Monat', studio: '100 GB/Monat' },
  },
  {
    label: 'API-Requests pro Monat',
    values: { demo: '1.000', world: '100.000', explorer: '100.000', builder: '500.000', studio: '2.000.000' },
  },
  {
    label: 'Support',
    values: { demo: 'Community', world: 'E-Mail', explorer: 'Community', builder: 'Priority', studio: 'Priority + SLA' },
  },
  {
    label: 'Kommerzielle Nutzung',
    values: { demo: 'Nein', world: 'Nein', explorer: 'Nein', builder: 'Klein', studio: 'Ja' },
  },
  { label: 'SLA (Verfügbarkeit)', values: { demo: '–', world: '–', explorer: '–', builder: '–', studio: '99,5 %' } },
  {
    label: 'Zahlung auf Rechnung',
    values: { demo: '–', world: 'Nein', explorer: 'Nein', builder: 'Nein', studio: 'Ja' },
  },
  {
    label: 'Updates',
    values: { demo: '–', world: '12 Monate', explorer: 'laufend', builder: 'laufend', studio: 'laufend' },
  },
  {
    label: 'Laufzeit',
    values: {
      demo: '–',
      world: 'Einmalzahlung',
      explorer: 'monatlich kündbar',
      builder: 'monatlich kündbar',
      studio: 'monatlich kündbar',
    },
  },
];

function PlanCard({ plan }: { plan: PlanInfo }) {
  const headingId = `plan-${plan.id}`;
  return (
    <li className={`${styles.card} ${plan.popular ? styles.popular : ''}`}>
      <article aria-labelledby={headingId} className={styles.cardInner}>
        <h3 id={headingId} className={styles.cardTitle}>
          {plan.name}
        </h3>
        {plan.popular && <p className={styles.badge}>Beliebt</p>}
        <p className={styles.tagline}>{plan.tagline}</p>
        <p className={styles.price}>
          <span className={styles.amount}>{plan.price === 0 ? '0 €' : eur2(plan.price)}</span>{' '}
          <span className={styles.unit}>{plan.unit}</span>
        </p>
        <p className={styles.vat}>{plan.price === 0 ? 'Keine Zahlung erforderlich' : 'inkl. 20 % USt.'}</p>
        <ul className={styles.features}>
          {plan.features.map((f) => (
            <li key={f}>
              <Check aria-hidden="true" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <Button
          to={`/checkout?plan=${plan.id}`}
          variant={plan.popular ? 'primary' : 'dark'}
          className={styles.cta}
        >
          {plan.cta}
        </Button>
      </article>
    </li>
  );
}

export default function Preise() {
  usePageTitle('Preise');
  return (
    <>
      <PageHero
        title="Fair. Transparent."
        highlight="Monatlich kündbar."
        lead="Starte kostenlos mit der Demo oder sichere dir das World Pack. Für Communities und Studios gibt es Abos mit mehr Servern und Datenvolumen."
      />

      <section className="section" aria-labelledby="plaene">
        <div className="container">
          <DemoNotice>
            Alle Preise sind Demo-Werte im Rahmen der Lehrveranstaltung „Daten- und Informatikrecht“ (TU Wien). Es
            kommt kein Vertrag zustande und es wird keine Zahlung ausgeführt.
          </DemoNotice>

          <div className={styles.headSpace}>
            <SectionHeading
              id="plaene"
              eyebrow="Pläne"
              title="Wähle deinen"
              highlight="Plan"
              lead="Alle Preise in Euro inkl. 20 % USt. Keine Versandkosten – alle Produkte werden digital bereitgestellt."
            />
          </div>

          <ul className={styles.grid} role="list">
            {PLAN_INFO.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
            <li className={`${styles.card} ${styles.b2b}`}>
              <article aria-labelledby="plan-b2b" className={styles.cardInner}>
                <h3 id="plan-b2b" className={styles.cardTitle}>
                  {B2B.name}
                </h3>
                <p className={styles.tagline}>{B2B.tagline}</p>
                <p className={styles.price}>
                  <span className={styles.amount}>auf Anfrage</span>
                </p>
                <p className={styles.vat}>Individuelles Angebot</p>
                <ul className={styles.features}>
                  {B2B.features.map((f) => (
                    <li key={f}>
                      <Check aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button to="/kontakt" variant="outline-light" icon={<Mail aria-hidden="true" />} className={styles.cta}>
                  Kontakt aufnehmen
                </Button>
              </article>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section--gray" aria-labelledby="vergleich">
        <div className="container">
          <SectionHeading
            id="vergleich"
            eyebrow="Vergleich"
            title="Alle Pläne im"
            highlight="Überblick"
            lead="Auf kleinen Bildschirmen kannst du die Tabelle seitlich scrollen."
          />
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Vergleichstabelle der Pläne">
            <table className={`table ${styles.compare}`}>
              <caption>Leistungen und Preise der Pläne im Vergleich (Demo-Werte, inkl. 20 % USt.)</caption>
              <thead>
                <tr>
                  <th scope="col">Leistung</th>
                  {PLAN_INFO.map((p) => (
                    <th scope="col" key={p.id} className={p.popular ? styles.colPopular : undefined}>
                      {p.name}
                      {p.popular && <span className={styles.thBadge}> (beliebt)</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {PLAN_INFO.map((p) => (
                      <td key={p.id} className={p.popular ? styles.colPopular : undefined}>
                        {row.values[p.id]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="hinweise">
        <div className="container">
          <SectionHeading id="hinweise" eyebrow="Hinweise" title="Gut zu" highlight="wissen" />
          <div className={styles.notes}>
            <article className={styles.note} aria-labelledby="h-preise">
              <h3 id="h-preise">Preise und Umsatzsteuer</h3>
              <p>
                Alle Preise in Euro inkl. 20 % USt. Es fallen keine Versandkosten an. Der USt.-Status des Vereins wird
                vor Veröffentlichung geprüft. Unternehmen erhalten auf Wunsch eine Rechnung mit UID-Nummer.
              </p>
            </article>
            <article className={styles.note} aria-labelledby="h-laufzeit">
              <h3 id="h-laufzeit">Laufzeit und Kündigung</h3>
              <p>
                Abos sind monatlich zum Ende des Abrechnungszeitraums kündbar – jederzeit im{' '}
                <Link to="/konto">Konto</Link>. Das World Pack ist eine Einmalzahlung; der API-Zugang ist 12 Monate
                inklusive und verlängert sich nicht automatisch.
              </p>
            </article>
            <article className={styles.note} aria-labelledby="h-widerruf">
              <h3 id="h-widerruf">Widerrufsrecht bei digitalen Inhalten</h3>
              <p>
                Verbraucher:innen haben grundsätzlich ein 14-tägiges Widerrufsrecht. Bei digitalen Inhalten erlischt es
                nach § 18 FAGG, wenn du ausdrücklich zustimmst, dass wir vor Ablauf der Widerrufsfrist mit der
                Ausführung beginnen, und bestätigst, dass du dadurch dein Widerrufsrecht verlierst. Dafür gibt es im
                Checkout eine eigene Checkbox. Details: <Link to="/lizenz#widerruf">Widerrufsbelehrung</Link>.
              </p>
            </article>
            <article className={styles.note} aria-labelledby="h-demo">
              <h3 id="h-demo">Demo-Preise</h3>
              <p>
                Dieser Shop ist eine Demo. Preise und Leistungen sind Beispielwerte, Bestellungen werden nicht
                ausgeführt. {DISCLAIMERS.minecraft}
              </p>
            </article>
          </div>
          <nav className={styles.links} aria-label="Rechtliche Informationen zu Preisen">
            <ul>
              <li>
                <Link to="/lizenz">Lizenz &amp; AGB</Link>
              </li>
              <li>
                <Link to="/lizenz#widerruf">Widerruf</Link>
              </li>
              <li>
                <Link to="/datenschutz">Datenschutz</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
