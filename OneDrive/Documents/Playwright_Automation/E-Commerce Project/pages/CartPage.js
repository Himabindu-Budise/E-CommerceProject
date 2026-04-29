// pages/CartPage.js

class CartPage {
  constructor(page) {
    this.page = page;

    // Cart items list
    this.cartItems     = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.cartBadge     = page.locator('.shopping_cart_badge');

    // Buttons
    this.checkoutButton       = page.locator('[data-test="checkout"]');
    this.continueShoppingBtn  = page.locator('[data-test="continue-shopping"]');
  }

  // ── Actions ──────────────────────────────────────────

  // Get number of items currently in cart
  async getCartItemCount() {
    return await this.cartItems.count();
  }

  // Get all item names in cart as an array
  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }

  // Remove an item from cart by product name
  async removeItemByName(productName) {
    const item = this.page.locator('.cart_item').filter({ hasText: productName });
    await item.locator('button').click();
  }

  // Click Checkout button
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  // Click Continue Shopping button
  async continueShopping() {
    await this.continueShoppingBtn.click();
  }

  // Check if a specific product is in the cart
  async isItemInCart(productName) {
    const names = await this.getCartItemNames();
    return names.includes(productName);
  }
}

module.exports = { CartPage };