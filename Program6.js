const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

test('Student Assignment Upload and Material Download', async ({ page }) => {

    //Step 1: Open assignment submission page
    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.waitForTimeout(3000);

    console.log('Student assignment portal opened');

    //Step 2: Create assignment file
    const filePath = path.join(__dirname, 'assignment.txt');

    fs.writeFileSync(filePath, 'My Web automation assignment');

    //Step 3: Select assignment files
    await page.locator('#file-upload').setInputFiles(filePath);

    await page.waitForTimeout(3000);


    console.log('Assignment selected');

    //Step 4: Submit Assignment
    await page.locator('file-submit').click();

    await page.waitForTimeout(3000);

    //Step 5: Verify assignment submission
    await expect(page.locator('h3')).toHaveText('File Uploaded!');

    await expect(page.locator('#uploaded-files')).toHaveText('Assignment.pdf');


    console.log('Assignment submitted successfully');

    await page.waitForTimeout(3000);

    //Step 6: Open study material download page
    await page.goto('https://the-internet.herokuapp.com/download');

    await page.waitForTimeout(3000);

    console.log('Study material page opened');
