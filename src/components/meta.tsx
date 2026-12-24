import { SITE_URL } from "../data";
import { type Lang, LANGS, localizePath } from "../i18n";

type MetaProps = { description: string; lang: Lang; path: string; title?: string };

export const Meta = ({ description, lang, path, title }: MetaProps) => {
  const fullTitle = title ? `${title} | flag3` : "flag3";

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={SITE_URL + localizePath(lang, path)} />
      <meta property="og:image" content={`${SITE_URL}/social.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      {LANGS.map((other) => (
        <link
          key={other}
          rel="alternate"
          hrefLang={other}
          href={SITE_URL + localizePath(other, path)}
        />
      ))}
    </>
  );
};
