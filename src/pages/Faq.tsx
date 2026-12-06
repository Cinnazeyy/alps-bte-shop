import { Link } from 'react-router-dom';
import { PageHero } from '@/components/PageHero';
import { SectionHeading } from '@/components/SectionHeading';
import { Accordion } from '@/components/Accordion';
import { usePageTitle } from '@/hooks/usePageTitle';
import { FAQ } from './Faq.data';
import styles from './Faq.module.scss';

export default function Faq() {
  usePageTitle('FAQ');

  return (
    <>
      <PageHero title="Häufige" highlight="Fragen." lead="Kurze Antworten zu Produkt, Lizenz & Recht und Technik." />

      <section className="section" aria-label="Fragen und Antworten">
        <div className="container container--narrow">
          {FAQ.map((c) => (
            <div key={c.id} className={styles.group}>
              <SectionHeading title={c.title} highlight={c.highlight} id={c.id} />
              <Accordion items={c.items} />
            </div>
          ))}
          <p className={styles.more}>
            Deine Frage ist nicht dabei? <Link to="/kontakt">Schreib uns.</Link>
          </p>
        </div>
      </section>
    </>
  );
}
