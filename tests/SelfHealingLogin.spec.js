import { expect, test } from "@playwright/test";

async function findVisibleLocator(page, description, candidates) {
  await expect
    .poll(
      async () => {
        for (const locator of candidates) {
          if ((await locator.count()) > 0 && (await locator.first().isVisible())) {
            return true;
          }
        }

        return false;
      },
      { message: `A visible locator for ${description} should be available` },
    )
    .toBe(true);

  for (const locator of candidates) {
    if ((await locator.count()) > 0 && (await locator.first().isVisible())) {
      return locator.first();
    }
  }

  throw new Error(`Could not find a visible locator for ${description}`);
}

test(
  "Admin can log in and log out with resilient locators",
  { tag: "@regression" },
  async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com");

    const username = await findVisibleLocator(page, "Username", [
      page.getByPlaceholder("Username"),
      page.getByLabel("Username"),
      page.getByRole("textbox").first(),
    ]);
    await username.fill("Admin");

    const password = await findVisibleLocator(page, "Password", [
      page.getByPlaceholder("Password"),
      page.getByLabel("Password"),
      page.locator('input[type="password"]'),
      page.getByRole("textbox").nth(1),
    ]);
    await password.fill("admin123");

    const loginButton = await findVisibleLocator(page, "Login button", [
      page.getByRole("button", { name: "Login", exact: true }),
      page.getByText("Login", { exact: true }),
      page.locator('input[type="submit"]'),
    ]);
    await loginButton.click();

    await expect(
      page.getByRole("heading", { name: "Dashboard", exact: true }),
    ).toBeVisible();

    const userMenu = await findVisibleLocator(page, "User menu", [
      page.getByRole("button", { name: /user|profile/i }),
      page.locator(".oxd-userdropdown-tab"),
      page.locator(".oxd-userdropdown-name"),
    ]);
    await userMenu.click();

    const logout = await findVisibleLocator(page, "Logout option", [
      page.getByRole("menuitem", { name: /logout/i }),
      page.getByRole("link", { name: /logout/i }),
      page.getByText(/logout/i),
    ]);
    await logout.click();

    await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  },
);
