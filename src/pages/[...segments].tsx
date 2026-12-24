import type { PageProps } from "waku/router";
import { PDFS, TOOLS } from "../data";
import { type Lang, LANGS, localizePath, parsePath } from "../i18n";
import { PAGES } from "../routes";
import { AboutView } from "../views/about";
import { HomeView } from "../views/home";
import { PdfsView, PdfView } from "../views/pdfs";
import { ToolsView, ToolView } from "../views/tools";
import { VideosView } from "../views/videos";

const renderPage = (lang: Lang, page: string) => {
  const pdf = PDFS.find(({ slug }) => page === `/pdfs/${slug}`);
  if (pdf) {
    return <PdfView lang={lang} pdf={pdf} />;
  }
  const tool = TOOLS.find(({ slug }) => page === `/tools/${slug}`);
  if (tool) {
    return <ToolView lang={lang} tool={tool} />;
  }
  switch (page) {
    case "/":
      return <HomeView lang={lang} />;
    case "/about":
      return <AboutView lang={lang} />;
    case "/pdfs":
      return <PdfsView lang={lang} />;
    case "/videos":
      return <VideosView lang={lang} />;
    case "/tools":
      return <ToolsView lang={lang} />;
    default:
      throw new Error(`No view for ${page}`);
  }
};

// Every page but the English homepage, in both languages.
export default function Page({ path }: PageProps<"/[...segments]">) {
  const { lang, page } = parsePath(path);
  return renderPage(lang, page);
}

export const getConfig = async () => {
  return {
    render: "static",
    staticPaths: LANGS.flatMap((lang) => PAGES.map((page) => localizePath(lang, page)))
      .filter((path) => path !== "/")
      .map((path) => path.slice(1).split("/")),
  } as const;
};
