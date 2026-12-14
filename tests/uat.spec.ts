import { test, expect, type Page } from '@playwright/test';

const BP = process.env.BASE_PATH || '';
const isMobile = (p: Page) => (p.viewportSize()?.width ?? 1440) < 961;

// The PIN-code service is outside our control; answer it the same way it does for 560034.
test.beforeEach(async ({ page }) => {
  await page.route('https://api.postalpincode.in/**', (r) => r.fulfill({ json: [{ Status: 'Success', PostOffice: [{ District: 'Bengaluru', State: 'Karnataka' }] }] }));
});

test.describe('UAT-01 Home', () => {
  test('hero, trust strip, 15 brand logos and featured products', async ({ page }) => {
    await page.goto(BP + '/');
    await expect(page).toHaveTitle(/AudioX by MotoStudio/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hear what your car has been missing.');
    await expect(page.locator('.aph-brandwall li')).toHaveCount(15);
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(4);
    await expect(page.getByRole('link', { name: 'Find speakers for my car' })).toHaveAttribute('href', /fit-finder\/?$/);
  });
  test('every image has an alt attribute and the page has one h1', async ({ page }) => {
    await page.goto(BP + '/');
    expect(await page.locator('img:not([alt])').count()).toBe(0);
    await expect(page.locator('h1')).toHaveCount(1);
  });
});

test.describe('UAT-02 Browse and filter', () => {
  test('category page lists all speakers and filters by brand, size and impedance', async ({ page }) => {
    await page.goto(BP + '/shop/speakers');
    const cards = page.locator('[data-testid="product-card"]');
    await expect(cards).toHaveCount(6);
    if (isMobile(page)) await page.getByRole('button', { name: 'Filters', exact: true }).click();
    await page.getByLabel('Focal').check();
    await expect(cards).toHaveCount(2);
    await page.getByLabel('2 Ω').check();
    await expect(cards).toHaveCount(1);
    await page.getByRole('button', { name: 'Clear all' }).click();
    await expect(cards).toHaveCount(6);
    await page.getByRole('button', { name: 'Tweeters' }).click();
    await expect(cards).toHaveCount(1);
  });
  test('header search finds products by brand', async ({ page }) => {
    await page.goto(BP + '/');
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByRole('searchbox', { name: 'Search for' }).fill('Hertz');
    await page.getByRole('button', { name: 'Search', exact: true }).last().click();
    await expect(page).toHaveURL(/\/shop\/speakers\/?\?q=Hertz/);
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(2);
    await expect(page.getByTestId('result-count')).toContainText('Hertz');
  });
  test('brand logo opens the listing filtered to that brand', async ({ page }) => {
    await page.goto(BP + '/');
    await page.locator('.aph-brandwall a[href*="brand=blam"]').click();
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(2);
  });
  test('empty category explains what to do', async ({ page }) => {
    await page.goto(BP + '/shop/amplifiers');
    await expect(page.getByText('Products in this category are on their way')).toBeVisible();
  });
});

test.describe('UAT-03 Fit finder', () => {
  test('choosing a car saves it and shows only parts that fit', async ({ page }) => {
    await page.goto(BP + '/fit-finder');
    await page.locator('#ff-make').selectOption('Hyundai');
    await page.locator('#ff-model').selectOption('Creta');
    await page.locator('#ff-year').selectOption('2024');
    await page.getByRole('button', { name: 'Check fit' }).click();
    await expect(page).toHaveURL(/\/shop\/speakers\/?\?fit=1/);
    if (isMobile(page)) await page.getByRole('button', { name: 'Filters', exact: true }).click();
    await expect(page.getByRole('button', { name: /Fits my Hyundai Creta 2024/ })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-testid="product-card"]')).toHaveCount(5);
    await expect(page.locator('[data-fit]').first()).toBeVisible();
  });
  test('model and year stay disabled until the step before is chosen', async ({ page }) => {
    await page.goto(BP + '/fit-finder');
    await expect(page.locator('#ff-model')).toBeDisabled();
    await expect(page.locator('#ff-year')).toBeDisabled();
  });
});

test.describe('UAT-04 Product page', () => {
  test('impedance and RMS choices: unavailable combination, validation, add to cart', async ({ page }) => {
    await page.goto(BP + '/product/focal-pc-165-fe');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('PC 165 FE 6.5" coaxial kit');
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.locator('.aph-notice')).toContainText('Choose impedance and RMS power');
    await page.getByRole('radio', { name: '2 Ω' }).click();
    await expect(page.getByRole('radio', { name: '100 W' })).toHaveAttribute('aria-disabled', 'true');
    await expect(page.locator('[data-spec="impedance"]')).toHaveText('2 Ω');
    await page.getByRole('radio', { name: '4 Ω' }).click();
    await page.getByRole('radio', { name: '100 W' }).click();
    await expect(page.getByTestId('variant-price')).toBeVisible();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.locator('.aph-notice')).toContainText('Added Focal PC 165 FE 6.5" coaxial kit (4 Ω, 100 W)');
    await expect(page.getByTestId('cart-count')).toHaveText('1');
  });
  test('gallery thumbnails switch the main photo and tabs switch content', async ({ page }) => {
    await page.goto(BP + '/product/focal-pc-165-fe');
    await page.getByRole('button', { name: 'Show photo 2' }).click();
    await expect(page.getByRole('button', { name: 'Show photo 2' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('tab', { name: 'Description' }).click();
    await expect(page.locator('#tab-description')).toBeVisible();
  });
  test('product has structured data for search engines', async ({ page }) => {
    await page.goto(BP + '/product/focal-pc-165-fe');
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(ld['@type']).toBe('Product');
    expect(ld.brand.name).toBe('Focal');
  });
});

test.describe('UAT-05 Cart and checkout', () => {
  test('empty cart offers a way back to the shop', async ({ page }) => {
    await page.goto(BP + '/checkout');
    await expect(page.getByText('Your cart is empty.')).toBeVisible();
  });
  test('validation, PIN autofill, quantity and order placement', async ({ page }) => {
    await page.goto(BP + '/product/blam-1-tweeter-pair');
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.goto(BP + '/checkout');
    await expect(page.getByTestId('cart-line')).toHaveCount(1);
    await page.getByRole('button', { name: /One more/ }).click();
    await expect(page.getByTestId('cart-count')).toHaveText('2');
    await page.getByRole('button', { name: 'Place order' }).click();
    await expect(page.getByText('Enter your full name.')).toBeVisible();
    await expect(page.locator('#co-name')).toBeFocused();
    await page.locator('#co-name').fill('Rohan Mehta');
    await page.locator('#co-phone').fill('98765 43210');
    await page.locator('#co-pin').fill('560034');
    await expect(page.getByText('Delivering to Bengaluru, Karnataka.')).toBeVisible();
    await expect(page.locator('#co-city')).toHaveValue('Bengaluru');
    await expect(page.locator('#co-state')).toHaveValue('Karnataka');
    await page.locator('#co-addr').fill('42, 5th Cross, Koramangala');
    await page.getByRole('button', { name: 'Place order' }).click();
    await expect(page.getByTestId('order-done')).toContainText('received');
    await expect(page.getByTestId('cart-count')).toHaveCount(0);
  });
  test('invalid GSTIN is caught', async ({ page }) => {
    await page.goto(BP + '/product/blam-1-tweeter-pair');
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.goto(BP + '/checkout');
    await page.getByText('Add email or GST details').click();
    await page.locator('#co-gstin').fill('ABC123');
    await page.getByRole('button', { name: 'Place order' }).click();
    await expect(page.getByText('Enter a valid 15-character GSTIN.')).toBeVisible();
  });
  test('cart survives a page reload', async ({ page }) => {
    await page.goto(BP + '/product/blam-1-tweeter-pair');
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.reload();
    await expect(page.getByTestId('cart-count')).toHaveText('1');
  });
});

test.describe('UAT-06 Account, tracking, stage', () => {
  test('sign-in and create-account tabs switch', async ({ page }) => {
    await page.goto(BP + '/account');
    await page.getByRole('tab', { name: 'Create account' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Create your account');
    await expect(page.getByLabel('Mobile number')).toBeVisible();
  });
  test('track order asks for both fields', async ({ page }) => {
    await page.goto(BP + '/track-order');
    await page.getByRole('button', { name: 'Track order' }).click();
    await expect(page.getByRole('status')).toContainText('Enter your order number');
  });
  test('stage moves to the next product', async ({ page }) => {
    await page.goto(BP + '/stage');
    await page.getByRole('button', { name: 'Next product' }).click();
    await expect(page.getByText('2 / 6')).toBeVisible();
  });
});

test.describe('UAT-07 Navigation, SEO and errors', () => {
  test('mobile tab bar or desktop menu reaches the shop', async ({ page }) => {
    await page.goto(BP + '/');
    if (isMobile(page)) await page.locator('.aph-tabbar').getByRole('link', { name: 'Shop' }).click();
    else await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Shop all' }).click();
    await expect(page).toHaveURL(/\/shop\/?$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Shop car audio');
  });
  test('unknown page returns 404 with a way back', async ({ page }) => {
    const r = await page.goto(BP + '/no-such-page');
    expect(r?.status()).toBe(404);
    await expect(page.getByRole('link', { name: 'Browse the shop' })).toBeVisible();
  });
  test('sitemap and robots are served', async ({ request }) => {
    expect((await request.get(BP + '/sitemap.xml')).status()).toBe(200);
    expect(await (await request.get(BP + '/robots.txt')).text()).toContain('Sitemap');
  });
  test('no console errors on key pages', async ({ page }) => {
    const errs: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', (e) => errs.push(e.message));
    for (const u of ['/', '/shop', '/shop/speakers', '/product/focal-pc-165-fe', '/fit-finder', '/checkout', '/account', '/stage']) await page.goto(BP + u);
    expect(errs).toEqual([]);
  });
});
