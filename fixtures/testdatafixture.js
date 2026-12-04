import {test as base} from "@playwright/test"
export const test = base.extend({
    loginfixture:{
        username:"Admin",
        password:"admin123"
    },
    datafixture:{
        first:"hello",
        last:"new",
        email:"hello@gmail.com"
    }
})
export { expect} from "@playwright/test";