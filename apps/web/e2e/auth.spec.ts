import { test, expect } from '@playwright/test';

test.describe('Authentication & Dashboard Journey', () => {
  test('unauthenticated visit to /dashboard redirects away from /dashboard', async ({
    page,
  }) => {
    await page.goto('/dashboard');
    await expect(page).not.toHaveURL(/\/dashboard$/);
  });

  test('/login page renders form and official StackPlus brand logo', async ({
    page,
  }) => {
    await page.goto('/login');
    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Masuk' })).toBeVisible();

    const logo = page.locator('img[alt="StackPlus Studio"]').first();
    await expect(logo).toBeVisible();
    const naturalWidth = await logo.evaluate(
      (img: HTMLImageElement) => img.naturalWidth,
    );
    expect(naturalWidth).toBeGreaterThan(0);
  });
});
