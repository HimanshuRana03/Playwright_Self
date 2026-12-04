import { expect, test } from "@playwright/test";

const loginCases = [
  {
    username: "Admin",
    password: "admin123",
    expected: "Dashboard",
  },
  {
    username: "fakeuser",
    password: "fakepass",
    expected: "Invalid credentials",
  },
  {
    username: "ESSUser1",
    password: "ess123",
    expected: "Invalid credentials",
  },
] as const;

for (const loginCase of loginCases) {
  test(
    `Login test for ${loginCase.username}`,
    { tag: ["@smoke", "@login", "@P1"] },
    async ({ page }) => {
      await page.goto(
        "https://opensource-demo.orangehrmlive.com",
        { waitUntil: "domcontentloaded", timeout: 90_000 },
      );

      await page.getByPlaceholder("Username").fill(loginCase.username);
      await page.getByPlaceholder("Password").fill(loginCase.password);
      await page.getByRole("button", { name: "Login" }).click();

      if (loginCase.expected === "Dashboard") {
        await expect(
          page.getByRole("heading", { name: "Dashboard", exact: true }),
        ).toBeVisible();

        await page.locator(".oxd-userdropdown-name").click();
        await page.getByRole("menuitem", { name: "Logout" }).click();
        await expect(
          page.getByRole("heading", { name: "Login" }),
        ).toBeVisible();
      } else {
        await expect(
          page.getByText(loginCase.expected, { exact: true }),
        ).toBeVisible();
      }
    },
  );
}
