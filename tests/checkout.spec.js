// tests/checkout.spec.js

const { test, expect } = require('@playwright/test');
const { LoginPage }    = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage }     = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

// Login and add a product before every test
test.beforeEach(async ({ page }) => {
  const loginPage    = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage     = new CartPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await productsPage.addToCartByName('Sauce Labs Backpack');
  await productsPage.goToCart();
  await cartPage.proceedToCheckout();
});

test.describe('Checkout Tests', () => {

  test('Step 1 - Checkout page loads correctly', async ({ page }) => {
    await expect(page).toHaveURL(/checkout-step-one/);
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
  });

  test('Step 1 - Empty form shows error', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.clickContinue(); // Submit without filling

    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('Step 1 - Missing last name shows error', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInformation('Hima', '', '500001');
    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('Step 1 - Missing postal code shows error', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillInformation('Hima', 'Bindu', '');
    await checkoutPage.clickContinue();

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('Step 2 - Order summary shows correct item', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.submitInformation('Hima', 'Bindu', '500001');

    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.locator('.inventory_item_name'))
      .toContainText('Sauce Labs Backpack');
  });

  test('Step 2 - Order total is displayed', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.submitInformation('Hima', 'Bindu', '500001');

    const total = await checkoutPage.getOrderTotal();
    expect(total).toContain('Total:');
    expect(total).toContain('$');
  });

  test('Full checkout flow - Order confirmation displayed', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.completeCheckout('Hima', 'Bindu', '500001');

    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkoutPage.confirmHeader).toHaveText('Thank you for your order!');
    await expect(checkoutPage.confirmText).toBeVisible();
  });

  test('Confirmation page - Back to home button works', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.completeCheckout('Hima', 'Bindu', '500001');

    await checkoutPage.backHomeBtn.click();
    await expect(page).toHaveURL(/inventory/);
  });

  test('Checkout with multiple items', async ({ page }) => {
    // This test adds a second item — note: first item already added in beforeEach
    // Go back to products and add another
    await page.locator('[data-test="cancel"]').click(); // cancel checkout
    await page.goto('https://www.saucedemo.com/inventory.html');

    const productsPage = new ProductsPage(page);
    await productsPage.addToCartByName('Sauce Labs Bike Light');
    await productsPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.submitInformation('Hima', 'Bindu', '500001');

    const itemCount = await checkoutPage.getSummaryItemCount();
    expect(itemCount).toBe(2);
  });

});