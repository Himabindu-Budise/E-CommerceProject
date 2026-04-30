// tests/products.spec.js

const { test, expect } = require('@playwright/test');
const { LoginPage }    = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');

// Login before every test in this file
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await page.waitForURL('**/inventory.html');  // wait for products page to fully load
});

test.describe('Products Page Tests', () => {

  test('Products page loads successfully', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await expect(productsPage.pageTitle).toHaveText('Products');
    await expect(productsPage.productItems).toHaveCount(6); // SauceDemo has 6 products
  });

  test('Sort products by price low to high', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.sortBy('lohi');

    const prices = await productsPage.getAllProductPrices();

    // Check each price is less than or equal to the next one
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('Sort products by price high to low', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.sortBy('hilo');

    const prices = await productsPage.getAllProductPrices();

    // Check each price is greater than or equal to the next one
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

  test('Sort products A to Z', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.sortBy('az');

    const names = await productsPage.getAllProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('Add single product to cart - badge shows 1', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.addToCartByName('Sauce Labs Backpack');

    const count = await productsPage.getCartCount();
    expect(count).toBe('1');
  });

  test('Add multiple products to cart - badge updates correctly', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.addToCartByName('Sauce Labs Bike Light');

    const count = await productsPage.getCartCount();
    expect(count).toBe('2');
  });

  test('Add button changes to Remove after adding to cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.addToCartByName('Sauce Labs Backpack');

    const item = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
    const buttonText = await item.locator('button').textContent();
    expect(buttonText).toBe('Remove');
  });

  test('Opening a product shows its detail page', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.openProductByName('Sauce Labs Backpack');

    // Detail page has a back button
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
  });

});