import { PDFS, SITE_URL, TOOLS } from "../../data";
import { LANGS, localizePath } from "../../i18n";
import { PAGES } from "../../routes";

export const GET = async () => {
  const paths = [
    ...LANGS.flatMap((lang) => PAGES.map((page) => localizePath(lang, page))),
    ...PDFS.flatMap(({ files }) => files.map(({ url }) => url)),
    ...TOOLS.map(({ repo }) => `/${repo}/`),
  ];
  const urls = paths.map((path) => `<url><loc>${SITE_URL}${path}</loc></url>`).join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
