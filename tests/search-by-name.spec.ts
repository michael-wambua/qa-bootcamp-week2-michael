import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('MS-6: search by name returns only matching products', async ({ page }) => {
  const home = new HomePage(page);

  await home.goto();
  await home.searchFor('pliers');

  const names = await home.getProductNames();
  expect(names.length).toBeGreaterThan(0);
  for (const name of names) {
    expect(name.toLowerCase()).toContain('pliers');
  }
});