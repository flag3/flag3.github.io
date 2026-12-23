// Screenshots a running site into screenshots/ for a visual check.
// Usage: pnpm screenshot [url]
import { chromium } from "playwright";

const VIEWPORTS = {
  phone: { height: 812, width: 375 },
  tablet: { height: 1366, width: 1024 },
  desktop: { height: 900, width: 1440 },
};
// Lets the demand-driven canvas draw after the network goes quiet.
const RENDER_DELAY_MS = 1000;

const url = process.argv[2] ?? "http://localhost:3000/";
const browser = await chromium.launch();

try {
  for (const [name, viewport] of Object.entries(VIEWPORTS)) {
    const page = await browser.newPage({ viewport });
    page.on("pageerror", (error) => {
      process.exitCode = 1;
      process.stderr.write(`${name}: ${error.message}\n`);
    });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(RENDER_DELAY_MS);
    await page.screenshot({ path: `screenshots/${name}.png` });
    await page.close();
  }
} finally {
  await browser.close();
}
