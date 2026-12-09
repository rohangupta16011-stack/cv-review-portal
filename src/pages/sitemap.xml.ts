import type { APIRoute } from "astro";

const SITE_URL = "https://www.cvshyne.com";
// Only public, indexable pages. Login, account and personal reports are excluded on purpose.
const PAGES = ["/"];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map(
      (p) => `  <url><loc>${SITE_URL}${p}</loc></url>`,
    ).join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
