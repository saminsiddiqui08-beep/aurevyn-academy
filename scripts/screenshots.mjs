import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.env.BASE_URL ?? "http://localhost:3200";
const out = "docs/screenshots";
await mkdir(out, { recursive: true });
const pages = [
  ["home", "/", null],
  ["learning", "/learning", null],
  ["stage-middle-school", "/learning/middle-school", null],
  ["admissions", "/admissions", null],
  ["apply", "/admissions/apply", null],
  ["parent", "/portal/parent", "parent"],
  ["student", "/portal/student", "student"],
  ["staff", "/portal/staff", "staff"],
  ["admin-dashboard", "/admin", "admin"],
  ["admin-admissions", "/admin/admissions", "admin"],
];
const devices = [
  ["desktop", { viewport: { width: 1440, height: 900 } }],
  [
    "phone",
    { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  ],
];
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--no-proxy-server"],
});
for (const [device, options] of devices) {
  const context = await browser.newContext(options);
  await context.addInitScript(() => {
    sessionStorage.setItem("aurevyn-first-light", "1");
    localStorage.setItem("aurevyn-mode", "morning");
    localStorage.setItem("aurevyn-tier", "lite");
  });
  const page = await context.newPage();
  for (const [name, path, role] of pages) {
    await page.goto(`${base}/portal`);
    await page.evaluate(
      (r) =>
        r ? localStorage.setItem("aurevyn-role", r) : localStorage.removeItem("aurevyn-role"),
      role,
    );
    await page.goto(`${base}${path}`, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${out}/${name}-${device}.jpg`, type: "jpeg", quality: 72 });
  }
  await context.close();
}
await browser.close();
console.log("done");
