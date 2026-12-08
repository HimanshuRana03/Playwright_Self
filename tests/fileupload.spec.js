import{expect, test} from "@playwright/test"
test("check1 with set input files dom pe input type hoga",async({page})=>{
await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")
//await page.getByRole('button', { name: 'Choose File' }).setInputFiles("test-results/Parameterisedtest-test2-for-user-Hacker1-Google-Chrome/test-failed-1.png")
//await expect(page.getByText('test-failed-1.png')).toHaveText("test-failed-1.png")
await page.getByRole('button', { name: 'Choose File' }).setInputFiles(["test-data/test-failed-1.png","test-data/test-failed-1 copy.png"])
await page.getByRole('button', { name: 'Choose File' }).setInputFiles([])
await expect(page.getByText('No Files Selected')).toHaveText("No Files Selected")
})
test("check with set input files dom pe input type hoga nahi toh kaise karenge",async({page})=>{
await page.goto("https://the-internet.herokuapp.com/upload")
//event ka use karenge
const waitpromise= page.waitForEvent("filechooser");
await page.locator('#drag-drop-upload').click();
//click karte hi event trigger hoga
const file=await waitpromise;
await file.setFiles("test-data/test-failed-1 copy.png")
})