import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import styles from './Accordion.module.scss';

export interface AccordionItem {
  q: string;
  a: string;
}

/** Accessible disclosure list; one item open at a time. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const base = useId();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={styles.list}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={i} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-p`}
                id={`${id}-b`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{it.q}</span>
                <Plus aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`${id}-p`}
              role="region"
              aria-labelledby={`${id}-b`}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={styles.panel}
            >
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
