import { test, expect } from '@playwright/test';
import { BASE } from './config';

test('home page loads with the Toolshop title and a product list', async ({ page }) => {
  await page.goto(BASE);

  await expect(page).toHaveTitle(/Practice Software Testing/);
  await expect(page.locator('[data-test^="product-"]').first()).toBeVisible();
});
