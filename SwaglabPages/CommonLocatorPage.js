import { expect } from "@playwright/test";
export class CommonLocatorclass{
constructor(page){
this.page=page;
this.shoppingcart=page.getByTestId("shopping-cart-link");
this.item=page.getByTestId('item-4-title-link');
}
async getCartlink(count){
await expect(this.shoppingcart).toHaveText(count);
}
}