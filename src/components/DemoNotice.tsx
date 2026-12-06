import { Info } from 'lucide-react';
import type { ReactNode } from 'react';
import { DISCLAIMERS } from '@/data/site';
import styles from './Misc.module.scss';

/** Visible label for every mocked process (Checkout, Konto, Kontakt, API). */
export function DemoNotice({ children }: { children?: ReactNode }) {
  return (
    <aside className={styles.demo} aria-label="Demo-Hinweis">
      <Info aria-hidden="true" />
      <p>
        <strong>Demo-Shop.</strong> {children ?? DISCLAIMERS.demo}
      </p>
    </aside>
  );
}
