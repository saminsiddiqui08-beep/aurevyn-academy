import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3200";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--no-proxy-server"],
});
const context = await browser.newContext({
  viewport: { width: 412, height: 823 },
  deviceScaleFactor: 1.75,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
const sum = () =>
  page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const entries = performance.getEntriesByType("resource");
    const total = entries.reduce((n, e) => n + (e.transferSize || 0), 0) + (nav?.transferSize ?? 0);
    const byType = {};
    for (const e of entries) {
      const key =
        e.initiatorType === "img" || /\/_next\/image/.test(e.name)
          ? "images"
          : /\.js/.test(e.name)
            ? "js"
            : /\.css/.test(e.name)
              ? "css"
              : /woff2/.test(e.name)
                ? "fonts"
                : "other";
      byType[key] = (byType[key] ?? 0) + (e.transferSize || 0);
    }
    return {
      totalKb: Math.round(total / 1024),
      byTypeKb: Object.fromEntries(
        Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)]),
      ),
    };
  });
await page.goto(`${base}/`, { waitUntil: "load" });
const atLoad = await sum();
await page.waitForTimeout(6000);
const settled = await sum();
console.log(
  JSON.stringify({
    firstLoad: atLoad,
    afterSettle: settled,
    deferredKb: settled.totalKb - atLoad.totalKb,
  }),
);
await browser.close();
