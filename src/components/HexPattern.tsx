import { useId } from 'react';
import styles from './HexPattern.module.scss';

interface Props {
  cols?: number;
  rows?: number;
  /** Circumradius of each hexagon in SVG units. */
  r?: number;
  /** Share of the cell radius left empty around each hexagon (0 = touching). */
  gap?: number;
  /** Fade cells towards this side. */
  fade?: 'left' | 'right' | 'none';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * DESIGN.md §4 — honeycomb of thin, vertically oriented (pointy-top) hexagon
 * outlines. The grid pitch stays fixed by `r`; `gap` shrinks the drawn hexagons
 * inside their cells, so the pattern covers the same area with more air between cells.
 */
export function HexPattern({ cols = 7, rows = 5, r = 40, gap = 0.14, fade = 'none', tone = 'light', className }: Props) {
  const id = useId();
  const w = Math.sqrt(3) * r; // pointy-top hex width
  const h = 2 * r;
  const vw = cols * w + w / 2;
  const vh = (rows - 1) * h * 0.75 + h;
  const pts = (cx: number, cy: number, rad: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 180) * (60 * i - 90);
      return `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`;
    }).join(' ');

  const cells: { cx: number; cy: number; c: number; row: number }[] = [];
  for (let row = 0; row < rows; row++)
    for (let c = 0; c < cols; c++)
      cells.push({ cx: c * w + w / 2 + (row % 2 ? w / 2 : 0), cy: r + row * h * 0.75, c, row });

  return (
    <svg
      className={`${styles.hex} ${styles[tone]} ${className ?? ''}`}
      viewBox={`0 0 ${vw} ${vh}`}
      aria-hidden="true"
      focusable="false"
    >
      {fade !== 'none' && (
        <defs>
          <linearGradient id={`${id}-g`} x1={fade === 'left' ? 1 : 0} x2={fade === 'left' ? 0 : 1} y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-m`}>
            <rect width={vw} height={vh} fill={`url(#${id}-g)`} />
          </mask>
        </defs>
      )}
      <g mask={fade !== 'none' ? `url(#${id}-m)` : undefined}>
        {cells.map(({ cx, cy, c, row }) => (
          <polygon key={`${c}-${row}`} points={pts(cx, cy, r * (1 - gap))} className={styles.cell} />
        ))}
      </g>
    </svg>
  );
}
