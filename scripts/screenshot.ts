// Screenshots every page of a running site into screenshots/ for a visual check.
// Usage: pnpm screenshot [origin]
import { chromium } from "playwright";
import { LANGS, localizePath } from "../src/i18n";
import { PAGES } from "../src/routes";

const VIEWPORTS = {
  phone: { height: 812, width: 375 },
  tablet: { height: 1366, width: 1024 },
  desktop: { height: 900, width: 1440 },
};
// Lets the demand-driven canvas draw after the network goes quiet.
const RENDER_DELAY_MS = 1000;

const origin = process.argv[2] ?? "http://localhost:3000";
const paths = [...LANGS.flatMap((lang) => PAGES.map((page) => localizePath(lang, page))), "/404"];
const browser = await chromium.launch();

try {
  await Promise.all(
    Object.entries(VIEWPORTS).map(async ([name, viewport]) => {
      const page = await browser.newPage({ viewport });
      page.on("pageerror", (error) => {
        process.exitCode = 1;
        process.stderr.write(`${name} ${page.url()}: ${error.message}\n`);
      });
      for (const path of paths) {
        const file = path.slice(1).replaceAll("/", "-") || "home";
        await page.goto(new URL(path, origin).href, { waitUntil: "networkidle" });
        await page.waitForTimeout(RENDER_DELAY_MS);
        await page.screenshot({ path: `screenshots/${name}/${file}.png` });
      }
    }),
  );
} finally {
  await browser.close();
}
