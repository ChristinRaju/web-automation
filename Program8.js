const { test, expect } = require('@playwright/test');

test('Login with Mathematical CAPTCHA', async ({ page }) => {


    await page.goto('http://127.0.0.1:5500/login.html');
    console.log('Login page opened');


    await page.locator('#username').fill('student123');
    await page.locator('#password').fill('password123');
    console.log('Username and password entered');


    const captchaQuestion = await page.locator('#captcha-question').textContent();
    console.log('CAPTCHA Question:', captchaQuestion);

    const match = captchaQuestion?.match(/(\d+)\s*\+\s*(\d+)/);
    if (!match) {
        throw new Error('Invalid CAPTCHA question');
    }
    const num1 = Number(match[1]);
    const num2 = Number(match[2]);
    const answer = num1 + num2;
    console.log('CAPTCHA Answer:', answer);


    await page.locator('#captcha-answer').fill(String(answer));

    await page.locator('#login-button').click();
    console.log('Login form submitted');


    await expect(page.locator('#welcome-message')).toBeVisible();
    console.log('Login successful');

});
