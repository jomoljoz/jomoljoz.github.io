import { test, expect } from '@playwright/test';

test('shows the name', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Jomol Jose');
});

const mail = 'a[href="mailto:jomoljose1997@gmail.com"]';
const linkedin = 'a[href="https://www.linkedin.com/in/jomol-jose/"]';

test('sections are in order and contact works', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h2')).toHaveText(['Experience', 'What I do', 'Certificates', 'Education', 'Contact']);
  await expect(page.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '#contact');
  await expect(page.locator(mail)).toBeVisible();
  await expect(page.locator(linkedin)).toBeVisible();
});

for (const width of [320, 375, 1440]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await expect(page.locator('h2')).toHaveCount(5);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('shows all history and both contact links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#experience li.job')).toHaveCount(6);
    for (const job of await page.locator('#experience li.job').all()) await expect(job).toBeVisible();
    await expect(page.locator(mail)).toBeVisible();
    await expect(page.locator(linkedin)).toBeVisible();
  });
});

test('without a GTM ID there is no banner and no Google request', async ({ page }) => {
  const google: string[] = [];
  page.on('request', (r) => /google/.test(new URL(r.url()).hostname) && google.push(r.url()));
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('#consent')).toHaveCount(0);
  expect(google).toEqual([]);
});
