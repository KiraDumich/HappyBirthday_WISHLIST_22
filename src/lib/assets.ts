/**
 * Resolves a public asset path with Vite's BASE_URL so assets load reliably
 * on both root domains (Vercel / dev) and subpaths (GitHub Pages).
 */
export function assetUrl(path: string): string {
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
