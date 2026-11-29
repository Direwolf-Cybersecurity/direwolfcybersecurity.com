export interface NavLink {
  label: string;
  href: string;
}

/**
 * Header navigation, in order. "NIST & CMMC" (owner requests 2026-11-28: the tab, then "can the NIST
 * 800-171 TAB BE ON PRIMAERILY nist, AND CMMC ?"; claims register row N1) is one audience page
 * placed after Services, never the site's headline (row F5). Its URL stays /nist-800-171/.
 *
 * Trimmed on 2026-11-28 (owner review of Home and Services): the header shows only Home, Services,
 * NIST & CMMC and About. "Platform" and "Contact" are dropped from this list; the header's blue
 * "Contact us" button (src/components/Header.astro, unchanged) still carries contact, so /contact/
 * stays reachable. The owner asked only for the top tab to go, so /platform/ is kept findable: it
 * stays in the footer "Company" column (companyNav) even though it is out of the header (owner
 * decision 2026-11-29). It is also still linked in-text to /platform/#security from the Security
 * page and the Privacy Policy, and stays in the sitemap.
 */
export const primaryNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'NIST & CMMC', href: '/nist-800-171/' },
  { label: 'About', href: '/about/' },
];

/**
 * Footer "Company" column. Keeps Contact and Platform: Platform was dropped from the header on
 * 2026-11-28 but kept here so the page stays findable (owner decision 2026-11-29).
 */
export const companyNav: NavLink[] = [
  { label: 'About us', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'NIST & CMMC', href: '/nist-800-171/' },
  { label: 'Platform', href: '/platform/' },
  { label: 'Contact', href: '/contact/' },
];

/**
 * Legal documents left out of the footer's Legal column and the /legal/ index (owner decision
 * 2026-10-29: no Subprocessors tab). The page itself stays published at its URL, unchanged,
 * because the Privacy Policy (sections 2 and 6) links to it as the list of service providers it
 * discloses, and the Terms of Service incorporate it into the agreement (section 1) and point to
 * it (sections 7 and 22).
 */
export const unlistedLegalDocs: readonly string[] = ['subprocessors'];

/** Footer "Trust" column. Legal documents come from the content collection. */
export const trustNav: NavLink[] = [
  { label: 'Security and responsible disclosure', href: '/security/' },
  { label: 'Compliance', href: '/compliance/' },
  { label: 'security.txt', href: '/.well-known/security.txt' },
];

/** True when `href` is the current page or a parent section of it. */
export function isCurrent(href: string, pathname: string): boolean {
  const normalize = (p: string) => (p.endsWith('/') ? p : `${p}/`);
  const target = normalize(href);
  const current = normalize(pathname);
  if (target === '/') return current === '/';
  return current.startsWith(target);
}
