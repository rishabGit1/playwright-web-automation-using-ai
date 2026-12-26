const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

let login;


test.beforeEach('pre-conditon', async ({ page }) => {

    login = new LoginPage(page);
    await login.gotoLoginPage();
})


test('User Should able to Login Successfully @Smoke', async ({ page, context }) => {

    // await context.tracing.start(
    // {
    //   snapshots: true,
    //   screenshots: true,
    // });

    await login.login(process.env.EMAIL, process.env.PASSWORD);

    // Assertions: verify user successfully logged in and dashboard navigation is visible
    await expect(page.getByRole('link', { name: 'Settings' })).toBeVisible();
    await expect(page).toHaveURL(process.env.EXPECTED_URL);
    await expect(login.Loginbtn).not.toBeVisible();

    // await context.tracing.stop({path: 'test_trace.zip'});

});


test('Try to login with empty fields should show error message @NegativeTest', async ({ page }) => {

    await login.Loginbtn.click();
    await expect(page.getByText('Email is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
    console.log("Error Message is displayed");
})


test('User should able to forgot password @Sanity', async ({ page }) => {

    await login.ForgotPassword(process.env.EMAIL, process.env.NEWPASSWORD);
    await expect(page).toHaveURL(process.env.EXPECTED_URL_AfterForgotPassword)

})