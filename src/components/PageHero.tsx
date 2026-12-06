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

/** Default banner: generated terrain at the Doldenhorn (same image as the home hero). */
const DEFAULT_IMAGE = '/img/terrain/doldenhorn.webp';

/**
 * Page header used by all sub-pages: decorative terrain photo behind a dark
 * scrim so white text keeps ≥ 4.5:1 contrast over any part of the image.
 */
export function PageHero({ title, highlight, lead, image = DEFAULT_IMAGE, children }: Props) {
  return (
    <section className={styles.hero}>
      <img className={styles.bg} src={asset(image)} alt="" width={1920} height={1080} decoding="async" />
      <div className={styles.scrim} aria-hidden="true" />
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
