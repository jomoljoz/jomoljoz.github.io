import { test, expect, type Page } from '@playwright/test';

const layer = (page: Page) =>
  page.evaluate(() => (window as any).dataLayer.map((e: any) => (e[0] === undefined ? e : Array.from(e))));

test.beforeEach(async ({ page }) => {
  await page.route(/google/, (route) => route.abort());
});

test('consent is denied by default, before GTM starts', async ({ page }) => {
  await page.goto('/');
  const entries = await layer(page);
  const consent = entries.findIndex((e: any) => e[0] === 'consent' && e[1] === 'default');
  expect(consent).toBeGreaterThanOrEqual(0);
  expect(consent).toBeLessThan(entries.findIndex((e: any) => e['gtm.start']));
  expect(entries[consent][2]).toEqual({ ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
});

test('accept grants analytics only and is remembered', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await expect(page.locator('#consent')).toBeHidden();
  const updates = (await layer(page)).filter((e: any) => e[0] === 'consent' && e[1] === 'update');
  expect(updates.map((e: any) => e[2])).toEqual([{ analytics_storage: 'granted' }]);
  await page.reload();
  await expect(page.locator('#consent')).toBeHidden();
  const after = (await layer(page)).filter((e: any) => e[0] === 'consent' && e[1] === 'update');
  expect(after).toHaveLength(1);
});

test('decline stays after a reload and storage stays denied', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Decline' }).click();
  await page.reload();
  await expect(page.locator('#consent')).toBeHidden();
  expect((await layer(page)).filter((e: any) => e[0] === 'consent' && e[1] === 'update')).toEqual([]);
});

test('blocked storage does not break the banner', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get: () => { throw new Error('blocked'); } }));
  await page.goto('/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await expect(page.locator('#consent')).toBeHidden();
  expect(errors).toEqual([]);
});

test('contact clicks push events', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.addEventListener('click', (e) => e.preventDefault()));
  await page.locator('[data-event="contact_email_click"]').click();
  await page.locator('[data-event="contact_linkedin_click"]').click();
  const events = (await layer(page)).map((e: any) => e.event);
  expect(events).toContain('contact_email_click');
  expect(events).toContain('contact_linkedin_click');
});

test('a reader can withdraw consent later', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('button', { name: 'Cookie choices' }).click();
  await page.getByRole('button', { name: 'Decline' }).click();
  const updates = (await layer(page)).filter((e: any) => e[0] === 'consent' && e[1] === 'update');
  expect(updates.at(-1)![2]).toEqual({ analytics_storage: 'denied' });
  expect(await page.evaluate(() => localStorage.getItem('consent'))).toBe('denied');
});
