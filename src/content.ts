import type { MDXContent } from "mdx/types";
import type { Lang } from "./i18n";

type Entry = { default: MDXContent; summary: string; title: string };

const FILES = import.meta.glob<Entry>("./content/**/*.mdx", { eager: true });

/** Reads src/content/<lang>/<name>.mdx. A missing file fails the build. */
export const getContent = (lang: Lang, name: string): Entry => {
  const entry = FILES[`./content/${lang}/${name}.mdx`];
  if (!entry) {
    throw new Error(`No content for ${name} in ${lang}`);
  }
  return entry;
};
