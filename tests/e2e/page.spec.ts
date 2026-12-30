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

test('has search and share data', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Jomol Jose | Web analytics & tag implementation');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description!.length).toBeGreaterThanOrEqual(70);
  expect(description!.length).toBeLessThanOrEqual(160);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://jomoljoz.github.io/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://jomoljoz.github.io/og.png');
  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(person['@type']).toBe('Person');
  expect(person.sameAs).toContain('https://www.linkedin.com/in/jomol-jose/');
  for (const path of ['/sitemap-index.xml', '/robots.txt', '/og.png', '/favicon.svg']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('404 page links home', async ({ page }) => {
  await page.goto('/404');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
  await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
});

test('uses JetBrains Mono for headings and text', async ({ page }) => {
  await page.goto('/');
  for (const selector of ['body', 'h1', 'h2']) {
    await expect(page.locator(selector).first()).toHaveCSS('font-family', /JetBrains Mono/);
  }
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => [...document.fonts].some((f) => f.family.includes('JetBrains') && f.status === 'loaded'))).toBe(true);
});
