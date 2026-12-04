import{test,expect} from "@playwright/test"
test("mousehover",async({page})=>{
await page.goto("https://practice.expandtesting.com/hovers#google_vignette")
await expect(page.getByRole('heading', { name: 'name: user1' })).not.toBeVisible()
await page.locator('[data-testid="img-user-1"]').hover();
await expect(page.getByRole('heading', { name: 'name: user1' })).toBeVisible()

})
test("testing draag and drop",async({context})=>{
const page= await context.newPage();
await page.goto("https://demo.automationtesting.in/Static.html")
//there are 2 ways to drag and drop
//1) manually using mouse.up() and mouse.down();
// const dragme= page.locator('#node');
// const dropto= page.locator('#droparea');
// await dragme.hover();
// await page.mouse.down();
// await dropto.hover();
// await page.mouse.up();
//2 direct using dragTO()
// const dragme= page.locator('#node');
// const dropto= page.locator('#droparea');
// await dragme.dragTo(dropto)
//3 dragging to a specific position
const dragme= page.locator('#node');
const dropto= page.locator('#droparea');
await dragme.dragTo(dropto,{
    sourcePosition:{x:0,y:0},
    targetPosition:{x:20,y:20}
})
})
test("keyboard actions",async({page})=>{
    //await page.keyboard.press()
    //await page.locator.press()
    await page.goto("https://testpages.eviltester.com/pages/forms/html-form/")
    const textarea=page.getByText('Comments...');
    await textarea.press("ControlOrMeta+a+c")
    await textarea.fill("Himanshu")
    await textarea.press("ControlOrMeta+a+x")
    await expect(textarea).toBeEmpty()
    const username=page.locator('input[name="username"]')
    await username.press("ControlOrMeta+v")
    await page.keyboard.press("Tab")
    //await page.keyboard.press("PageUp")

})
