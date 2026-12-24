import { Link } from "waku";
import { Card, CardGrid } from "../components/card";
import { Meta } from "../components/meta";
import { getContent } from "../content";
import { DESTINATIONS, PDFS } from "../data";
import { type Lang, localizePath, STRINGS } from "../i18n";

const LastUpdate = ({ date, lang }: { date: string; lang: Lang }) => (
  <>
    {STRINGS[lang].lastUpdate} <time dateTime={date}>{date}</time>
  </>
);

export const PdfsView = ({ lang }: { lang: Lang }) => {
  const strings = STRINGS[lang];

  return (
    <>
      <Meta
        description={strings.descriptions.pdfs}
        lang={lang}
        path="/pdfs"
        title={strings.pages.pdfs}
      />
      <h1>{strings.pages.pdfs}</h1>
      {strings.inJapanese && <p>{strings.inJapanese}</p>}
      <CardGrid>
        {PDFS.map(({ slug, updated }) => {
          const { summary, title } = getContent(lang, `pdfs/${slug}`);
          return (
            <li key={slug}>
              <Card
                image={`/pdfs/${slug}.png`}
                title={title}
                to={localizePath(lang, `/pdfs/${slug}`)}
              >
                <p>{summary}</p>
                <p>
                  <LastUpdate date={updated} lang={lang} />
                </p>
              </Card>
            </li>
          );
        })}
      </CardGrid>
    </>
  );
};

export const PdfView = ({ lang, pdf }: { lang: Lang; pdf: (typeof PDFS)[number] }) => {
  const { default: Content, summary, title } = getContent(lang, `pdfs/${pdf.slug}`);
  const strings = STRINGS[lang];

  return (
    <>
      <Meta description={summary} lang={lang} path={`/pdfs/${pdf.slug}`} title={title} />
      <h1>{title}</h1>
      <img
        src={`/pdfs/${pdf.slug}.png`}
        alt={strings.pictureFrom(title)}
        width={960}
        height={540}
        className="mb-6 h-auto w-full rounded"
      />
      <Content />
      <ul className="my-6 grid gap-3">
        {pdf.files.map(({ label, updated, url }) => (
          <li key={url} className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={url} className="button">
              {label}
            </a>
            <span className="text-sm text-dusk">
              <LastUpdate date={updated} lang={lang} />
            </span>
          </li>
        ))}
      </ul>
      <p>
        {strings.pdfMistakes} <a href={DESTINATIONS.x}>X</a>
      </p>
      <p>
        <Link to={localizePath(lang, "/pdfs")}>{strings.backTo.pdfs}</Link>
      </p>
    </>
  );
};
