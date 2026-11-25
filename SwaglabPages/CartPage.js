export class CartPageClass{
constructor(page)
{
this.page=page;
this.checkoutbutton=page.getByTestId('checkout');
this.removebutton=page.getByTestId('remove-sauce-labs-backpack');
this.continuebutotn=page.getByTestId('continue-shopping');

}
async removebuttonclick()
{
    await this.removebutton.click()
}   
}
