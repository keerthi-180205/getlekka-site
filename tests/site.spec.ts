import { test, expect, type Page } from '@playwright/test';

const SLUGS = ['', 'pricing/', 'about/', 'pilot/', 'contact/', 'privacy/', 'terms/'];
const LOCALES = [
  { name: 'English', prefix: '/', lang: 'en-IN' },
  { name: 'Kannada', prefix: '/kn/', lang: 'kn-IN' },
];
const ALL_PAGES = LOCALES.flatMap((l) => SLUGS.map((s) => ({ ...l, path: `${l.prefix}${s}` })));

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  return errors;
}

test.describe('every page, both languages', () => {
  for (const p of ALL_PAGES) {
    test(`${p.path} loads and is well-formed`, async ({ page }) => {
      const errors = await collectErrors(page);
      const res = await page.goto(p.path);
      expect(res?.status()).toBe(200);

      await expect(page.locator('html')).toHaveAttribute('lang', p.lang);
      await expect(page.locator('h1')).toHaveCount(1);
      expect((await page.title()).length).toBeGreaterThan(5);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(3);

      // no horizontal scrolling at any tested viewport (360px mobile project included)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);

      // brand check: the old name must not reappear
      expect((await page.content()).toLowerCase()).not.toContain('bololekka');
      expect(errors).toEqual([]);
    });
  }
});

test.describe('site files', () => {
  test('sitemap lists every page in both languages', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const xml = await res.text();
    expect((xml.match(/<loc>/g) ?? []).length).toBe(ALL_PAGES.length);
    expect(xml).not.toContain('/dev/');
  });

  test('robots.txt points to the sitemap', async ({ request }) => {
    const txt = await (await request.get('/robots.txt')).text();
    expect(txt).toContain('Sitemap:');
  });

  test('friendly 404 page exists', async ({ page }) => {
    await page.goto('/404.html');
    await expect(page.locator('h1')).toBeVisible();
  });
});

test.describe('language switch', () => {
  test('keeps you on the same page (English → Kannada → English)', async ({ page }) => {
    await page.goto('/pricing/');
    await page.getByRole('link', { name: /ಕನ್ನಡ/ }).first().click();
    await expect(page).toHaveURL(/\/kn\/pricing\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'kn-IN');

    await page
      .getByRole('link', { name: /Switch to English/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/pricing\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-IN');
  });
});

test.describe('pilot form', () => {
  test('empty submit shows an error for every required field and focuses the first', async ({ page }) => {
    await page.goto('/pilot/');
    await page.locator('form button[type="submit"]').click();

    await expect(page.locator('form [role="alert"]').first()).toBeVisible();
    await expect(page.locator('[aria-invalid="true"]')).toHaveCount(6);
    await expect(page.locator('#pilot-name')).toBeFocused();
  });

  test('every field has an accessible label', async ({ page }) => {
    await page.goto('/pilot/');
    for (const label of [/Your name/, /Shop name/, /Shop type/, /Area/, /WhatsApp number/]) {
      await expect(page.getByLabel(label).first()).toBeVisible();
    }
  });

  test('rejects an invalid phone number', async ({ page }) => {
    await page.goto('/pilot/');
    await page.getByLabel(/Your name/).fill('Test User');
    await page.getByLabel(/Shop name/).fill('Test Shop');
    await page.getByLabel(/Shop type/).selectOption('kirana');
    await page.getByLabel(/Area/).fill('Hubballi');
    await page.getByLabel(/WhatsApp number/).fill('12345');
    await page.getByRole('checkbox').check();
    await page.locator('form button[type="submit"]').click();
    await expect(page.locator('#pilot-phone-error')).toBeVisible();
  });

  test('never shows a fake "thank you" when the form id is not configured', async ({ page }) => {
    await page.goto('/pilot/');
    await page.getByLabel(/Your name/).fill('Test User');
    await page.getByLabel(/Shop name/).fill('Test Shop');
    await page.getByLabel(/Shop type/).selectOption('kirana');
    await page.getByLabel(/Area/).fill('Hubballi');
    await page.getByLabel(/WhatsApp number/).fill('9876543210');
    await page.getByRole('checkbox').check();
    await page.locator('form button[type="submit"]').click();

    await expect(page.locator('form [role="alert"]')).toContainText(/couldn't send/i);
    await expect(page.getByRole('status')).toHaveCount(0);
  });
});

test.describe('contact form', () => {
  test('validates required fields and email format', async ({ page }) => {
    await page.goto('/contact/');
    await page.locator('form button[type="submit"]').click();
    await expect(page.locator('[aria-invalid="true"]')).toHaveCount(3);

    await page.getByLabel(/Your name/).fill('Test');
    await page.getByLabel(/Email address/).fill('not-an-email');
    await page.getByLabel(/Message/).fill('Hello');
    await page.locator('form button[type="submit"]').click();
    await expect(page.locator('#contact-email-error')).toBeVisible();
  });
});

test.describe('home page interactions', () => {
  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('/');
    const second = page.locator('details').nth(1);
    await expect(second).not.toHaveAttribute('open', '');
    await second.locator('summary').click();
    await expect(second).toHaveAttribute('open', '');
  });

  test('chat demo can be paused (animation control)', async ({ page, isMobile }) => {
    test.skip(!!isMobile, 'same component; checked on desktop');
    await page.goto('/');
    const chat = page.locator('[data-chat]');
    await expect(chat).toHaveClass(/chat-anim/);
    await page.getByRole('button', { name: /Pause animation/i }).click();
    await expect(chat).not.toHaveClass(/chat-anim/);
  });

  test('"See how it works" scrolls to the how-it-works section', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /See how it works/ }).click();
    await expect(page).toHaveURL(/#how$/);
    await expect(page.locator('#how')).toBeInViewport();
  });
});

