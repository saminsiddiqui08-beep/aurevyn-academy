import { test, expect, freshData, asRole } from "./fixtures";
import type { Page } from "@playwright/test";

async function fillStudent(page: Page, name: string) {
  const step = page.getByTestId("step-student");
  await step.getByLabel("Full name").fill(name);
  await step.getByLabel("Date of birth").fill("2016-03-14");
  await expect(page.getByTestId("dob-guide")).toContainText("Grade 7 in Middle School");
  await step.getByRole("button", { name: "Use this grade" }).click();
}

async function fillGuardians(page: Page) {
  const step = page.getByTestId("step-guardians");
  await step.getByLabel("Full name").fill("Sample Guardian");
  await step.getByLabel("Relationship to the child").fill("Mother");
  await step.getByLabel("Email").fill("guardian@example.com");
  await step.getByLabel("Phone").fill("01712 345678");
  await step.getByLabel("Home address").fill("House 1, Road 2, Dhaka");
}

test("an enquiry submits and shows up in the admin", async ({ page, consoleErrors }) => {
  await freshData(page);
  await page.goto("/admissions?stage=primary#enquire");
  const form = page.getByTestId("enquiry-form");
  await expect(form.getByLabel("Grade they'd join")).toHaveValue("g1");
  await form.getByTestId("enquiry-submit").click();
  await expect(page.getByRole("alert").first()).toContainText("Please tell us your name");
  await expect(form.getByLabel("Your name")).toBeFocused();
  await form.getByLabel("Your name").fill("Rumana Test");
  await form.getByRole("textbox", { name: "Email" }).fill("rumana@example.com");
  await form.getByRole("textbox", { name: "Phone" }).fill("+880 1812 345678");
  await form.getByLabel("Message").fill("Could we visit next week?");
  await form.getByRole("checkbox").check();
  await form.getByTestId("enquiry-submit").click();
  const reference = await page.getByTestId("enquiry-reference").textContent();
  expect(reference).toMatch(/^ENQ-/);

  await asRole(page, "admin");
  await page.getByRole("link", { name: "Enquiries" }).first().click();
  await expect(page.getByTestId("enquiries-list")).toContainText("Rumana Test");
  await expect(page.getByTestId("enquiries-list")).toContainText(reference!);
  void consoleErrors;
});

test("a full application completes, then admin changes its status and the family sees it", async ({
  page,
  context,
  consoleErrors,
}) => {
  await freshData(page);
  await page.goto("/admissions/apply");
  await fillStudent(page, "Tasnim Example");
  await page.getByTestId("apply-next").click();
  await expect(page.getByTestId("step-guardians")).toBeVisible();
  await page.getByTestId("apply-next").click();
  await expect(page.getByRole("alert").first()).toBeVisible();
  await fillGuardians(page);
  await page.getByTestId("apply-next").click();
  await expect(page.getByTestId("step-education")).toBeVisible();
  await page.getByLabel("Most recent school").fill("Sample school");
  await page.getByTestId("apply-next").click();
  await page.getByRole("button", { name: "Science", exact: true }).click();
  await page.getByLabel("Copy of the birth certificate").check();
  await page.getByTestId("apply-next").click();
  await expect(page.getByTestId("step-review")).toContainText("Tasnim Example");
  await expect(page.getByTestId("step-review")).toContainText("Grade 7");
  await page.getByTestId("apply-next").click();
  await expect(page.getByText("Please confirm the details are accurate").first()).toBeVisible();
  await page.getByRole("checkbox", { name: /I confirm/ }).check();
  await page.getByTestId("apply-next").click();

  await expect(page.getByTestId("apply-done")).toBeVisible();
  const reference = (await page.getByTestId("application-reference").textContent())!.trim();
  expect(reference).toMatch(/^AUR-27-[ACDEFHJKMNPQRTUVWXY3479]{4}$/);

  await page.getByTestId("open-status").click();
  await expect(page.getByTestId("status-title")).toHaveText("Tasnim's application");
  await expect(page.getByTestId("current-status")).toHaveAttribute("data-status", "submitted");
  await expect(page.locator("main")).not.toContainText("Example");

  const family = await context.newPage();
  await family.goto(`/admissions/application/${reference}`);
  await expect(family.getByTestId("current-status")).toHaveAttribute("data-status", "submitted");

  await asRole(page, "admin");
  await page.getByRole("link", { name: "Admissions" }).first().click();
  await page.getByTestId("app-search").fill(reference.toLowerCase());
  await page.getByRole("link", { name: reference }).click();
  await page.getByTestId("status-select").selectOption("under-review");
  await page.getByTestId("apply-status").click();
  await expect(page.getByTestId("admin-history")).toContainText("Submitted → Under Review");

  await expect(family.getByTestId("current-status")).toHaveAttribute("data-status", "under-review");
  await page.goto(`/admissions/application/${reference}`);
  await expect(page.getByTestId("current-status")).toHaveAttribute("data-status", "under-review");
  await expect(page.getByTestId("status-timeline")).toContainText("Under Review");

  await page.goto("/admissions/status");
  await page.getByLabel("Application reference").fill(reference.toLowerCase());
  await page.getByRole("button", { name: "Check status" }).click();
  await expect(page).toHaveURL(new RegExp(`${reference}$`));
  void consoleErrors;
});

test("a draft saves itself and can be resumed later", async ({ page, consoleErrors }) => {
  await freshData(page);
  await page.goto("/admissions/apply");
  await fillStudent(page, "Draft Child");
  await page.getByTestId("apply-next").click();
  await expect(page.getByTestId("step-guardians")).toBeVisible();
  await page.goto("/admissions/apply");
  await expect(page.getByTestId("resume-offer")).toBeVisible();
  await page.getByTestId("resume-draft").click();
  await expect(page.getByTestId("step-guardians")).toBeVisible();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.getByTestId("step-student").getByLabel("Full name")).toHaveValue("Draft Child");
  void consoleErrors;
});
