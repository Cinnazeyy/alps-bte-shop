import type { ComponentProps, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.scss';

type Variant = 'primary' | 'dark' | 'light' | 'outline' | 'outline-light' | 'ghost';
interface Common {
  variant?: Variant;
  size?: 'md' | 'lg';
  icon?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

const cls = (v: Variant, s: string, c?: string) => [styles.btn, styles[v], styles[s], c].filter(Boolean).join(' ');

/** Internal route (`to`), external link (`href`) or a plain button. */
export function Button(
  props: Common & ({ to: string } | ({ href: string } & ComponentProps<'a'>) | ComponentProps<'button'>),
) {
  const { variant = 'primary', size = 'md', icon, iconRight, children, className, ...rest } = props;
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {iconRight}
    </>
  );
  if ('to' in rest) {
    return (
      <Link to={rest.to} className={cls(variant, size, className)}>
        {inner}
      </Link>
    );
  }
  if ('href' in rest) {
    const ext = /^https?:/.test(rest.href ?? '');
    return (
      <a {...rest} className={cls(variant, size, className)} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" {...(rest as ComponentProps<'button'>)} className={cls(variant, size, className)}>
      {inner}
    </button>
  );
}
