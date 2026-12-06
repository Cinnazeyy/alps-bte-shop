import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * SPA accessibility: on navigation scroll to top (or #hash target), move focus
 * to the page's <h1> so screen readers announce the new page.
 */
export function RouteEffects() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (hash) {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) {
          el.scrollIntoView();
          if (!first.current) {
            if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
            el.focus({ preventScroll: true });
          }
          first.current = false;
          return;
        }
      }
      window.scrollTo(0, 0);
      if (!first.current) {
        const h1 = document.querySelector<HTMLElement>('main h1');
        if (h1) {
          h1.setAttribute('tabindex', '-1');
          h1.focus({ preventScroll: true });
        }
      }
      first.current = false;
    }, 50);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return null;
}
