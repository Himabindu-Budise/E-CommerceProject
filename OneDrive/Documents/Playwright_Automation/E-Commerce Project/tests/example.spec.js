// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/', { waitUntil: 'domcontentloaded' });

  // Wait for the link before clicking
  const getStarted = page.getByRole('link', { name: /get started/i });
  await expect(getStarted).toBeVisible();
  await getStarted.click();

  // Wait for next page content
  await expect(page.getByRole('heading', { name: /installation/i })).toBeVisible();
});
