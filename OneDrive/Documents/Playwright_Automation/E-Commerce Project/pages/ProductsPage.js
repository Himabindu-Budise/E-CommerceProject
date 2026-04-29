// pages/ProductsPage.js

class ProductsPage {
  constructor(page) {
    this.page = page;

    // Page title
    this.pageTitle = page.locator('.title');

    // Product items
    this.productItems    = page.locator('.inventory_item');
    this.productNames    = page.locator('.inventory_item_name');
    this.productPrices   = page.locator('.inventory_item_price');

    // Sort dropdown
    this.sortDropdown = page.locator('.product_sort_container');

    // Cart
    this.cartIcon       = page.locator('.shopping_cart_link');
    this.cartBadge      = page.locator('.shopping_cart_badge');

    // Burger menu
    this.burgerMenu  = page.locator('#react-burger-menu-btn');
    this.logoutLink  = page.locator('#logout_sidebar_link');
  }

  // ── Actions ──────────────────────────────────────────

  // Sort products by a given option
  // Options: 'az', 'za', 'lohi', 'hilo'
  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  // Add a product to cart by its name
  async addToCartByName(productName) {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName });
    await item.locator('button').click();
  }

  // Remove a product from cart by its name (when button says Remove)
  async removeFromCartByName(productName) {
    const item = this.page.locator('.inventory_item').filter({ hasText: productName });
    await item.locator('button').click();
  }

  // Click on a product name to open its detail page
  async openProductByName(productName) {
    await this.page.locator('.inventory_item_name').filter({ hasText: productName }).click();
  }

  // Get the text of the cart badge (number of items)
  async getCartCount() {
    return await this.cartBadge.textContent();
  }

  // Go to cart
  async goToCart() {
    await this.cartIcon.click();
  }

  // Logout
  async logout() {
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }

  // Get all product names as an array
  async getAllProductNames() {
    return await this.productNames.allTextContents();
  }

  // Get all product prices as an array of numbers
  async getAllProductPrices() {
    const priceTexts = await this.productPrices.allTextContents();
    return priceTexts.map(p => parseFloat(p.replace('$', '')));
  }
}

module.exports = { ProductsPage };