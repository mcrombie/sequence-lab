import path from 'node:path';

export const appUrl = 'app://sequence-lab/index.html';
export const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const referenceHosts = new Set([
  'medlineplus.gov',
  'www.genome.gov',
  'www.ncbi.nlm.nih.gov',
  'pmc.ncbi.nlm.nih.gov',
  'docs.airr-community.org',
  'help.basespace.illumina.com',
  'link.springer.com',
  'irepertoire.com',
]);

export function isAppUrl(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === 'app:' &&
      url.hostname === 'sequence-lab' &&
      !url.port &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function isAppPage(value) {
  if (!isAppUrl(value)) return false;
  return ['/', '/index.html'].includes(new URL(value).pathname);
}

export function isReferenceUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.port || url.username || url.password) return false;
    return (
      referenceHosts.has(url.hostname) ||
      (url.hostname === 'github.com' &&
        (url.pathname === '/mcrombie/sequence-lab' ||
          url.pathname.startsWith('/mcrombie/sequence-lab/')))
    );
  } catch {
    return false;
  }
}

// Only public build artifacts are addressable; no arbitrary filesystem paths.
export function resolveAppAsset(value, distDirectory) {
  if (!isAppUrl(value)) return null;
  const pathname = new URL(value).pathname;
  if (pathname === '/' || pathname === '/index.html') {
    return path.join(distDirectory, 'index.html');
  }
  if (pathname === '/favicon.svg') return path.join(distDirectory, 'favicon.svg');
  if (/^\/assets\/[a-zA-Z0-9_-]+\.(js|css|svg|png|webp|woff2?)$/.test(pathname)) {
    return path.join(distDirectory, pathname.slice(1));
  }
  return null;
}
