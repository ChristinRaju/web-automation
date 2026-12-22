const { test, expect } = require('@playwright/test');

test('Test website responsiveness on different devices', async ({ page }) => {
  test.setTimeout(180000);

  // Step 1: Open website
  await page.goto('https://www.automationexercise.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  console.log('Website opened successfully');

  await page.waitForTimeout(4000);

  // --------------------------------
  // Step 2: Mobile Viewport
  // --------------------------------
  console.log('Testing Mobile Viewport');

  await page.setViewportSize({
    width: 375,
    height: 667
  });

  await page.waitForTimeout(4000);

  // Verify logo is visible
  await expect(page.locator('.logo img')).toBeVisible();

  // Verify navigation menu is visible
  await expect(page.locator('.navbar-nav')).toBeVisible();

  console.log('Mobile Viewport: 375 x 667');
  console.log('Mobile navigation verified successfully');

  await page.waitForTimeout(4000);

  // --------------------------------
  // Step 3: Tablet Viewport
  // --------------------------------
  console.log('Testing Tablet Viewport');

  await page.setViewportSize({
    width: 768,
    height: 1024
  });

  await page.waitForTimeout(4000);

  // Verify logo and navigation
  await expect(page.locator('.logo img')).toBeVisible();
  await expect(page.locator('.navbar-nav')).toBeVisible();

  console.log('Tablet Viewport: 768 x 1024');
  console.log('Tablet navigation verified successfully');

  await page.waitForTimeout(4000);

  // --------------------------------
  // Step 4: Desktop Viewport
  // --------------------------------
  console.log('Testing Desktop Viewport');

  await page.setViewportSize({
    width: 1366,
    height: 768
  });

  await page.waitForTimeout(4000);

  // Verify logo and navigation
  await expect(page.locator('.logo img')).toBeVisible();
  await expect(page.locator('.navbar-nav')).toBeVisible();

  console.log('Desktop Viewport: 1366 x 768');
  console.log('Desktop navigation verified successfully');

  await page.waitForTimeout(4000);

  // --------------------------------
  // Step 5: Test completed
  // --------------------------------
  console.log('--------------------------------');
  console.log('RESPONSIVENESS TEST COMPLETED');
  console.log('--------------------------------');
});

