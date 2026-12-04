import { expect, test } from "@playwright/test";

test(
  "Create and verify a Buzz post",
  { tag: "@regression" },
  async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com");

    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(
      page.getByRole("heading", { name: "Dashboard" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Buzz", exact: true }).click();

    await expect(page.getByText("Buzz Newsfeed", { exact: true })).toBeVisible();

    const mostRecentPosts = page.getByRole("button", {
      name: /Most Recent Posts/,
    });
    await expect(mostRecentPosts).toBeVisible();

    const postBox = page.getByRole("textbox", {
      name: "What's on your mind?",
    });
    await expect(postBox).toBeVisible();

    const postText = `Regression Buzz post ${new Date().toISOString()}`;
    await postBox.fill(postText);
    await page.getByRole("button", { name: "Post", exact: true }).click();

    await mostRecentPosts.click();
    await expect(page.getByText(postText, { exact: true })).toBeVisible();

    await page.locator(".oxd-userdropdown-tab").click();
    await page.getByRole("menuitem", { name: "Logout", exact: true }).click();

    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  },
);
