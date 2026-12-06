import { copyFile, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

/**
 * GitHub Pages has no SPA rewrite. For project sites, a request to
 * /<repo>/lizenz returns 404.html. We ship a copy of index.html as 404.html;
 * the SPA boots at the requested URL and React Router (with its basename)
 * renders the matching route.
 */
const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, '..', 'dist');
const index = join(dist, 'index.html');
const fallback = join(dist, '404.html');

await access(index, constants.R_OK);
await copyFile(index, fallback);
console.log('GitHub Pages: created dist/404.html SPA fallback');
