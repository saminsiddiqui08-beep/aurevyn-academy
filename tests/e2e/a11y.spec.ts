import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "./fixtures";

const PUBLIC = [
  "/",
  "/about",
  "/learning",
  "/learning/early-years",
  "/student-life",
  "/campus",
  "/admissions",
  "/admissions/apply",
  "/admissions/status",
  "/admissions/application/AUR-27-K4QX",
  "/news",
  "/news/the-river-question",
  "/events",
  "/events/winter-concert",
  "/contact",
  "/privacy",
  "/terms",
];

async function audit(page: import("@playwright/test").Page, path: string) {
  await page.goto(path);
  await page.waitForTimeout(700);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const serious = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  return serious.map(
    (v) =>
      `${v.id}: ${v.nodes
        .slice(0, 3)
        .map((n) => n.target.join(" "))
        .join(" | ")}`,
  );
}

for (const mode of ["morning", "evening"] as const) {
  test(`public pages have no serious accessibility issues in ${mode}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.addInitScript((m) => {
      localStorage.setItem("aurevyn-mode", m);
      localStorage.setItem("aurevyn-tier", "static");
      sessionStorage.setItem("aurevyn-first-light", "1");
    }, mode);
    const problems: string[] = [];
    for (const path of PUBLIC)
      problems.push(...(await audit(page, path)).map((p) => `${path} ${p}`));
    expect(problems).toEqual([]);
  });
}

test("portal and admin pages have no serious accessibility issues", async ({ page }) => {
  test.setTimeout(180_000);
  const problems: string[] = [];
  for (const [role, paths] of [
    ["parent", ["/portal/parent"]],
    ["student", ["/portal/student"]],
    ["staff", ["/portal/staff"]],
    [
      "admin",
      [
        "/admin",
        "/admin/admissions",
        "/admin/admissions/app-1",
        "/admin/enquiries",
        "/admin/announcements",
        "/admin/events",
        "/admin/academic",
        "/admin/content",
        "/admin/settings",
      ],
    ],
  ] as const) {
    await page.goto("/portal");
    await page.evaluate((r) => localStorage.setItem("aurevyn-role", r), role);
    for (const path of paths)
      problems.push(...(await audit(page, path)).map((p) => `${path} ${p}`));
  }
  await page.goto("/portal");
  problems.push(...(await audit(page, "/portal")).map((p) => `/portal ${p}`));
  expect(problems).toEqual([]);
});
