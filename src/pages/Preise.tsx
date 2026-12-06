import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { DISCLAIMERS } from '@/data/site';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PLAN_INFO, eur2 } from './Preise.data';
import styles from './Preise.module.scss';

export default function Preise() {
  usePageTitle('Preise');
  return (
    <>
      <PageHero
        title="Preise und"
        highlight="Pläne"
        lead="Kostenlose Demo, World Pack als Einmalkauf oder ein monatlich kündbares API-Abo."
      />

      <section className="section" aria-labelledby="plaene">
        <div className="container">
          <DemoNotice>
            Alle Preise sind Demo-Werte im Rahmen der Lehrveranstaltung „Daten- und Informatikrecht“ (TU Wien). Es
            kommt kein Vertrag zustande und es wird keine Zahlung ausgeführt.
          </DemoNotice>

          <div className={styles.head}>
            <SectionHeading id="plaene" title="Wähle deinen" highlight="Plan" />
          </div>

          <ul className={styles.grid} role="list">
            {PLAN_INFO.map((p) => (
              <li key={p.id} className={styles.card}>
                <h3 id={`plan-${p.id}`} className={styles.cardTitle}>
                  {p.name}
                </h3>
                <p className={styles.price}>
                  <span className={styles.amount}>{p.price === 0 ? '0 €' : eur2(p.price)}</span>{' '}
                  <span className={styles.unit}>{p.unit}</span>
                </p>
                <p className={styles.vat}>{p.price === 0 ? 'Keine Zahlung erforderlich' : 'inkl. 20 % USt.'}</p>
                <ul className={styles.features}>
                  {p.features.map((f) => (
                    <li key={f}>
                      <Check aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  to={`/checkout?plan=${p.id}`}
                  variant={p.price === 0 ? 'outline' : 'dark'}
                  className={styles.cta}
                >
                  {p.price === 0 ? 'Demo anfordern' : `${p.name} bestellen`}
                </Button>
              </li>
            ))}
          </ul>

          <div className={styles.note}>
            <h3>Gut zu wissen</h3>
            <ul>
              <li>Alle Preise in Euro inkl. 20 % USt. Keine Versandkosten – alles wird digital bereitgestellt.</li>
              <li>
                Abos sind monatlich zum Ende des Abrechnungszeitraums kündbar. Das World Pack ist eine Einmalzahlung; der
                enthaltene API-Zugang verlängert sich nicht automatisch.
              </li>
              <li>
                Bei digitalen Inhalten und Abos kann das 14-tägige Widerrufsrecht vorzeitig erlöschen, wenn du im
                Checkout ausdrücklich dem sofortigen Leistungsbeginn zustimmst (§§ 16, 18 FAGG). Details:{' '}
                <Link to="/lizenz#widerruf">Widerrufsbelehrung</Link>.
              </li>
              <li>
                Größere Projekte (mehr als 10 Server, Schulen, Gemeinden): <Link to="/kontakt">Kontakt</Link>.
              </li>
            </ul>
            <p className={styles.small}>{DISCLAIMERS.minecraft}</p>
          </div>
        </div>
      </section>
    </>
  );
}
