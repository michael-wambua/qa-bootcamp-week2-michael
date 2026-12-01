import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('unmatched search clears prior results, shows zero products, and raises no page errors', async ({
  page,
}) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (err) => pageErrors.push(err));

  const home = new HomePage(page);

  await home.goto();

  await home.searchFor('pliers');
  await expect(home.productNames).not.toHaveCount(0);
  await expect(home.productNames.filter({ hasText: /pliers/i }).first()).toBeVisible();

  await home.searchFor('nonexistentwidget');

  await expect(home.productNames).toHaveCount(0);
  await expect(
    page.getByText('There are no products found.', { exact: true })
  ).toBeVisible();
  expect(pageErrors).toEqual([]);
});