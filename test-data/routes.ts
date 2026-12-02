/** Pages available without login. */
export const PUBLIC_PAGES = ['/', '/blog', '/docs', '/support', '/privacy-policy', '/terms-of-service'];

/** Pages checked for basic SEO tags. */
export const SEO_PAGES = [...PUBLIC_PAGES, '/pricing'];

/** Pages that must redirect to login for anonymous users. */
export const PRIVATE_PAGES = ['/dashboard', '/translations', '/translations/new', '/settings', '/profile'];
