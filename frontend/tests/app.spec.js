const { test, expect } = require('@playwright/test');

test('Employee Management application loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toContainText('Employee');
});

test('Application displays dashboard', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toContainText('Dashboard');
});
