import { asset } from '@/lib/asset';
import styles from './Logo.module.scss';

/** Official cube artwork inside the vertical hexagon silhouette (DESIGN.md §4). */
export function Logo({ size = 40, withText = true, invert = false }: { size?: number; withText?: boolean; invert?: boolean }) {
  return (
    <span className={`${styles.logo} ${invert ? styles.invert : ''}`}>
      <img src={asset('/img/logo/logo.webp')} width={Math.round(size * 0.867)} height={size} alt="" />
      {withText && (
        <span className={styles.word}>
          Alps <span>BTE</span>
        </span>
      )}
    </span>
  );
}
