import { test, expect } from "./fixtures";

test.describe("Living Atlas hero", () => {
  test("switching to Evening repaints the scene and the site, and the choice is remembered", async ({
    page,
    consoleErrors,
  }) => {
    await page.addInitScript(() => localStorage.setItem("aurevyn-mode", "morning"));
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-mode", "morning");
    const before = await page.evaluate(() =>
      getComputedStyle(document.querySelector("[data-surface=site]")!)
        .getPropertyValue("--surface")
        .trim(),
    );
    await page.locator(".hero-strip").getByRole("radio", { name: "Evening" }).click();
    await expect(html).toHaveAttribute("data-mode", "evening");
    await expect(page.locator('[data-scene="evening"]')).toBeVisible();
    const after = await page.evaluate(() =>
      getComputedStyle(document.querySelector("[data-surface=site]")!)
        .getPropertyValue("--surface")
        .trim(),
    );
    expect(before).not.toBe(after);
    expect(await page.evaluate(() => localStorage.getItem("aurevyn-mode"))).toBe("evening");
    void consoleErrors;
  });

  test("first visit picks the mode from the time in Dhaka", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2026-12-12T07:30:00+06:00"));
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-mode", "morning");
    await page.evaluate(() => localStorage.clear());
    await page.clock.setFixedTime(new Date("2026-12-12T19:15:00+06:00"));
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-mode", "evening");
  });

  test("Which stage fits? handles the cut-off dates", async ({ page, consoleErrors }) => {
    await page.goto("/");
    const input = page.getByTestId("stage-finder-dob").first();
    const result = page.getByTestId("stage-finder-result").first();
    const check = async (date: string, text: string) => {
      await expect(async () => {
        await input.fill(date);
        await expect(input).toHaveValue(date, { timeout: 1000 });
        await expect(result).toContainText(text, { timeout: 1000 });
      }).toPass({ timeout: 8000 });
    };
    await check("2022-09-01", "Grade 1 · Primary");
    await check("2022-09-02", "EY2 · Early Years");
    await check("2024-09-02", "A little young");
    await check("2016-03-14", "Grade 7 · Middle School");
    await page.getByTestId("stage-finder-enquire").click();
    await expect(page).toHaveURL(/grade=g7/);
    await expect(page.getByTestId("enquiry-form").getByLabel("Grade they'd join")).toHaveValue(
      "g7",
    );
    void consoleErrors;
  });

  test.describe("full motion", () => {
    test.use({ tier: "full" });

    test("depth layers appear and the scroll dive reaches Philosophy", async ({
      page,
      consoleErrors,
    }) => {
      await page.goto("/");
      await expect(page.locator('[data-depth="jali"]')).toBeVisible();
      await expect(page.locator('[data-depth="leaves"]')).toBeVisible();
      await expect(page.locator(".hero")).toHaveClass(/dive-on/);
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(1500);
      const heading = page.locator("#philosophy-title");
      await expect(heading).toBeInViewport();
      const onTop = await heading.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + 10, r.top + r.height / 2);
        return !!hit && (el === hit || el.contains(hit));
      });
      expect(onTop).toBe(true);
      void consoleErrors;
    });

    test("the Pathway draws and every station opens", async ({ page, consoleErrors }) => {
      await page.goto("/");
      await expect(page.locator("#pathway")).toHaveClass(/is-enhanced/);
      const track = page.locator("[data-pathway-track]");
      const box = await track.boundingBox();
      await page.evaluate(
        (y) => window.scrollTo(0, y),
        (box?.y ?? 0) + (box?.height ?? 0) - 900 + (await page.evaluate(() => scrollY)),
      );
      await page.waitForTimeout(1200);
      await expect(page.locator('[data-station="3"]')).toHaveCSS("opacity", "1");
      void consoleErrors;
    });

    test("the River Question moves through its chapters", async ({ page, consoleErrors }) => {
      await page.goto("/");
      await expect(page.locator("#river")).toHaveClass(/is-enhanced/);
      await page.locator('[data-river-chapter="2"]').scrollIntoViewIfNeeded();
      await page.mouse.wheel(0, 200);
      await expect(page.locator("[data-river-counter]")).toHaveText(/03 \/ 04|04 \/ 04/);
      void consoleErrors;
    });

    test("First Light plays once and skips on a key press", async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await context.newPage();
      await page.addInitScript(() => localStorage.setItem("aurevyn-tier", "full"));
      await page.goto("/", { waitUntil: "commit" });
      await page.waitForSelector("[data-hero]");
      await expect(page.locator("html")).toHaveClass(/first-light/);
      await page.keyboard.press("Shift");
      await expect(page.locator("html")).not.toHaveClass(/first-light(\s|$)/);
      await page.reload();
      await page.waitForSelector("[data-hero]");
      await expect(page.locator("html")).not.toHaveClass(/first-light(\s|$)/);
      await context.close();
    });
  });

  test("on a phone the Pathway and River fall back to stacked layouts", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      localStorage.setItem("aurevyn-tier", "full");
      sessionStorage.setItem("aurevyn-first-light", "1");
    });
    await page.goto("/");
    await page.waitForTimeout(1500);
    await expect(page.locator("#pathway")).not.toHaveClass(/is-enhanced/);
    await expect(page.locator(".hero")).not.toHaveClass(/dive-on/);
    await expect(page.locator(".river-inline-photo").first()).toBeVisible();
    await page.getByTestId("stage-finder-open").click();
    await expect(page.getByRole("dialog", { name: "Which stage fits?" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Which stage fits?" })).toBeHidden();
    await context.close();
  });
});

