// Guards the landing page in `site/` (items 24 and 38): its links, the privacy promise that it loads nothing from
// anywhere else but the analytics script, that its images, font and icon load, the hero's try-it demo (scripted Smart switch, by click or by key, and its mini Peek), "Copy link
// for your computer" on a phone, and that its font and icon are the current copies. The page is served at its real Pages URL from disk;
// no extension is involved. Look, layout and copy wording are the author's review, not this spec's.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { expect, type Page, test } from '@playwright/test';

const ROOT = resolve(import.meta.dirname, '..');
const SITE = join(ROOT, 'site');
const PAGES = 'https://itigancov.github.io/speedlink/';
const STORE_ITEM = 'https://chromewebstore.google.com/detail/kddkenmaadibebdpekhfibihfpealhbe';
const ISSUES = 'https://github.com/itigancov/speedlink/issues';
const REPO = 'https://github.com/itigancov/speedlink';
const ANALYTICS = 'https://static.cloudflareinsights.com/beacon.min.js';

interface Visit {
  /** Requests for anything outside `site/`: they fail, and the test fails on them. */
  outside: string[];
  /** Requests inside `site/` for a file that isn't there. */
  missing: string[];
}

/**
 * Opens the page at its Pages URL with every request routed: `site/` is served from disk (a folder from its
 * `index.html`), a missing file 404s, anything else is aborted and recorded. Scrolls to the end so lazy images load.
 */
async function visit(page: Page): Promise<Visit> {
  const visit: Visit = { outside: [], missing: [] };
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (!url.startsWith(PAGES)) {
      visit.outside.push(url);
      return route.abort();
    }
    const path = decodeURIComponent(new URL(url).pathname.slice(new URL(PAGES).pathname.length));
    const file = join(SITE, path === '' || path.endsWith('/') ? `${path}index.html` : path);
    if (!existsSync(file)) {
      visit.missing.push(url);
      return route.fulfill({ status: 404 });
    }
    return route.fulfill({ status: 200, body: readFileSync(file), contentType: contentType(file) });
  });
  await page.goto(PAGES);
  for (const image of await page.locator('img').all()) await image.scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  return visit;
}

function contentType(file: string): string {
  const types: Record<string, string> = {
    '.html': 'text/html; charset=utf-8',
    '.png': 'image/png',
    '.woff2': 'font/woff2',
  };
  return types[extname(file)] ?? 'application/octet-stream';
}

test('the Add to Chrome buttons open the Store item', async ({ page }) => {
  await visit(page);
  const buttons = page.getByRole('link', { name: 'Add to Chrome' });
  expect(await buttons.count()).toBeGreaterThanOrEqual(2);
  for (const href of await hrefs(page, 'Add to Chrome')) expect(href).toBe(STORE_ITEM);
});

test('links the privacy policy, Support on GitHub Issues and the source', async ({ page }) => {
  await visit(page);
  expect(await hrefs(page, 'Privacy policy')).toContain('privacy/');
  expect(await hrefs(page, 'Support')).toEqual([ISSUES]);
  expect(new Set(await hrefs(page, 'Source on GitHub'))).toEqual(new Set([REPO]));
});

test('requests nothing from outside site/ but the analytics script', async ({ page }) => {
  const { outside } = await visit(page);
  expect(outside).toEqual([ANALYTICS]);
});

test('every image, font and icon it references is in site/ and loads', async ({ page }) => {
  const { missing } = await visit(page);
  expect(missing).toEqual([]);
  const references = await page.evaluate(() => [
    ...[...document.images].map((image) => image.currentSrc),
    ...[...document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"], link[rel="preload"]')].map(
      (link) => link.href,
    ),
    ...[...document.querySelectorAll<HTMLMetaElement>('meta[property="og:image"], meta[name="twitter:image"]')].map(
      (meta) => meta.content,
    ),
  ]);
  expect(references.length).toBeGreaterThan(0);
  for (const url of references) {
    expect(url, 'inside the Pages site').toMatch(new RegExp(`^${PAGES}`));
    expect(existsSync(join(SITE, new URL(url).pathname.slice(new URL(PAGES).pathname.length))), url).toBe(true);
  }
  const unloaded = await page.evaluate(() =>
    [...document.images].filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.src),
  );
  expect(unloaded).toEqual([]);
  const fonts = await page.evaluate(() => [...document.fonts].map(({ family, status }) => `${family}: ${status}`));
  expect(fonts).toEqual(['SpeedLink Inter: loaded']);
});

