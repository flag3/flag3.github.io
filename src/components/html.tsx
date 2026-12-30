"use client";

import type { ReactNode } from "react";
import { useRouter } from "waku/router/client";
import { parsePath } from "../i18n";

/** The document element, in the language of the current page. */
export const Html = ({ children }: { children: ReactNode }) => {
  const { path } = useRouter();
  return <html lang={parsePath(path).lang}>{children}</html>;
};
