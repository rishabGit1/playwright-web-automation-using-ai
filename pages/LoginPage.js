export class LoginPage {


    constructor(page) {



        //Login Page Locators
        this.page = page;
        this.EmailtxtBox = page.getByRole('textbox', { name: 'Enter your email' });
        this.PasstxtBox = page.getByRole('textbox', { name: 'Enter your password' });
        this.Loginbtn = page.getByRole('button', { name: 'Login' });
        this.otp1 = page.locator('#otp-0');
        this.otp2 = page.locator('#otp-1');
        this.otp3 = page.locator('#otp-2');
        this.otp4 = page.locator('#otp-3');
        this.otp5 = page.locator('#otp-4');
        this.otp6 = page.locator('#otp-5');
        this.verifyotpbtn = page.getByRole('button', { name: 'Verify OTP' });
        this.createbtntwo = page.getByRole('button', { name: 'Continue' });


        // Forgot Password Page Locators
        this.ForgotPasswordLink = page.getByText('Forgot Password?');
        this.ForgotPassLink = page.getByText('Forgot Password?');
        this.ForgotEmailTxtBox = page.getByRole('textbox', { name: 'Enter your registered email' });
        this.EntYourRegisteredEmailTxtBox = page.getByRole('textbox', { name: 'Enter your registered email' });
        this.SubmitBtn = page.getByRole('button', { name: 'Submit' });
        this.Otp1txtBox = page.getByRole('textbox', { name: '-' }).first();
        this.Otp2txtBox = page.getByRole('textbox', { name: '-' }).nth(1);
        this.Otp3txtBox = page.getByRole('textbox', { name: '-' }).nth(2);
        this.Otp4txtBox = page.getByRole('textbox', { name: '-' }).nth(3);
        this.Otp5txtBox = page.getByRole('textbox', { name: '-' }).nth(4);
        this.Otp6txtBox = page.getByRole('textbox', { name: '-' }).nth(5);
        this.VerifyOtpBtn = page.getByRole('button', { name: 'Verify OTP' });
        this.NewPassTxtBox = page.getByRole('textbox', { name: 'Enter new password' });
        this.ConformPassTxtBox = page.getByRole('textbox', { name: 'Re-enter password' });
        this.ResetBnt = page.getByRole('button', { name: 'Reset' });
        this.PasswordResetSuccessMessage = page.getByText('Your password has been reset successfully.');
        this.BackToLoginBtn = page.getByRole('button', { name: 'Log in' });
        this.BannerImage = page.getByRole('img', { name: 'banner' });
        


    }

    async gotoLoginPage() {
        await this.page.goto(process.env.BASE_URL);
    }


    async login(email, password) {

        await this.EmailtxtBox.click();
        await this.EmailtxtBox.fill(email);
        await this.PasstxtBox.click();
        await this.PasstxtBox.fill(password);
        await this.Loginbtn.click();
        await this.otp1.click();
        await this.otp1.fill("1");
        await this.otp2.click();
        await this.otp2.fill("2");
        await this.otp3.click();
        await this.otp3.fill("3");
        await this.otp4.click();
        await this.otp4.fill("4");
        await this.otp5.click();
        await this.otp5.fill("5");
        await this.otp6.click();
        await this.otp6.fill("6");
        await this.verifyotpbtn.click();
        //await this.hidepopup.click();
        await this.createbtntwo.click();


    }



    async ForgotPassword(email, newPassword) {

        await this.ForgotPassLink.click();
        await this.ForgotEmailTxtBox.click();
        await this.ForgotEmailTxtBox.fill(email);
        await this.SubmitBtn.click();
        await this.Otp1txtBox.fill('1');
        await this.Otp2txtBox.fill('2');
        await this.Otp3txtBox.fill('3');
        await this.Otp4txtBox.fill('4');
        await this.Otp5txtBox.fill('5');
        await this.Otp6txtBox.fill('6');
        await this.VerifyOtpBtn.click();
        await this.NewPassTxtBox.click();
        await this.NewPassTxtBox.fill(newPassword);
        await this.ConformPassTxtBox.fill(newPassword);
        await this.ResetBnt.click();
        await this.BackToLoginBtn.click();

    }
}