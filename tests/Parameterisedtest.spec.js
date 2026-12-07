import{test,expect} from "@playwright/test"
import testdata from "../test-data/login.json"
//import formdatas from "../test-data/data.json"
import fs from "fs"
import {parse} from "csv-parse/sync"
const arrayofobjects=parse(fs.readFileSync("test-data/testdata.csv"),{
    columns:true,
    skip_empty_lines:true
})
test.beforeEach("login",async({page})=>{
   // const context= await browser.newContext()
    //const page= await context.newPage()
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.getByRole('textbox', { name: 'Username' }).fill(testdata.username)
await page.getByRole('textbox', { name: 'Password' }).fill(testdata.password)
await page.getByRole('button', { name: 'Login' }).click()
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
})
test("test1",async({page})=>{
await expect(page.getByText('Quick Launch')).toBeVisible();
await page.getByRole('button', { name: 'Timesheets' }).click()
await expect(page.getByText('(3) Records Found')).toHaveText("(3) Records Found")
await expect(page.locator('form').getByRole('button', { name: 'View' })).toBeVisible()
})
arrayofobjects.forEach((formdata)=>
{
test(`test2 for user ${formdata.first}`,async({page})=>{
await page.getByRole('link', { name: 'Recruitment' }).click()
await page.getByRole('heading', { name: 'Candidates' }).isVisible()
await page.getByRole('button', { name: ' Add' }).click()
await page.getByRole('textbox', { name: 'First Name' }).fill(formdata.first)
await page.getByRole('textbox', { name: 'Last Name' }).fill(formdata.last)
await page.getByRole('option', { name: 'Senior QA Lead' })
await page.getByRole('textbox', { name: 'Type here' }).first().fill(formdata.email)
// const applicationDate = new Date()
// applicationDate.setDate(applicationDate.getDate() - 1)
// const formattedApplicationDate = `${applicationDate.getFullYear()}-${String(applicationDate.getDate()).padStart(2, '0')}-${String(applicationDate.getMonth() + 1).padStart(2, '0')}`
// await page.getByPlaceholder('yyyy-dd-mm').fill(formattedApplicationDate)
await page.getByRole('button', { name: 'Save' }).click()
await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible()

})
})