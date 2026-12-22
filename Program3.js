
const {test, expect} = require('@playwright/test');

test('Search and filter products',async({page}) => {

    test.setTimeout(180000);

    await page.goto('https://www.automationexercise.com/',{
        waitUntil:'domcontentloaded',
        timeout: 60000
    });

    console.log('Step 1: Website is opened successfully');

    await page.waitForTimeout(4000);

    await page.locator('a[href="/products"]').click();

    await expect(page).toHaveURL(/\/products$/);

    console.log('Step 2: Products page is opened successfully');

    await page.waitForTimeout(4000);

    await page.locator('#search_product').fill('Blue Top');

    await page.waitForTimeout(3000);

    await page.locator('#submit_search').click();


    console.log('Step 3: Searching for Blue Top');

    await expect(page.getByText('Searched Products')).toBeVisible();

    const products = page.locator('.features_items .product-image-wrapper');

    await expect(products.first()).toBeVisible();

    const productNames = await products.locator('.productinfo p').allInnerTexts();

    console.log('Search Results:');

    for (const name of productNames) {
        console.log(name);
    }


    await page.waitForTimeout(4000);
    
    await page.locator('a[href="/brand_products/Polo"]').click();

    await expect(page).toHaveURL(/\/brand_products\/Polo$/);

    console.log('Step 4: Filtered products by brand Polo');

    await page.waitForTimeout(5000);

    await expect(page).toHaveTitle(/Polo Products/i);

    const brandProducts = page.locator('.productinfo');

    await expect(brandProducts.first()).toBeVisible();

    console.log('Step 5: Brand-filtered products are displayed successfully');

    await page.waitForTimeout(4000);

    const priceRange = {min: 0, max: 1000};

    const prices = await page.locator('.productinfo h2').allInnerTexts();

    console.log('Step 6: Checking product prices');

    let matchingProducts = 0;

    for (const priceText of prices) {
        const price = Number(priceText.replace(/[^\d.]/g, ''));
       
        if (price >= priceRange.min && price <= priceRange.max) {
            matchingProducts++;
            console.log('Matching price: '+ priceText);
        }
    }

    expect(matchingProducts).toBeGreaterThan(0);

    await page.waitForTimeout(4000);

    console.log('Step 7: Price range verification completed successfully');

    console.log('---------------------------------------------');
    console.log('Test completed successfully');
    console.log('---------------------------------------------');

});
