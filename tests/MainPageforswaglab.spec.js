import{expect,test} from "@playwright/test"
import { LoginPageClass } from "../SwaglabPages/LoginPage"
import { HomePageClass } from "../SwaglabPages/HomePage";
import { CartPageClass } from "../SwaglabPages/CartPage";
import { CommonLocatorclass } from "../SwaglabPages/CommonLocatorPage";
test("Login",async({page})=>{
const loginobject= new LoginPageClass(page);
const homeobject=new HomePageClass(page);
const cartobject= new CartPageClass(page);
const commonpageobject= new CommonLocatorclass(page);
await loginobject.loadingLoginPage();
await  loginobject.LoginFunction("standard_user","secret_sauce")
await expect(commonpageobject.item).toHaveText("Sauce Labs Backpack");
await homeobject.clicktheitem();
await expect(homeobject.removeButton).toBeVisible();
await expect(commonpageobject.shoppingcart).toHaveText("1")
await commonpageobject.shoppingcart.click()
await expect(cartobject.removebutton).toBeVisible();
await expect(cartobject.checkoutbutton).toBeVisible();
await expect(cartobject.continuebutotn).toBeVisible();
await cartobject.removebutton.click();
await expect(commonpageobject.item).not.toBeVisible();
await expect(cartobject.removebutton).not.toBeVisible()
await expect(commonpageobject.shoppingcart).not.toHaveText("1");
})