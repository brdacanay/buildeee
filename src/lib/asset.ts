/**
 * Resolve a file in `public/` against Vite's base URL.
 * With `base: './'` this stays relative, so the same build works at a domain
 * root, in a GitHub Pages project sub-path (e.g. /buildeee-spa/), or on a
 * custom domain.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
