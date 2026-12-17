/**
 * Static (non-dynamic) routes of the site. Used by the sitemap and by `pnpm validate`
 * to check that nav/footer links point at real pages.
 */
export const STATIC_ROUTES = [
  "/",
  "/work",
  "/services",
  "/about",
  "/clients",
  "/testimonials",
  "/journal",
  "/start-a-project",
  "/faq",
  "/contact",
] as const;

export function workPath(slug: string): string {
  return `/work/${slug}`;
}

export function servicePath(slug: string): string {
  return `/services/${slug}`;
}

export function journalPath(slug: string): string {
  return `/journal/${slug}`;
}

/**
 * Static export refuses a dynamic route whose generateStaticParams() returns [].
 * When a list is empty we emit this one placeholder slug instead; the page calls
 * notFound() for it and scripts/postbuild.ts deletes the generated folder.
 */
export const EMPTY_STATIC_PARAM = "__empty";

export function slugParams(slugs: string[]): { slug: string }[] {
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: EMPTY_STATIC_PARAM }];
}
