/**
 * Prefix a public asset path with Vite's configured base URL.
 *
 * On GitHub Pages a project site lives under /<repo>/, so `/img/x.webp`
 * would point at the domain root. `asset('/img/x.webp')` becomes
 * `/alps-bte-shop/img/x.webp` in the deployed build and `/img/x.webp`
 * locally.
 */
export function asset(path: string): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
