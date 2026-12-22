const { test, expect } = require('@playwright/test');

test('Add product to cart and proceed to checkout', async ({ page }) => {

  // Increase test timeout to 120 seconds
  test.setTimeout(120000);

  // Step 1: Open SauceDemo website
  await page.goto('https://www.saucedemo.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  console.log('Step 1: Website opened successfully');
  await page.waitForTimeout(2000);

  // Step 2: Enter login credentials
  await page.locator('#user-name').fill('standard_user');
  console.log('Step 2: Username entered');
  await page.waitForTimeout(1000);

  await page.locator('#password').fill('secret_sauce');
  console.log('Step 3: Password entered');
  await page.waitForTimeout(1000);

  // Step 3: Click login
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory.html/);
  console.log('Step 4: Login successful');
  await page.waitForTimeout(2000);

  // Step 4: Open Sauce Labs Backpack product
  await page.locator('#item_4_title_link').click();

  await expect(page).toHaveURL(/inventory-item.html/);
  console.log('Step 5: Product page opened successfully');
  await page.waitForTimeout(2000);

  // Step 5: Verify product name and price
  const productName = await page.locator('.inventory_details_name').innerText();
  const productPrice = await page.locator('.inventory_details_price').innerText();

  console.log('Product Name: ' + productName);
  console.log('Product Price: ' + productPrice);

  await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');

  await page.waitForTimeout(2000);

  // Step 6: Add product to cart
  await page.locator('#add-to-cart').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  console.log('Step 6: Product added to cart successfully');
  await page.waitForTimeout(2000);

  // Step 7: Open shopping cart
  await page.locator('.shopping_cart_link').click();

  await expect(page).toHaveURL(/cart.html/);

  console.log('Step 7: Shopping cart opened successfully');
  await page.waitForTimeout(2000);

  // Step 8: Verify product details in cart
  await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.cart_item .inventory_item_price')).toHaveText('$29.99');

  console.log('Step 8: Product name and price verified in cart');
  await page.waitForTimeout(2000);

  // Step 9: Proceed to checkout
  await page.locator('#checkout').click();

  await expect(page).toHaveURL(/checkout-step-one.html/);

  console.log('Step 9: Checkout page opened successfully');
  await page.waitForTimeout(2000);

  // Step 10: Verify checkout page
  await expect(page.locator('.title')).toHaveText('Checkout: Your Information');

  await expect(page.locator('#first-name')).toBeVisible();
  await expect(page.locator('#last-name')).toBeVisible();
  await expect(page.locator('#postal-code')).toBeVisible();

  console.log('Step 10: Checkout page verified successfully');

  console.log('----------------------------------');
  console.log('TEST COMPLETED SUCCESSFULLY');
  console.log('----------------------------------');

});

