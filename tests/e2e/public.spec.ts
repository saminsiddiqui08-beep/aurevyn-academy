import { test, expect } from "./fixtures";

test("home opens and you can go to Learning", async ({ page, consoleErrors }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: /Curious minds/ })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Main" })
    .first()
    .getByRole("link", { name: "Learning" })
    .click();
  await expect(page).toHaveURL(/\/learning$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Strong foundations");
  void consoleErrors;
});

test("a stage page opens with its ages and grades", async ({ page, consoleErrors }) => {
  await page.goto("/learning/middle-school");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Middle School");
  await expect(page.getByText("Grades 6 to 8").first()).toBeVisible();
  void consoleErrors;
});

test("the admissions information shows, fees included", async ({ page, consoleErrors }) => {
  await page.goto("/admissions");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Joining AUREVYN");
  await expect(page.getByRole("heading", { name: "The admissions route" })).toBeVisible();
  await expect(page.locator("#fees")).toContainText("illustrative concept information");
  await expect(page.getByRole("button", { name: /Is there an entrance exam/ })).toBeVisible();
  void consoleErrors;
});

test("news filters by category and a story opens", async ({ page, consoleErrors }) => {
  await page.goto("/news");
  await page.getByRole("button", { name: "Community", exact: true }).click();
  await expect(page.getByTestId("news-list")).toContainText("Painting the courtyard");
  await expect(page.getByTestId("news-list")).not.toContainText("Grade 8 builds houses");
  await page.getByRole("link", { name: /Painting the courtyard/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Painting the courtyard");
  void consoleErrors;
});

test("events split into upcoming and past, with a calendar file", async ({
  page,
  consoleErrors,
}) => {
  await page.goto("/events");
  await expect(page.getByTestId("upcoming-events")).toContainText("Admissions open morning");
  await expect(page.getByTestId("past-events")).toContainText("Debate league final");
  const download = page.waitForEvent("download");
  await page.getByTestId("ics-download").first().click();
  expect((await download).suggestedFilename()).toMatch(/\.ics$/);
  void consoleErrors;
});

test("the 404 page offers a way home", async ({ page }) => {
  await page.goto("/somewhere-uncharted");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "This part of the map is blank",
  );
  await expect(page.getByRole("link", { name: "Back to the home page" })).toBeVisible();
});
