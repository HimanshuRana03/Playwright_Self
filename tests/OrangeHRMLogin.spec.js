
import{test,expect} from "..//fixtures/testdatafixture"
test.beforeEach("Admin can log in and see the dashboard", async ({ page,loginfixture,datafixture }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  await page.getByPlaceholder("Username").fill(loginfixture.username);
  await page.getByPlaceholder("Password").fill(loginfixture.password);
  await page.getByRole("button", { name: "Login" }).click();

  
});
test("test1",async({page,loginfixture,datafixture})=>{
  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard/);
  await expect(
    page.getByRole("heading", { name: "Dashboard", exact: true }),
  ).toBeVisible();
})
test("test2",async({page,loginfixture,datafixture})=>{

await page.getByRole('link', { name: 'Recruitment' }).click()
await expect(page.getByRole('heading', { name: 'Candidates' })).toBeVisible()
await page.getByRole('button', { name: ' Add' }).click()
await page.getByRole('textbox', { name: 'First Name' }).fill(datafixture.first)
await page.getByRole('textbox', { name: 'Last Name' }).fill(datafixture.last)
await page.getByRole('option', { name: 'Senior QA Lead' })
await page.getByRole('textbox', { name: 'Type here' }).first().fill(datafixture.email)
// const applicationDate = new Date()
// applicationDate.setDate(applicationDate.getDate() - 1)
// const formattedApplicationDate = `${applicationDate.getFullYear()}-${String(applicationDate.getDate()).padStart(2, '0')}-${String(applicationDate.getMonth() + 1).padStart(2, '0')}`
// await page.getByPlaceholder('yyyy-dd-mm').fill(formattedApplicationDate)
await page.getByRole('button', { name: 'Save' }).click()
await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible()

})
