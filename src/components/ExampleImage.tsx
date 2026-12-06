import { DISCLAIMERS } from '@/data/site';
import styles from './Misc.module.scss';

interface Props {
  src: string;
  alt: string;
  /** Optional location caption, e.g. "Wiener Rathaus". */
  caption?: string;
  width?: number;
  height?: number;
  className?: string;
}

/** Community-build screenshot with the mandatory "nicht im Produkt enthalten" caption. */
export function ExampleImage({ src, alt, caption, width, height, className }: Props) {
  return (
    <figure className={`${styles.example} ${className ?? ''}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" width={width} height={height} />
      <figcaption>
        {caption && <strong>{caption} · </strong>}
        {DISCLAIMERS.build} © Alps BTE
      </figcaption>
    </figure>
  );
}
