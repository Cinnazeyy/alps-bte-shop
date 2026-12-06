import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Accordion } from '@/components/Accordion';
import { Button } from '@/components/Button';
import { HexPattern } from '@/components/HexPattern';
import { usePageTitle } from '@/hooks/usePageTitle';
import { DISCLAIMERS } from '@/data/site';
import { FAQ } from './Faq.data';
import styles from './Faq.module.scss';

export default function Faq() {
  usePageTitle('FAQ');
  const total = FAQ.reduce((n, c) => n + c.items.length, 0);

  return (
    <>
      <PageHero
        title="Häufige"
        highlight="Fragen."
        lead={`${total} Antworten zu Produkt, Lizenz & Recht und Technik – kurz und ehrlich. Deine Frage ist nicht dabei? Schreib uns.`}
      >
        <nav aria-label="FAQ-Kategorien" className={styles.jump}>
          <ul>
            {FAQ.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`}>
                  {c.eyebrow} <span className={styles.count}>({c.items.length})</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {FAQ.map((c, i) => (
        <section
          key={c.id}
          className={`section ${i % 2 ? 'section--gray' : ''}`}
          aria-labelledby={c.id}
        >
          <div className={`container ${styles.grid}`}>
            <div className={styles.side}>
              <SectionHeading eyebrow={c.eyebrow} title={c.title} highlight={c.highlight} id={c.id} />
              <nav aria-label={`Weiterlesen: ${c.eyebrow}`} className={styles.more}>
                <p className={styles.moreH}>Weiterlesen</p>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to}>
                        <ArrowRight aria-hidden="true" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div>
              <Accordion items={c.items} />
            </div>
          </div>
        </section>
      ))}

      <section className={styles.final} aria-labelledby="faq-cta">
        <HexPattern className={styles.finalHex} cols={6} rows={4} r={50} fade="right" />
        <div className={`container ${styles.finalInner}`}>
          <h2 id="faq-cta">
            Noch <span className="hl">Fragen?</span>
          </h2>
          <p className="lead">Wir antworten in der Regel innerhalb von zwei Werktagen – zu Produkt, Lizenz, Datenschutz oder Barrierefreiheit.</p>
          <div className={styles.finalCtas}>
            <Button to="/kontakt" size="lg" icon={<Mail aria-hidden="true" />}>
              Kontakt aufnehmen
            </Button>
            <Button to="/produkt" size="lg" variant="outline-light">
              Zum Produkt
            </Button>
          </div>
          <p className={styles.disclaimer}>
            {DISCLAIMERS.minecraft} {DISCLAIMERS.bte}
          </p>
        </div>
      </section>
    </>
  );
}
