import {test as base} from "@playwright/test"
export const test= base.extend({
    fixture1:async({},use)=>{
        const fixt="hello"
        console.log("before")
        await use(fixt)
        console.log("after")
    }
})