async function hrefs(page: Page, name: string): Promise<(string | null)[]> {
  const links = await page.getByRole('link', { name, exact: true }).all();
  expect(links.length, `a link named "${name}"`).toBeGreaterThan(0);
  return Promise.all(links.map((link) => link.getAttribute('href')));
}

/** The copies in `site/<folder>/` of files in the folder they come from. */
const copies = (folder: string, from: string) =>
  readdirSync(join(SITE, folder))
    .filter((name) => existsSync(join(ROOT, from, name)))
    .map((name) => ({ copy: `${folder}/${name}`, original: `${from}/${name}` }));

// Inter and the favicon.
for (const { copy, original } of [...copies('fonts', 'public/fonts'), ...copies('icon', 'public/icon')]) {
  test(`site/${copy} is the same file as ${original}`, () => {
    expect(readFileSync(join(SITE, copy)).equals(readFileSync(join(ROOT, original)))).toBe(true);
  });
}

test('shares the social card at its absolute Pages URL', async ({ page }) => {
  await visit(page);
  for (const meta of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    await expect(page.locator(meta)).toHaveAttribute('content', `${PAGES}media/social-card.png`);
  }
});

// Google Search Console verifies the URL-prefix property through this tag; the Store's Official URL depends on it.
test('carries the Search Console verification tag', async ({ page }) => {
  await visit(page);
  await expect(page.locator('meta[name="google-site-verification"]')).toHaveAttribute(
    'content',
    'R6eKNY1HDABOkGQ3Bc_oYA5tNs8OpwPdh6SxCZbHFD0',
  );
});

