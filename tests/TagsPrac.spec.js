import{test} from "@playwright/test"
test.describe("group of test",()=>{
//way 1 "title @tagname"
    test("test 1 @smoke @sanity",async({page})=>{
        
    })
    //way2 test("title",{tag:"@tagnane"})
    test("test 2",{tag:["@sanity","@regression"]},async({page})=>{
        
    })
    test("test 3",{
        annotation:{
            type:"test",
            description:"yeh bhi ek annotation hai jo sirf reports pe dikhegi"
        }
    },async({page})=>{
        
    })
})
test("test 4 @smoke",async({page})=>{
    
})
test("test 5",async({page})=>{
    
})
test("test 6",async({page})=>{
    
})