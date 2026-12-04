import {test as base} from "@playwright/test"
import { LoginPageClass } from "../SwaglabPages/LoginPage"
import { HomePageClass } from "../SwaglabPages/HomePage"
import { CartPageClass } from "../SwaglabPages/CartPage"
import { CommonLocatorclass } from "../SwaglabPages/CommonLocatorPage"
export const test=base.extend({
    loginobject:async({page},use)=>{
        const loginobject= new LoginPageClass(page);
        await use(loginobject)

    },
    homeobject:async({page},use)=>{
const homeobject= new HomePageClass(page);
        await use(homeobject)
    },
    cartobject:async({page},use)=>{
        const cartobject= new CartPageClass(page);
        await use(cartobject)
    },
    commonpageobject:async({page},use)=>{
        const commonpageobject= new CommonLocatorclass(page);
        await use(commonpageobject)
    }

})