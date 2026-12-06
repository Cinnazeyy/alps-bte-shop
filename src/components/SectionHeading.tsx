import type { ReactNode } from 'react';
import styles from './SectionHeading.module.scss';

interface Props {
  eyebrow?: string;
  title: string;
  /** Part of the title that gets the red highlight bar (DESIGN.md §5). */
  highlight?: string;
  lead?: ReactNode;
  align?: 'left' | 'right' | 'center';
  as?: 'h1' | 'h2';
  id?: string;
}

export function SectionHeading({ eyebrow, title, highlight, lead, align = 'left', as: Tag = 'h2', id }: Props) {
  return (
    <header className={`${styles.head} ${styles[align]}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Tag id={id}>
        {highlight ? (
          <>
            {title}{' '}
            <span className={align === 'right' ? 'hl--right' : 'hl'}>{highlight}</span>
          </>
        ) : (
          title
        )}
      </Tag>
      {lead && <div className={`lead ${styles.lead}`}>{lead}</div>}
    </header>
  );
}
