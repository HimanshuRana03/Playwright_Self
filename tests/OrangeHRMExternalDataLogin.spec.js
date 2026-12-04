import { expect, test } from "@playwright/test";
import { parse } from "csv-parse/sync";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const loginData = parse(
  readFileSync(join(process.cwd(), "test-data", "loginData.csv"), "utf8"),
  {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  },
);

if (loginData.length === 0) {
  throw new Error("No login cases found in test-data/loginData.csv");
}

test.describe("OrangeHRM CSV-driven login validation", () => {
  test.afterEach(async ({}, testInfo) => {
    const result =
      testInfo.status === "passed"
        ? "PASS"
        : testInfo.status === "skipped"
          ? "SKIP"
          : "FAIL";
    console.log(`${result}: ${testInfo.title}`);
  });

  for (const { Username, Password, Expected } of loginData) {
    test(
      `Login as ${Username}, expect ${Expected}`,
      { tag: ["@smoke", "@login", "@P1"] },
      async ({ page }) => {
        await page.goto(
          "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
          { waitUntil: "domcontentloaded" },
        );
        await page.getByPlaceholder("Username").fill(Username);
        await page.getByPlaceholder("Password").fill(Password);
        await page.getByRole("button", { name: "Login" }).click();

        if (Expected === "Dashboard") {
          await expect(
            page.getByRole("heading", { name: "Dashboard", exact: true }),
          ).toBeVisible();
        } else {
          await expect(
            page.getByText("Invalid credentials", { exact: true }),
          ).toBeVisible();
        }
      },
    );
  }
});
