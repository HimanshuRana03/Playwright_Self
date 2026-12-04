import { expect, test } from "@playwright/test";

test("Admin can verify Employee Information and log out", async ({ page }) => {
  await page.goto("https://opensource-demo.orangehrmlive.com");

  await page.getByPlaceholder("Username").fill("Admin");
  await page.getByPlaceholder("Password").fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

  await page.getByRole("link", { name: "PIM", exact: true }).click();

  await expect(
    page.getByRole("heading", { name: "Employee Information" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: ' Add', exact: true })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Search", exact: true }),
  ).toBeVisible();

  // Confirm this locator against the live page DOM before relying on it.
  await page.locator(".oxd-userdropdown-tab").click();
  await page.getByRole('menuitem', { name: "Logout", exact: true }).click();

  await expect(page).toHaveURL(/\/auth\/login/);
  await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
});