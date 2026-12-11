import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
const chrome = await chromeLauncher.launch({
  chromePath: "/usr/bin/google-chrome",
  chromeFlags: ["--headless=new", "--no-sandbox", "--no-proxy-server"],
});
const r = await lighthouse("http://localhost:3200" + (process.argv[2] ?? "/"), {
  port: chrome.port,
  output: "json",
  onlyCategories: ["performance"],
  formFactor: "mobile",
  screenEmulation: {
    mobile: true,
    width: 412,
    height: 823,
    deviceScaleFactor: 1.75,
    disabled: false,
  },
});
const a = r.lhr.audits;
console.log(
  Object.keys(a)
    .filter((k) => k.includes("lcp") || k.includes("largest"))
    .join(","),
);
for (const k of Object.keys(a).filter((k) => k.includes("lcp") || k.includes("largest")))
  console.log(k, JSON.stringify(a[k].details ?? a[k].displayValue ?? "").slice(0, 700));
console.log(
  "LCP",
  a["largest-contentful-paint"].displayValue,
  "TBT",
  a["total-blocking-time"].displayValue,
);
await chrome.kill();
