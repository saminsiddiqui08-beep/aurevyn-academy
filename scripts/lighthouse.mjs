import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";

const base = process.env.BASE_URL ?? "http://localhost:3200";
const pages = ["/", "/learning/primary", "/admissions", "/admissions/apply"];
const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ["--headless=new", "--no-sandbox", "--no-proxy-server"],
});

const summary = [];
for (const path of pages) {
  const result = await lighthouse(`${base}${path}`, {
    port: chrome.port,
    output: "json",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    formFactor: "mobile",
    screenEmulation: {
      mobile: true,
      width: 412,
      height: 823,
      deviceScaleFactor: 1.75,
      disabled: false,
    },
  });
  const audits = result.lhr.audits;
  const row = {
    path,
    performance: Math.round(result.lhr.categories.performance.score * 100),
    accessibility: Math.round(result.lhr.categories.accessibility.score * 100),
    bestPractices: Math.round(result.lhr.categories["best-practices"].score * 100),
    seo: Math.round(result.lhr.categories.seo.score * 100),
    lcp: audits["largest-contentful-paint"].displayValue,
    cls: audits["cumulative-layout-shift"].displayValue,
    tbt: audits["total-blocking-time"].displayValue,
    fcp: audits["first-contentful-paint"].displayValue,
    weightKb: Math.round(audits["total-byte-weight"].numericValue / 1024),
    lcpElement:
      audits[
        "largest-contentful-paint-element"
      ]?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0, 120) ?? "",
  };
  summary.push(row);
  console.log(JSON.stringify(row));
}
await chrome.kill();
await mkdir("docs/lighthouse", { recursive: true });
await writeFile("docs/lighthouse/summary.json", JSON.stringify(summary, null, 2) + "\n");
