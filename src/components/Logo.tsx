import { asset } from '@/lib/asset';
import styles from './Logo.module.scss';

/** Official flag-cube artwork. Block textures: mc_vanilla_like (MIT). */
export function Logo({ size = 40, withText = true, invert = false }: { size?: number; withText?: boolean; invert?: boolean }) {
  return (
    <span className={`${styles.logo} ${invert ? styles.invert : ''}`}>
      <img src={asset('/img/logo/logo.png')} width={Math.round(size * 0.865)} height={size} alt="" />
      {withText && (
        <span className={styles.word}>
          Alps <span>BTE</span>
        </span>
      )}
    </span>
  );
}