test.describe("Field Guide", () => {
  test("drag, keys, buttons and the detail sheet all work", async ({ page, consoleErrors }) => {
    await page.goto("/campus");
    const rail = page.locator("[data-field-rail]");
    await rail.focus();
    await page.keyboard.press("ArrowRight");
    await expect.poll(() => rail.evaluate((el) => el.scrollLeft)).toBeGreaterThan(50);
    await page.getByRole("button", { name: "Previous space" }).click();
    await expect.poll(() => rail.evaluate((el) => el.scrollLeft)).toBeLessThan(10);
    const box = await rail.boundingBox();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + 100);
    await page.mouse.down();
    await page.mouse.move(box!.x + box!.width / 2 - 300, box!.y + 100, { steps: 6 });
    await page.mouse.up();
    await expect.poll(() => rail.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
    const opener = page.getByRole("button", { name: "Open Science laboratories" });
    await opener.click();
    const dialog = page.getByRole("dialog", { name: "Science laboratories" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("fume extraction");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    void consoleErrors;
  });
});

test.describe("motion safety", () => {
  test.use({ reducedMotion: "reduce" });

  test("reduced motion shows a still, complete hero with no First Light", async ({ browser }) => {
    const context = await browser.newContext({
      reducedMotion: "reduce",
      viewport: { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveClass(/first-light/);
    await expect(page.locator("html")).toHaveAttribute("data-tier", "static");
    await expect(page.locator(".hero")).not.toHaveClass(/dive-on/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("[data-hero-contours]")).toHaveCSS("opacity", "0");
    await context.close();
  });
});

test.describe("lite tier", () => {
  test.use({ tier: "lite" });
  test("keeps the photos, layers and switch but drops WebGL", async ({ page, consoleErrors }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-tier", "lite");
    await expect(page.locator('[data-depth="jali"]')).toBeVisible();
    await page.waitForTimeout(800);
    await expect(page.locator("[data-hero-contours]")).toHaveCSS("opacity", "0");
    await page.locator(".hero-strip").getByRole("radio", { name: "Evening" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-mode", "evening");
    void consoleErrors;
  });
});

test.describe("structure and performance guards", () => {
  test.use({ tier: "full" });

  test("no sticky section has a transformed, filtered or will-change ancestor", async ({
    page,
  }) => {
    for (const path of ["/", "/about", "/news/the-river-question"]) {
      await page.goto(path);
      await page.waitForTimeout(1500);
      const offenders = await page.evaluate(() => {
        const out: string[] = [];
        const stickies = Array.from(document.querySelectorAll<HTMLElement>("body *")).filter(
          (el) => getComputedStyle(el).position === "sticky",
        );
        for (const sticky of stickies) {
          let node = sticky.parentElement;
          while (node && node !== document.documentElement) {
            const s = getComputedStyle(node);
            if (
              s.transform !== "none" ||
              s.filter !== "none" ||
              (s.willChange !== "auto" && s.willChange !== "")
            )
              out.push(`${node.tagName}.${node.className}`.slice(0, 80));
            node = node.parentElement;
          }
        }
        return out;
      });
      expect(offenders, path).toEqual([]);
    }
  });

  test("the home page never downloads portal or admin code", async ({ page }) => {
    const bodies: string[] = [];
    page.on("response", async (response) => {
      if (response.url().endsWith(".js")) bodies.push(await response.text().catch(() => ""));
    });
    await page.goto("/");
    await page.mouse.move(400, 400);
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(2500);
    expect(bodies.length).toBeGreaterThan(3);
    const leaked = bodies.filter(
      (b) =>
        b.includes("Good to see you, Nusrat") ||
        b.includes("Every number here is counted") ||
        b.includes("Choose who you'd like to be"),
    );
    expect(leaked.length).toBe(0);
  });

  test("repeated navigation leaves no leaked scroll triggers", async ({ page, consoleErrors }) => {
    await page.goto("/");
    await page.waitForFunction(
      () =>
        (window as unknown as { __motionDebug?: { triggers: () => number } }).__motionDebug !==
        undefined,
      null,
      { timeout: 15_000 },
    );
    await page.waitForTimeout(1500);
    const count = () =>
      page.evaluate(() =>
        (
          window as unknown as { __motionDebug: { triggers: () => number } }
        ).__motionDebug.triggers(),
      );
    const start = await count();
    for (let i = 0; i < 4; i += 1) {
      await page
        .getByRole("navigation", { name: "Main" })
        .first()
        .getByRole("link", { name: "About" })
        .click();
      await expect(page).toHaveURL(/\/about$/);
      await page.waitForTimeout(600);
      await page.getByRole("link", { name: "AUREVYN Academy home" }).first().click();
      await expect(page).toHaveURL(/\/$/);
      await page.waitForTimeout(1500);
    }
    expect(await count()).toBeLessThanOrEqual(start);
    void consoleErrors;
  });
});

const WIDTHS = [360, 390, 834, 1024, 1440, 1920];
const PAGES = [
  "/",
  "/about",
  "/learning",
  "/learning/senior-school",
  "/student-life",
  "/campus",
  "/admissions",
  "/admissions/apply",
  "/news",
  "/events",
  "/contact",
  "/portal",
];

test("no page scrolls sideways at any width", async ({ browser }) => {
  test.setTimeout(180_000);
  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 800 } });
    await context.addInitScript(() => sessionStorage.setItem("aurevyn-first-light", "1"));
    const page = await context.newPage();
    for (const path of PAGES) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
    await context.close();
  }
});
