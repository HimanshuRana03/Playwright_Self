import { test, expect } from '@playwright/test';

// spec: specs/parabank-test-plan.md
// seed: tests/seed.spec.ts

test.describe('Signed-out access and customer setup', () => {
  test('PB-B01 — Signed-out home and public navigation', async ({ page }) => {
    // 1. Start a fresh browser context and open the supplied ParaBank home URL.
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Register', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Forgot login info?' })).toBeVisible();

    // 2. Inspect the signed-out controls and open Register, then return to the home page and open Forgot login info.
    await page.getByRole('link', { name: 'Register', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Signing up is easy!' })).toBeVisible();
    await expect(page.locator('input[name="customer.firstName"]')).toBeVisible();
    await expect(page.locator('input[name="customer.username"]')).toBeVisible();
    await page.getByRole('link', { name: 'home', exact: true }).click();
    await page.getByRole('link', { name: 'Forgot login info?' }).click();
    await expect(page.getByRole('heading', { name: 'Customer Lookup' })).toBeVisible();
    await expect(page.locator('#firstName')).toBeVisible();

    // 3. Open the Services and Customer Care pages, then return Home.
    await page.getByRole('link', { name: 'Services' }).first().click();
    await expect(page.getByText('Available ParaBank SOAP')).toBeVisible();
    await page.getByRole('link', { name: 'Contact Us', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Customer Care' })).toBeVisible();
    await page.getByRole('link', { name: 'Home', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
  });
});
