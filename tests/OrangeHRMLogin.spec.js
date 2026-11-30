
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
await page.getByRole('heading', { name: 'Candidates' }).isVisible()
await page.getByRole('button', { name: ' Add' }).click()
await page.getByRole('textbox', { name: 'First Name' }).fill(datafixture.first)
await page.getByRole('textbox', { name: 'Last Name' }).fill(datafixture.last)
await page.getByRole('option', { name: 'Senior QA Lead' })
await page.getByRole('textbox', { name: 'Type here' }).first().fill(datafixture.email)
await page.locator('.oxd-icon.bi-calendar').click()
await page.getByText('10').click()
await page.getByRole('button', { name: 'Save' }).click()
await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible()

})
