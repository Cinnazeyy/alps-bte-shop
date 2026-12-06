import type { ReactNode } from 'react';
import { asset } from '@/lib/asset';
import { HexPattern } from './HexPattern';
import styles from './PageHero.module.scss';

interface Props {
  title: string;
  highlight?: string;
  lead?: ReactNode;
  image?: string;
  children?: ReactNode;
}

/** Dark page header used by all sub-pages. */
export function PageHero({ title, highlight, lead, image, children }: Props) {
  return (
    <section className={styles.hero}>
      {image && <img className={styles.bg} src={asset(image)} alt="" />}
      <HexPattern className={styles.hex} cols={6} rows={4} r={54} fade="left" />
      <div className={`container ${styles.inner}`}>
        <h1>
          {highlight ? (
            <>
              {title} <span className="hl">{highlight}</span>
            </>
          ) : (
            <span className="hl">{title}</span>
          )}
        </h1>
        {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </section>
  );
}
