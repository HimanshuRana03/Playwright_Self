import { expect, test } from "@playwright/test";

test("Admin can add an employee in PIM", async ({ page }) => {
  await page.goto("https://opensource-demo.orangehrmlive.com");

  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

  await page.getByRole("link", { name: "PIM", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Employee Information" }),
  ).toBeVisible();

  await page.getByRole("button", { name: /Add/ }).click();
  await page.getByRole("textbox", { name: "First Name" }).fill("John");
  await page.getByRole("textbox", { name: "Last Name" }).fill("Doe");
  await page.getByRole("button", { name: "Save", exact: true }).click();

  await expect(
    page.getByRole("heading", { name: "Personal Details" }),
  ).toBeVisible();
  await expect(page.getByText("John Doe", { exact: true })).toBeVisible();
});
