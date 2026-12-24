"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { Link, useRouter } from "waku/router/client";
import { localizePath, parsePath, STRINGS } from "../i18n";

/** The window that shows every page but the homepage. */
export const Panel = ({ children, path }: { children: ReactNode; path: string }) => {
  const { push } = useRouter();
  const { lang, page } = parsePath(path);
  const isOpen = page !== "/";
  const home = localizePath(lang, "/");
  const strings = STRINGS[lang];
  const title = `flag3:~${page}`;
  const scrollRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<Element | null>(null);

  // The panel grows out of whatever was clicked to open it.
  useEffect(() => {
    const setOrigin = ({ clientX, clientY }: PointerEvent) => {
      const { style } = document.documentElement;
      style.setProperty("--popup-x", `${clientX}px`);
      style.setProperty("--popup-y", `${clientY}px`);
    };
    window.addEventListener("pointerdown", setOrigin);
    return () => window.removeEventListener("pointerdown", setOrigin);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        void push(home);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [home, isOpen, push]);

  // Reading starts at the top of each page. Closing goes back to the link that opened it.
  useEffect(() => {
    if (!isOpen) {
      (openerRef.current as HTMLElement | null)?.focus();
      openerRef.current = null;
      return;
    }
    const { activeElement } = document;
    if (activeElement?.closest("header")) {
      openerRef.current = activeElement;
    }
    scrollRef.current?.scrollTo(0, 0);
    scrollRef.current?.focus({ preventScroll: true });
  }, [isOpen, path]);

  if (!isOpen) {
    return <main className="sr-only">{children}</main>;
  }

  return (
    <>
      {/* The close button and Escape do the same for keyboards. */}
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 z-10 bg-night/40"
        onClick={() => void push(home)}
      />
      <main className="panel-popup pointer-events-none z-20 min-h-0 sm:px-6 sm:py-2 lg:pl-[45%]">
        <div
          role="dialog"
          aria-label={title}
          className="pointer-events-auto mx-auto flex h-full max-w-3xl flex-col overflow-hidden border-y-2 border-dusk/50 bg-night sm:h-auto sm:max-h-full sm:rounded-lg sm:border-2"
        >
          <div className="flex items-center justify-between bg-dusk/20 pl-4 font-dot">
            <span>{title}</span>
            <Link to={home} aria-label={strings.close} className="px-4 py-2 no-underline">
              ×
            </Link>
          </div>
          <div
            ref={scrollRef}
            tabIndex={-1}
            className="content min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 outline-none sm:p-8"
          >
            {children}
          </div>
        </div>
      </main>
    </>
  );
};
