import { test, expect, type Page } from '@playwright/test';

const SLUGS = [
  '',
  'features/',
  'how-it-works/',
  'voice/',
  'for-shops/',
  'pricing/',
  'download/',
  'about/',
  'pilot/',
  'contact/',
  'help/',
  'privacy/',
  'terms/',
];
// Kannada is switched off for now (src/lib/locales.ts). Add it back here when it is published.
const LOCALES = [{ name: 'English', prefix: '/', lang: 'en-IN' }];
const ALL_PAGES = LOCALES.flatMap((l) => SLUGS.map((s) => ({ ...l, path: `${l.prefix}${s}` })));

async function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
  return errors;
}

test.describe('every page', () => {
  for (const p of ALL_PAGES) {
    test(`${p.path} loads and is well-formed`, async ({ page }) => {
      const errors = await collectErrors(page);
      const res = await page.goto(p.path);
      expect(res?.status()).toBe(200);

      await expect(page.locator('html')).toHaveAttribute('lang', p.lang);
      await expect(page.locator('h1')).toHaveCount(1);
      expect((await page.title()).length).toBeGreaterThan(5);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(2);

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
  test('sitemap lists every published page', async ({ request }) => {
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
  test('is hidden while only English is published', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /ಕನ್ನಡ/ })).toHaveCount(0);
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

  test('"See how it works" opens the How it works page', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('link', { name: /See how it works/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/how-it-works\/$/);
    await expect(page.locator('h1')).toBeVisible();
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

    // 9 page links plus the Join free pilot button
    const links = page.locator('#mobile-menu a');
    await expect(links).toHaveCount(10);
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

  for (const { name, path, button } of [{ name: 'English', path: '/', button: /Open menu/ }]) {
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

/**
 * Truth rules (see docs/claims-register.md). These fail the build if a claim the app cannot back up
 * ever reappears on the site, or if a placeholder becomes visible.
 */
test.describe('truth rules', () => {
  const FORBIDDEN: [RegExp, string][] = [
    [/no new app/i, 'old "no new app" story'],
    [/whatsapp voice assistant/i, 'old product description'],
    [/just speak,? on whatsapp/i, 'old headline'],
    [/₹\s?149|₹\s?299/, 'invented price'],
    [/300 entries/i, 'invented plan limit'],
    [/cookieless analytics|we use analytics/i, 'analytics claim (none installed)'],
    [/hindi/i, 'Hindi voice claim (voice is Kannada only)'],
    [/play store badge|get it on google play/i, 'Play Store badge (no listing yet)'],
    [/\[[^\]]*(todo|placeholder|to be added|founder)[^\]]*\]/i, 'visible placeholder'],
    [/lorem ipsum/i, 'filler text'],
  ];

  for (const slug of SLUGS) {
    test(`/${slug} makes no claim the app cannot back up`, async ({ page }) => {
      await page.goto('/' + slug);
      const text = await page.locator('body').innerText();
      for (const [pattern, why] of FORBIDDEN) {
        expect(text, `${why} found on /${slug}`).not.toMatch(pattern);
      }
    });
  }

  test('voice is always described as in testing', async ({ page }) => {
    await page.goto('/voice/');
    await expect(page.locator('body')).toContainText(/in testing/i);
    await expect(page.locator('body')).toContainText(/check/i);
  });

  test('the download page says the app is not on the Play Store yet', async ({ page }) => {
    await page.goto('/download/');
    await expect(page.locator('body')).toContainText(/not on the Play Store yet/i);
  });

  test('pricing shows no prices', async ({ page }) => {
    await page.goto('/pricing/');
    await expect(page.locator('body')).toContainText(/free during the pilot/i);
    expect(await page.locator('body').innerText()).not.toMatch(/₹\s?\d/);
  });
});

test.describe('links and discoverability', () => {
  test('every internal link on every page resolves', async ({ page, request }) => {
    const seen = new Set<string>();
    for (const slug of SLUGS) {
      await page.goto('/' + slug);
      const hrefs = await page.$$eval('a[href^="/"]', (as) =>
        as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!),
      );
      hrefs.forEach((h) => seen.add(h.split('#')[0]));
    }
    for (const href of seen) {
      const res = await request.get(href);
      expect(res.status(), `broken link ${href}`).toBeLessThan(400);
    }
  });

  test('home has a share image and structured data without price or rating', async ({ page, request }) => {
    await page.goto('/');
    const og = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(og).toContain('/og/og-default.png');
    expect((await request.get('/og/og-default.png')).status()).toBe(200);

    const blocks = await page.$$eval('script[type="application/ld+json"]', (s) =>
      s.map((x) => x.textContent ?? ''),
    );
    const text = blocks.join(' ');
    expect(text).toContain('SoftwareApplication');
    expect(text).not.toMatch(/aggregateRating|ratingValue|reviewCount|"price"|offers/);
  });

  test('help page lists at least 12 questions with matching FAQ data', async ({ page }) => {
    await page.goto('/help/');
    const count = await page.locator('details').count();
    expect(count).toBeGreaterThanOrEqual(12);
    const ld = await page.$$eval('script[type="application/ld+json"]', (s) =>
      s.map((x) => x.textContent ?? '').join(' '),
    );
    expect((ld.match(/"@type":"Question"/g) ?? []).length).toBe(count);
  });
});
