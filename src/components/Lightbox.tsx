import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import styles from './Lightbox.module.scss';

export interface LightboxItem {
  src: string;
  caption: string;
}

interface Props {
  items: LightboxItem[];
  index: number | null;
  onChange: (i: number | null) => void;
}

/** Fullscreen image viewer using the native <dialog> (focus trap + Esc for free). */
export function Lightbox({ items, index, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const n = items.length;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onChange((index - 1 + n) % n);
      if (e.key === 'ArrowRight') onChange((index + 1) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, n, onChange]);

  const item = index !== null ? items[index] : null;

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
    >
      {item && index !== null && (
        <>
          <figure className={styles.figure}>
            <img src={item.src} alt={item.caption} />
            <figcaption>
              <span>{item.caption}</span>
              <span className={styles.count}>
                {index + 1} von {n}
              </span>
            </figcaption>
          </figure>
          <button type="button" className={`${styles.nav} ${styles.prev}`} aria-label="Vorheriges Bild" onClick={() => onChange((index - 1 + n) % n)}>
            <ChevronLeft />
          </button>
          <button type="button" className={`${styles.nav} ${styles.next}`} aria-label="Nächstes Bild" onClick={() => onChange((index + 1) % n)}>
            <ChevronRight />
          </button>
          <button type="button" className={styles.close} aria-label="Schließen" onClick={() => onChange(null)}>
            <X />
          </button>
        </>
      )}
    </dialog>
  );
}
