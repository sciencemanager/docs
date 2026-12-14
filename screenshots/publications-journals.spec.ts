import { test, expect, type Page } from '@playwright/test';

/**
 * Screenshots by role for 02-core-features/02-publications.md and 09-journals.md.
 * Separate spec to keep docs-screenshots.spec.ts under the 500-line limit.
 * Run:  npm run screenshots -- publications-journals   (frontend :5173, API :8080, demo fixtures)
 *
 * Roles: User (read-only), Contributor (researcher0), Manager.
 */
const BASE = process.env.APP_URL ?? 'http://localhost:5173';
const GROUP = process.env.GROUP_SLUG ?? 'nanotech-lab';
const PASSWORD = process.env.DOCS_PASSWORD ?? 'Demo1234!';
const PUBS_OUT = 'static/img/docs/publications';
const JOURNALS_OUT = 'static/img/docs/journals';

const ROLES = [
  ['user', 'user@sciencemanager.demo'],
  ['contributor', 'researcher0@sciencemanager.demo'],
  ['manager', 'manager@sciencemanager.demo'],
] as const;

test.use({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', locale: 'es-ES' });

async function settle(page: Page) {
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.animate-pulse')).toHaveCount(0, { timeout: 15_000 });
}

/** Grows the viewport to the page height so the fixed sidebar/header render once. */
async function shot(page: Page, path: string) {
  await page.setViewportSize({ width: 1440, height: 900 });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: 1440, height: Math.max(900, h) });
  await page.waitForTimeout(300);
  await expect(page.locator('.animate-pulse')).toHaveCount(0, { timeout: 15_000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path });
}

async function loginAs(page: Page, email: string) {
  await page.addInitScript(() => {
    localStorage.setItem('msoc-language', 'es');
    localStorage.setItem('theme', 'light');
  });
  await page.goto(`${BASE}/auth/login`);
  await page.locator('#email').fill(email);
  await page.locator('#userpwd').fill(PASSWORD);
  await page.locator('button[type=submit]').click();
  await page.waitForURL(new RegExp(`/${GROUP}`), { timeout: 20_000 });
}

async function openList(page: Page, path: string) {
  await page.goto(`${BASE}/${GROUP}${path}`);
  await settle(page);
  await expect(page.locator('table tbody tr').first()).toBeVisible({ timeout: 15_000 });
  await page.mouse.move(700, 700);
}

for (const [role, email] of ROLES) {
  test(`publications list (${role})`, async ({ page }) => {
    await loginAs(page, email);
    await openList(page, '/publications');
    await shot(page, `${PUBS_OUT}/publications-list-${role}.png`);
  });
}

// The URL carries the filters (?year=…&sort=<key>:<dir>, see publicationUrlFilters.ts).
test('publications list opened from a shared link (contributor)', async ({ page }) => {
  await loginAs(page, 'researcher0@sciencemanager.demo');
  await openList(page, '/publications?year=2025&sort=createdAt:desc');
  await shot(page, `${PUBS_OUT}/publications-filtered-url-contributor.png`);
});

for (const [role, email] of ROLES) {
  test(`journal detail (${role})`, async ({ page }) => {
    await loginAs(page, email);
    await openList(page, '/consultation/journals');
    await page.locator('table tbody tr a[href*="/consultation/journals/"]').first().click();
    await page.waitForURL(/\/consultation\/journals\/[^/]+$/);
    await expect(page.getByText('Editorial').first()).toBeVisible({ timeout: 15_000 });
    await settle(page);
    await page.mouse.move(700, 700);
    await shot(page, `${JOURNALS_OUT}/journal-detail-${role}.png`);
  });
}
