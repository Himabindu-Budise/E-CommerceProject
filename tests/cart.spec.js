// tests/cart.spec.js

const { test, expect } = require('@playwright/test');
const { LoginPage }    = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage }     = require('../pages/CartPage');

// Login and add a product before every test
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

test.describe('Cart Tests', () => {

  test('Added product appears in cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage     = new CartPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.goToCart();

    const isInCart = await cartPage.isItemInCart('Sauce Labs Backpack');
    expect(isInCart).toBeTruthy();
  });

  test('Cart shows correct number of items', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage     = new CartPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.addToCartByName('Sauce Labs Bike Light');
    await productsPage.goToCart();

    const count = await cartPage.getCartItemCount();
    expect(count).toBe(2);
  });

  test('Remove item from cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage     = new CartPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.goToCart();

    await cartPage.removeItemByName('Sauce Labs Backpack');

    const count = await cartPage.getCartItemCount();
    expect(count).toBe(0);
  });

  test('Cart badge disappears after removing only item', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage     = new CartPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.goToCart();
    await cartPage.removeItemByName('Sauce Labs Backpack');

    // Cart badge should not be visible when cart is empty
    await expect(cartPage.cartBadge).not.toBeVisible();
  });

  test('Continue shopping navigates back to products page', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage     = new CartPage(page);

    await productsPage.goToCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory/);
  });

  test('Checkout button navigates to checkout page', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage     = new CartPage(page);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one/);
  });

});