import { Link } from "waku";
import { Card, CardGrid } from "../components/card";
import { Meta } from "../components/meta";
import { getContent } from "../content";
import { DESTINATIONS, SITE_URL, TOOLS } from "../data";
import { type Lang, localizePath, STRINGS } from "../i18n";

export const ToolsView = ({ lang }: { lang: Lang }) => {
  const strings = STRINGS[lang];

  return (
    <>
      <Meta
        description={strings.descriptions.tools}
        lang={lang}
        path="/tools"
        title={strings.pages.tools}
      />
      <h1>{strings.pages.tools}</h1>
      <CardGrid>
        {TOOLS.map(({ slug }) => {
          const { summary, title } = getContent(lang, `tools/${slug}`);
          return (
            <li key={slug}>
              <Card
                image={`/tools/${slug}.png`}
                title={title}
                to={localizePath(lang, `/tools/${slug}`)}
              >
                {summary}
              </Card>
            </li>
          );
        })}
      </CardGrid>
    </>
  );
};

export const ToolView = ({ lang, tool }: { lang: Lang; tool: (typeof TOOLS)[number] }) => {
  const { default: Content, summary, title } = getContent(lang, `tools/${tool.slug}`);
  const strings = STRINGS[lang];

  return (
    <>
      <Meta description={summary} lang={lang} path={`/tools/${tool.slug}`} title={title} />
      <h1>{title}</h1>
      <img
        src={`/tools/${tool.slug}.png`}
        alt={strings.screenshotOf(title)}
        width={960}
        height={600}
        className="mb-6 h-auto w-full rounded"
      />
      <Content />
      <p className="my-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a href={`${SITE_URL}/${tool.repo}/`} className="button">
          {strings.openTool}
        </a>
        <a href={`${DESTINATIONS.github}/${tool.repo}`}>{strings.source}</a>
      </p>
      <p>
        <Link to={localizePath(lang, "/tools")}>{strings.backTo.tools}</Link>
      </p>
    </>
  );
};
