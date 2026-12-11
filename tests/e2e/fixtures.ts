import { test as base, expect, type Page } from "@playwright/test";

type Options = { tier: "full" | "lite" | "static"; skipFirstLight: boolean };

export const test = base.extend<Options & { consoleErrors: string[] }>({
  tier: ["lite", { option: true }],
  skipFirstLight: [true, { option: true }],
  consoleErrors: async ({ page, tier, skipFirstLight }, use) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(err.message));
    await page.addInitScript(
      ({ tier, skip }) => {
        if (!sessionStorage.getItem("aurevyn-test-init")) {
          sessionStorage.setItem("aurevyn-test-init", "1");
          localStorage.setItem("aurevyn-tier", tier);
          if (skip) sessionStorage.setItem("aurevyn-first-light", "1");
        }
      },
      { tier, skip: skipFirstLight },
    );
    await use(errors);
    expect(
      errors.filter((e) => !/Download the React DevTools|favicon/.test(e)),
      "console errors",
    ).toEqual([]);
  },
});

export { expect };

export async function freshData(page: Page) {
  await page.goto("/privacy");
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const req = indexedDB.deleteDatabase("aurevyn-demo");
        req.onsuccess = req.onerror = req.onblocked = () => resolve();
      }),
  );
}

export async function asRole(page: Page, role: "parent" | "student" | "staff" | "admin") {
  await page.goto("/portal");
  await page.getByTestId(`role-${role}`).click();
  await page.waitForURL(role === "admin" ? "**/admin" : `**/portal/${role}`);
}
