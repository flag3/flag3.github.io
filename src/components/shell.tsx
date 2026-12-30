"use client";

import type { ReactNode } from "react";
import { Link, useRouter } from "waku/router/client";
import { type Destination, DESTINATIONS } from "../data";
import { localizePath, parsePath, STRINGS } from "../i18n";
import { Diorama } from "./diorama";
import { Panel } from "./panel";

const NAV = ["about", "pdfs", "videos", "tools", "blog"] satisfies Array<Destination>;

const Footprint = () => (
  <svg aria-hidden="true" className="size-6 fill-lamp" viewBox="0 0 24 24">
    <ellipse cx="4.5" cy="11" rx="2.3" ry="3" />
    <ellipse cx="9.3" cy="5.8" rx="2.4" ry="3.3" />
    <ellipse cx="14.7" cy="5.8" rx="2.4" ry="3.3" />
    <ellipse cx="19.5" cy="11" rx="2.3" ry="3" />
    <path d="M12 11c-3.6 0-6.4 3.9-6.4 6.8 0 2.2 1.7 3.2 3.3 3.2 1.2 0 2-.5 3.1-.5s1.9.5 3.1.5c1.6 0 3.3-1 3.3-3.2C18.4 14.9 15.6 11 12 11Z" />
  </svg>
);

/** The one screen of the site: the diorama, the links over it, and the panel. */
export const Shell = ({ children, footer }: { children: ReactNode; footer: ReactNode }) => {
  const { path } = useRouter();
  const { lang, page } = parsePath(path);
  const otherLang = lang === "en" ? "ja" : "en";
  const strings = STRINGS[lang];

  return (
    <div
      lang={lang}
      className="relative grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden"
    >
      <Diorama lang={lang} isAside={page !== "/"} />
      <header className="pointer-events-none z-20 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6 *:pointer-events-auto">
        <Link
          to={localizePath(lang, "/")}
          className="flex items-center gap-2 font-dot text-2xl no-underline"
        >
          <Footprint />
          flag3
        </Link>
        <nav
          aria-label={strings.nav}
          className="order-last flex w-full justify-between gap-x-2 whitespace-nowrap sm:order-none sm:ml-auto sm:w-auto sm:gap-x-5"
        >
          {NAV.map((name) => {
            const target = DESTINATIONS[name];
            return target.startsWith("/") ? (
              <Link
                key={name}
                to={localizePath(lang, target)}
                aria-current={`/${page.split("/")[1]}` === target ? "page" : undefined}
                className="py-1 aria-[current=page]:text-lamp"
              >
                {strings.pages[name]}
              </Link>
            ) : (
              <a key={name} href={target} className="py-1">
                {strings.pages[name]}
              </a>
            );
          })}
        </nav>
        <Link
          to={localizePath(otherLang, page === "/404" ? "/" : page)}
          lang={otherLang}
          className="py-1 text-dusk"
        >
          {otherLang === "ja" ? "日本語" : "English"}
        </Link>
      </header>
      <Panel path={path}>{children}</Panel>
      {footer}
    </div>
  );
};
