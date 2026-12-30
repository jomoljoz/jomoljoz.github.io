import { test, expect } from '@playwright/test';

test('shows the name', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Jomol Jose');
});