/**
 * Mobile menu. "Visible" is not enough here: a menu collapsed to a thin strip still counts as
 * visible, which is how that bug once slipped through. These tests measure the panel's real size
 * and check that each link is on screen and not covered by anything else.
 */
test.describe('mobile menu', () => {
  test.beforeEach(({ isMobile }) => {
    test.skip(!isMobile, 'the menu button only exists on small screens');
  });

  /** Asserts the open menu fills everything under the header and all its links can be tapped. */
  async function expectFullScreenMenu(page: Page) {
    const viewport = page.viewportSize()!;
    const header = (await page.locator('header').boundingBox())!;
    const menu = (await page.locator('#mobile-menu').boundingBox())!;

    // starts right under the header and reaches the bottom of the screen (2px rounding slack)
    expect(Math.abs(menu.y - (header.y + header.height))).toBeLessThanOrEqual(2);
    expect(menu.y + menu.height).toBeGreaterThanOrEqual(viewport.height - 2);
    expect(menu.width).toBe(viewport.width);

    // How it works, Pricing, About, Contact, Join free pilot
    const links = page.locator('#mobile-menu a');
    await expect(links).toHaveCount(5);
    for (const link of await links.all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
      const onTop = await link.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
        return el.contains(hit);
      });
      expect(onTop, `"${await link.innerText()}" is covered by another element`).toBe(true);
    }
  }

  for (const { name, path, button } of [
    { name: 'English', path: '/', button: /Open menu/ },
    { name: 'Kannada', path: '/kn/', button: /ಮೆನು ತೆರೆಯಿರಿ/ },
  ]) {
    test(`${name}: fills the screen at the top of the page`, async ({ page }) => {
      await page.goto(path);
      await page.getByRole('button', { name: button }).click();
      await expectFullScreenMenu(page);
    });

    test(`${name}: fills the screen after scrolling down`, async ({ page }) => {
      await page.goto(path);
      // far enough that the sticky "Join free pilot" bar is showing too
      await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
      await page.getByRole('button', { name: button }).click();
      await expectFullScreenMenu(page);
    });
  }

  test('closes with Escape', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Open menu/ }).click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).toBeHidden();
  });

  test('tapping a link opens that page and closes the menu', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /Open menu/ }).click();
    await page
      .locator('#mobile-menu')
      .getByRole('link', { name: /Pricing/ })
      .click();
    await expect(page).toHaveURL(/\/pricing\/$/);
    await expect(page.locator('#mobile-menu')).toBeHidden();
  });
});
