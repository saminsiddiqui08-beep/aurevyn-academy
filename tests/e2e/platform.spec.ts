import { test, expect, freshData, asRole } from "./fixtures";

test("an admin announcement appears publicly and in the portal by audience", async ({
  page,
  consoleErrors,
}) => {
  await freshData(page);
  await asRole(page, "admin");
  await page.getByRole("link", { name: "Announcements" }).first().click();
  await page.getByTestId("new-announcement").click();
  await page.getByLabel("Title", { exact: true }).fill("Library closed on Thursday");
  await page.getByLabel("Message").fill("The learning commons is closed for stocktaking.");
  await page.getByLabel(/home announcement strip/).check();
  await page.getByTestId("save-announcement").click();
  await expect(page.getByTestId("announcements-admin")).toContainText("Library closed on Thursday");

  await page.goto("/news");
  await page.goto("/");
  await expect(page.locator("[data-strip]")).toContainText("Library closed on Thursday");

  await asRole(page, "student");
  await expect(page.getByTestId("student-announcements")).toContainText(
    "Library closed on Thursday",
  );

  await asRole(page, "admin");
  await page.goto("/admin/announcements");
  await page.getByRole("button", { name: "Unpublish Library closed on Thursday" }).click();
  await asRole(page, "parent");
  await expect(page.getByTestId("parent-announcements")).not.toContainText(
    "Library closed on Thursday",
  );

  await asRole(page, "admin");
  await page.goto("/admin/announcements");
  await page.getByTestId("new-announcement").click();
  await page.getByLabel("Title", { exact: true }).fill("Staff briefing moved");
  await page.getByLabel("Message").fill("Now at 7:45 in the commons.");
  await page.getByLabel("Audience").selectOption("staff");
  await page.getByTestId("save-announcement").click();
  await asRole(page, "parent");
  await expect(page.getByTestId("parent-announcements")).not.toContainText("Staff briefing moved");
  void consoleErrors;
});

test("an admin event shows on /events, the home preview and the portal calendar", async ({
  page,
  consoleErrors,
}) => {
  await freshData(page);
  await asRole(page, "admin");
  await page.goto("/admin/events");
  await page.getByTestId("new-event").click();
  await page.getByLabel("Title", { exact: true }).fill("Kite making afternoon");
  await page.getByLabel("One-line summary").fill("Build and fly paper kites on the field.");
  await page.getByTestId("save-event").click();
  await expect(page.getByTestId("events-admin")).toContainText("Kite making afternoon");

  await page.goto("/events");
  await expect(page.getByTestId("upcoming-events")).toContainText("Kite making afternoon");
  await page.getByRole("link", { name: "Kite making afternoon" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kite making afternoon");

  await page.goto("/");
  await expect(page.getByTestId("home-events")).toContainText("Kite making afternoon");

  await asRole(page, "student");
  await expect(page.getByTestId("student-events")).toContainText("Kite making afternoon");
  void consoleErrors;
});

test("a teacher sets work, the student finishes it and the teacher's summary updates", async ({
  page,
  consoleErrors,
}) => {
  await freshData(page);
  await asRole(page, "staff");
  await page.getByTestId("new-assignment").click();
  await page.getByLabel("Title", { exact: true }).fill("Sketch the water cycle");
  await page.getByLabel("What should students do?").fill("One page, labelled, in pencil.");
  await page.getByTestId("save-assignment").click();
  const row = page.locator('[data-assignment="Sketch the water cycle"]');
  await expect(row.getByTestId("done-summary")).toContainText("0 done");

  await asRole(page, "parent");
  await expect(page.getByTestId("parent-assignments")).toContainText("Sketch the water cycle");

  await asRole(page, "student");
  const before = Number(await page.getByTestId("open-count").textContent());
  await page.getByRole("checkbox", { name: 'Mark "Sketch the water cycle" as done' }).click();
  await expect(page.getByTestId("open-count")).toHaveText(String(before - 1));

  await asRole(page, "staff");
  await expect(
    page.locator('[data-assignment="Sketch the water cycle"]').getByTestId("done-summary"),
  ).toContainText("1 done");

  await page.getByRole("button", { name: "Delete Sketch the water cycle" }).click();
  await page.getByTestId("confirm-action").click();
  await expect(page.getByTestId("staff-assignments")).not.toContainText("Sketch the water cycle");
  void consoleErrors;
});

test("the parent dashboard shows the right announcements and events", async ({
  page,
  consoleErrors,
}) => {
  await freshData(page);
  await asRole(page, "parent");
  const notices = page.getByTestId("parent-announcements");
  await expect(notices).toContainText("7B river visit");
  await expect(notices).toContainText("Book Grade 7 parent conversations");
  await expect(notices).not.toContainText("Moderation samples due");
  await expect(notices).not.toContainText("3A garden day");
  await expect(page.getByTestId("parent-events")).toContainText("7B field visit");
  await expect(page.getByTestId("parent-events")).not.toContainText("Staff training morning");
  await page.getByRole("tab", { name: /Mehrin/ }).click();
  await expect(notices).toContainText("3A garden day");
  await expect(notices).not.toContainText("7B river visit");
  void consoleErrors;
});

test("roles are guarded and can be switched", async ({ page, consoleErrors }) => {
  await asRole(page, "student");
  await page.goto("/portal/staff");
  await expect(page.getByTestId("access-denied")).toBeVisible();
  await page.goto("/admin");
  await expect(page.getByTestId("access-denied")).toBeVisible();
  await page.goto("/portal/student");
  await expect(page.getByTestId("demo-badge")).toBeVisible();
  await page.getByTestId("switch-role").click();
  await page.getByTestId("role-staff").click();
  await expect(page).toHaveURL(/\/portal\/staff$/);
  await expect(page.getByTestId("role-badge")).toContainText("Teacher");
  void consoleErrors;
});

test("dashboard numbers match the records and stage edits reach the stage page", async ({
  page,
  consoleErrors,
}) => {
  await freshData(page);
  await asRole(page, "admin");
  await expect(page.getByTestId("stat-applications")).toHaveText("7");
  await expect(page.getByTestId("stat-new-enquiries")).toHaveText("4");
  await page.goto("/admin/academic");
  await page.getByRole("tab", { name: "Primary" }).click();
  await page
    .getByTestId("stage-intro-input")
    .fill("Primary is where children learn to read the world closely.");
  await page.getByTestId("save-stage").click();
  await page.goto("/learning/primary");
  await expect(page.getByTestId("stage-intro")).toHaveText(
    "Primary is where children learn to read the world closely.",
  );
  void consoleErrors;
});

test("reset demo data brings back the seed", async ({ page, consoleErrors }) => {
  await freshData(page);
  await asRole(page, "staff");
  await page.getByRole("button", { name: "Delete Ratio practice, set B" }).click();
  await page.getByTestId("confirm-action").click();
  await expect(page.getByTestId("staff-assignments")).not.toContainText("Ratio practice");
  await page.getByTestId("reset-demo").click();
  await page.getByTestId("confirm-action").click();
  await expect(page.getByTestId("staff-assignments")).toContainText("Ratio practice, set B");
  void consoleErrors;
});
