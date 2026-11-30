import{expect} from "@playwright/test"
import{test} from "../fixtures/Pomwithfixtures"
test("Login",async({page,homeobject,cartobject,loginobject,commonpageobject})=>{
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