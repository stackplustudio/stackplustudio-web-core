import { test, expect } from '@playwright/test';

test('landing page renders with official StackPlus header and footer logos', async ({
  page,
}) => {
  const response = await page.goto('/');
  expect(response?.status()).toBeLessThan(400);

  await expect(page.locator('header')).toBeVisible();
  await expect(page.locator('footer')).toBeVisible();

  const headerLogo = page.locator('header img[alt="StackPlus Studio"]');
  const footerLogo = page.locator('footer img[alt="StackPlus Studio"]');

  await expect(headerLogo).toBeVisible();
  await expect(footerLogo).toBeVisible();

  const headerLoaded = await headerLogo.evaluate(
    (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
  );
  const footerLoaded = await footerLogo.evaluate(
    (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
  );

  expect(headerLoaded).toBe(true);
  expect(footerLoaded).toBe(true);
});
