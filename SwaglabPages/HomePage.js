export class HomePageClass{
    constructor(page)
    {
        this.page=page;
        //this.item=page.getByTestId('item-4-title-link');
        //same common pe daaldia hai
        this.AddtoCart=page.getByTestId("add-to-cart-sauce-labs-backpack");
        this.removeButton=page.getByTestId("remove-sauce-labs-backpack");
        //this.shoppingCart=page.getByTestId("shopping-cart-link");
        //upar wale ko common page pe daal dia hai
    }
    async clicktheitem()
    {
        await this.AddtoCart.click();
    }
}