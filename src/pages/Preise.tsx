import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { DemoNotice } from '@/components/DemoNotice';
import { PageHero } from '@/components/PageHero';
import { DISCLAIMERS, PRODUCT } from '@/data/site';
import { usePageTitle } from '@/hooks/usePageTitle';
import styles from './Preise.module.scss';

export default function Preise() {
  usePageTitle('Preise');
  return (
    <>
      <PageHero title="Ein Preis," highlight="einmalig" lead="Kein Abo, keine versteckten Kosten." />

      <section className="section" aria-label="Angebot">
        <div className="container">
          <DemoNotice>
            Preise sind Demo-Werte im Rahmen der Lehrveranstaltung „Daten- und Informatikrecht“ (TU Wien). Es kommt kein
            Vertrag zustande und es wird keine Zahlung ausgeführt.
          </DemoNotice>

          <article className={styles.card} aria-labelledby="produkt-name">
            <h2 id="produkt-name" className={styles.cardTitle}>
              {PRODUCT.name}
            </h2>
            <p className={styles.price}>
              <span className={styles.amount}>15 € / 15 CHF</span> <span className={styles.unit}>einmalig</span>
            </p>
            <ul className={styles.features}>
              {PRODUCT.includes.map((f) => (
                <li key={f}>
                  <Check aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <p className={styles.license}>
              <strong>Lizenz:</strong> {PRODUCT.license}
            </p>
            <Button to="/checkout" variant="primary" size="lg" className={styles.cta}>
              Jetzt kaufen
            </Button>
          </article>

          <div className={styles.note}>
            <h2>Gut zu wissen</h2>
            <ul>
              <li>{PRODUCT.vatNote}</li>
              <li>Fair-Use-Kontingent des API-Keys: {PRODUCT.fairUse}.</li>
              <li>
                Das 14-tägige Widerrufsrecht erlischt, wenn du im Checkout ausdrücklich dem sofortigen Beginn zustimmst
                (§ 18 Abs 1 Z 11 FAGG). Details: <Link to="/lizenz#widerruf">Widerrufsbelehrung</Link>.
              </li>
              <li>Minecraft: Java Edition ist nicht enthalten und muss separat erworben werden.</li>
            </ul>
            <p className={styles.small}>{DISCLAIMERS.minecraft}</p>
          </div>
        </div>
      </section>
    </>
  );
}
