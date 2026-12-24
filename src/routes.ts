import { PDFS, TOOLS } from "./data";

/** Every page of the site but the 404 page, without its language. */
export const PAGES = [
  "/",
  "/about",
  "/pdfs",
  ...PDFS.map(({ slug }) => `/pdfs/${slug}`),
  "/videos",
  "/tools",
  ...TOOLS.map(({ slug }) => `/tools/${slug}`),
];
