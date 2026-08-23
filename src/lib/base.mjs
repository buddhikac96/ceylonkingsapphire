/**
 * Deploy-path handling.
 *
 * The site is served from a sub-path on GitHub Pages
 * (buddhikac96.github.io/ceylonkingsapphire), so every app-absolute path the
 * pages emit — links, images, the sitemap — has to carry that prefix. Astro
 * rewrites nothing for you; a bare `/collection` would resolve against the
 * domain root and 404.
 *
 * Set `base` to '' in site.config.mjs when the site moves to its own domain and
 * every call here becomes a no-op — no page needs touching.
 */
import { site } from '../../site.config.mjs';

/** '/ceylonkingsapphire' with any trailing slash removed; '' at the domain root. */
const BASE = (site.base || '').replace(/\/+$/, '');

/** `/collection` -> `/ceylonkingsapphire/collection`. Leaves absolute URLs alone. */
export const withBase = (path) => {
  if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(path)) return path;
  return `${BASE}${path.startsWith('/') ? '' : '/'}${path}`;
};

/** The inverse: strips the prefix off a runtime pathname so it can be compared to a bare route. */
export const stripBase = (pathname) =>
  BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
