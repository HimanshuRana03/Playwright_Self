
export class LoginPageClass{
constructor(page)
{
    this.page=page;
    this.username=page.getByTestId('username');
    this.password=page.getByTestId('password');
    this.loginbutton=page.getByTestId('login-button');

}
async loadingLoginPage()
{
    await this.page.goto("https://www.saucedemo.com")
}
async LoginFunction(username,password)
{
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginbutton.click()
}

}