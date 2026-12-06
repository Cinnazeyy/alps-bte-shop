import type { ReactNode } from 'react';
import { ExternalLink as Icon } from 'lucide-react';

/** External link that opens in a new tab and says so to screen readers. */
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <Icon aria-hidden="true" style={{ display: 'inline', width: '0.85em', height: '0.85em', marginLeft: '0.2em', verticalAlign: '-0.05em' }} />
      <span className="visually-hidden"> (öffnet in neuem Tab)</span>
    </a>
  );
}
