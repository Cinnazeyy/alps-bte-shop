import type { ReactNode } from 'react';
import { LEGAL_DATE } from '@/data/site';
import styles from './Misc.module.scss';

export interface TocItem {
  id: string;
  label: string;
}

interface Props {
  toc?: TocItem[];
  /** Shown as "Stand: …" below the content. */
  date?: string;
  version?: string;
  children: ReactNode;
}

/**
 * Long-form legal text with table of contents. Put <section id=…><h2>…</h2>…</section>
 * blocks as children; typography comes from the global `.prose` class.
 */
export function LegalLayout({ toc, date = LEGAL_DATE, version, children }: Props) {
  return (
    <div className={`section container ${styles.legal}`}>
      {toc && toc.length > 0 && (
        <nav className={styles.toc} aria-labelledby="toc-title">
          <h2 id="toc-title">Inhalt</h2>
          <ol>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="prose">
        {children}
        <p className={styles.stand}>
          Stand: {date}
          {version && ` · Version ${version}`}
        </p>
      </div>
    </div>
  );
}
