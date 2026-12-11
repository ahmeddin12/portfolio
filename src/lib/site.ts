/**
 * Absolute base URL of the site, used for canonical URLs, Open Graph and the
 * sitemap. Set `SITE_URL` in production: https://ahmed-mahmud.vercel.app
 * On Vercel it falls back to the project's production domain.
 */
function resolveSiteUrl() {
  const fromEnv =
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined);

  return (fromEnv ?? "http://localhost:3000").replace(/\/+$/, "");
}

export const siteUrl = resolveSiteUrl();