test.describe('the try-it demo', () => {
  const demo = (page: Page) => page.getByRole('region', { name: 'Try it' });
  const tabs = (page: Page) => demo(page).getByRole('list', { name: 'Open tabs' }).getByRole('listitem');
  const activeTab = (page: Page) => demo(page).locator('[aria-current="page"]');
  const message = (page: Page) => demo(page).getByRole('status');
  const key = (page: Page, letter: string) =>
    demo(page).getByRole('button', { name: new RegExp(`^⌥ \\(Alt\\) ${letter}:`) });

  test('starts on the article with GitHub and Notion open', async ({ page }) => {
    await visit(page);
    await expect(tabs(page)).toHaveText(['Field Notes', 'GitHub', 'Notion']);
    await expect(activeTab(page)).toHaveText('Field Notes');
    await expect(key(page, 'G')).toHaveAccessibleName('⌥ (Alt) G: GitHub, open now');
    await expect(key(page, 'M')).toHaveAccessibleName('⌥ (Alt) M: Gmail');
  });

  test('a key whose site is open jumps to its tab and adds none', async ({ page }) => {
    await visit(page);
    await key(page, 'G').click();
    await expect(activeTab(page)).toHaveText('GitHub');
    await expect(tabs(page)).toHaveCount(3);
    await expect(message(page)).toContainText('already open');
  });

  test('a key whose site is not open opens it in a new tab', async ({ page }) => {
    await visit(page);
    await key(page, 'M').click();
    await expect(tabs(page)).toHaveText(['Field Notes', 'GitHub', 'Notion', 'Gmail']);
    await expect(activeTab(page)).toHaveText('Gmail');
    await expect(message(page)).toContainText('opened in a new tab');
    await expect(key(page, 'M')).toHaveAccessibleName('⌥ (Alt) M: Gmail, open now');
  });

  test('Reset restores the start', async ({ page }) => {
    await visit(page);
    const start = await message(page).textContent();
    await key(page, 'M').click();
    await key(page, 'C').click();
    await key(page, 'N').click();
    await demo(page).getByRole('button', { name: 'Reset' }).click();
    await expect(tabs(page)).toHaveText(['Field Notes', 'GitHub', 'Notion']);
    await expect(activeTab(page)).toHaveText('Field Notes');
    await expect(message(page)).toHaveText(start ?? '');
    await expect(key(page, 'M')).toHaveAccessibleName('⌥ (Alt) M: Gmail');
  });

  test('announces politely and works from the keyboard', async ({ page }) => {
    await visit(page);
    await expect(message(page)).toHaveAttribute('aria-live', 'polite');
    await key(page, 'C').focus();
    await page.keyboard.press('Enter');
    await expect(activeTab(page)).toHaveText('Calendar');
    await page.keyboard.press('Tab');
    await expect(demo(page).getByRole('button', { name: 'Reset' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(activeTab(page)).toHaveText('Field Notes');
  });

  test('a key on the tab you are on says so, so the press is announced', async ({ page }) => {
    await visit(page);
    await key(page, 'G').click();
    await key(page, 'G').click();
    await expect(activeTab(page)).toHaveText('GitHub');
    await expect(tabs(page)).toHaveCount(3);
    await expect(message(page)).toContainText('already on GitHub');
  });

  test('marks the keys whose sites are open', async ({ page }) => {
    await visit(page);
    const openDot = (letter: string) => key(page, letter).locator('.open');
    await expect(openDot('G')).toBeVisible();
    await expect(openDot('M')).toBeHidden();
    await key(page, 'M').click();
    await expect(openDot('M')).toBeVisible();
  });

  test('answers G, N, M and C pressed on the page, with or without ⌥ (Alt)', async ({ page }) => {
    await visit(page);
    await demo(page).scrollIntoViewIfNeeded();
    await page.keyboard.press('KeyM');
    await expect(activeTab(page)).toHaveText('Gmail');
    await expect(tabs(page)).toHaveCount(4);
    await page.keyboard.press('Alt+KeyG');
    await expect(activeTab(page)).toHaveText('GitHub');
    await expect(message(page)).toContainText('already open');
  });

  test('leaves a press SpeedLink already handled, and Ctrl or ⌘ combinations, to the browser', async ({ page }) => {
    // SpeedLink's content script takes an assigned key on window in the capture phase and stops it there.
    await page.addInitScript(() => {
      window.addEventListener(
        'keydown',
        (event) => {
          if (event.altKey && event.code === 'KeyM') {
            event.preventDefault();
            event.stopImmediatePropagation();
          }
        },
        true,
      );
    });
    await visit(page);
    await demo(page).scrollIntoViewIfNeeded();
    await page.keyboard.press('Alt+KeyM');
    await page.keyboard.press('Control+KeyC');
    await page.keyboard.press('Meta+KeyF');
    await expect(tabs(page)).toHaveCount(3);
    await expect(activeTab(page)).toHaveText('Field Notes');
  });

  test('none of its keys is one of Chrome’s own Alt shortcuts', async ({ page }) => {
    await visit(page);
    // On Windows, Alt+F and Alt+E open Chrome's menu and Alt+D focuses the address bar.
    for (const letter of ['F', 'E', 'D']) await expect(key(page, letter)).toHaveCount(0);
  });

  test.describe('the mini Peek', () => {
    const peek = (page: Page) => page.locator('#demo-peek');

    test('shows the four keys after ⌥ (Alt) is held, open sites marked, until it is released', async ({ page }) => {
      await visit(page);
      await demo(page).scrollIntoViewIfNeeded();
      await page.keyboard.down('Alt');
      await expect(peek(page)).toBeVisible();
      await expect(peek(page).locator('li')).toHaveText(['GGitHub', 'NNotion', 'MGmail', 'CCalendar']);
      await expect(peek(page).locator('li.open')).toHaveText(['GGitHub', 'NNotion']);
      await page.keyboard.up('Alt');
      await expect(peek(page)).toBeHidden();
    });

    test('a quick ⌥ (Alt) + key presses the key and never shows it', async ({ page }) => {
      await visit(page);
      await demo(page).scrollIntoViewIfNeeded();
      await page.keyboard.press('Alt+KeyM');
      await expect(activeTab(page)).toHaveText('Gmail');
      await page.waitForTimeout(500);
      await expect(peek(page)).toBeHidden();
    });

    test('a key pressed while it shows opens that site and closes it', async ({ page }) => {
      await visit(page);
      await demo(page).scrollIntoViewIfNeeded();
      await page.keyboard.down('Alt');
      await expect(peek(page)).toBeVisible();
      await page.keyboard.press('KeyC');
      await expect(activeTab(page)).toHaveText('Calendar');
      await expect(peek(page)).toBeHidden();
      await page.keyboard.up('Alt');
    });

    test('shows while the ⌥ (Alt) keycap is pressed and held', async ({ page }) => {
      await visit(page);
      await page.locator('#demo-alt').hover();
      await page.mouse.down();
      await expect(peek(page)).toBeVisible();
      await page.mouse.up();
      await expect(peek(page)).toBeHidden();
    });
  });

  test('ignores keys while the demo is scrolled away', async ({ page }) => {
    await visit(page);
    await page.locator('#faq').scrollIntoViewIfNeeded();
    await expect(demo(page)).not.toBeInViewport();
    await page.keyboard.press('KeyM');
    await demo(page).scrollIntoViewIfNeeded();
    await expect(tabs(page)).toHaveCount(3);
  });
});

test('answers the all-sites install warning next to the CTA', async ({ page }) => {
  await visit(page);
  await page.getByRole('link', { name: 'Here’s why, and what it never does' }).click();
  await expect(page.locator('#permissions')).toBeInViewport();
  await expect(page.locator('#permissions')).toContainText('All sites');
});

test.describe('Copy link for your computer', () => {
  const copyButtons = (page: Page) => page.getByRole('button', { name: 'Copy link for your computer' });

  test.describe('on a phone', () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test('leads the hero and the closing band, in place of Add to Chrome', async ({ page }) => {
      await visit(page);
      await expect(copyButtons(page)).toHaveCount(2);
      for (const button of await copyButtons(page).all()) await expect(button).toBeVisible();
      await expect(page.getByRole('link', { name: 'Add to Chrome' })).toHaveCount(0);
      for (const href of await hrefs(page, 'Chrome Web Store page')) expect(href).toBe(STORE_ITEM);
    });

    test('copies the Store item and says Copied', async ({ page, context }) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: PAGES });
      await visit(page);
      await copyButtons(page).first().click();
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(STORE_ITEM);
      await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();
    });

    test('keeps its width when it says Copied', async ({ page, context }) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: PAGES });
      await visit(page);
      const before = (await copyButtons(page).last().boundingBox())?.width;
      await copyButtons(page).last().click();
      const copied = page.getByRole('button', { name: 'Copied' });
      await expect(copied).toBeVisible();
      expect((await copied.boundingBox())?.width).toBe(before);
    });

    test('shows the link as text when the clipboard refuses', async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', { value: undefined });
      });
      await visit(page);
      await copyButtons(page).first().click();
      await expect(page.getByText(STORE_ITEM, { exact: true })).toBeVisible();
      await expect(copyButtons(page)).toHaveCount(1);
    });
  });

  test.describe('on a touch device with a share sheet', () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

    test('sends the Store item through the share sheet', async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'share', {
          value: async (data: ShareData) => {
            (window as unknown as { shared: ShareData }).shared = data;
          },
        });
      });
      await visit(page);
      const send = page.getByRole('button', { name: 'Send link to your computer' });
      await expect(send).toHaveCount(2);
      await send.first().click();
      expect(await page.evaluate(() => (window as unknown as { shared?: ShareData }).shared?.url)).toBe(STORE_ITEM);
    });
  });

  test('is hidden on a desktop', async ({ page }) => {
    await visit(page);
    await expect(copyButtons(page)).toHaveCount(0);
    await expect(page.getByText('On your phone?')).toBeHidden();
  });
});
