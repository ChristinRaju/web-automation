const { test, expect } = require('@playwright/test');

test('Dynamic Dropdown Automation', async ({ page }) => {

    // Step 1: Open dropdown webpage
    await page.goto('https://demoqa.com/select-menu');

    console.log('Dropdown webpage opened');

    //Step 2: Locate dropdown
    const dropdown = page.locator('#oldSelectMenu');

    //Step 3: Select Green
    await dropdown.selectOption({label: 'Green'});

    console.log('Green option selected');

    //Step 4: Verify selected option
    await expect(dropdown).toHaveValue('2');

    console.log('Green option verified successfully');

    await page.waitForTimeout(5000);

});

