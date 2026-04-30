// pages/CheckoutPage.js

class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Step 1 — Your Information
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput  = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueBtn    = page.locator('[data-test="continue"]');
    this.cancelBtn      = page.locator('[data-test="cancel"]');
    this.errorMessage   = page.locator('[data-test="error"]');

    // Step 2 — Order Summary
    this.summaryItems    = page.locator('.cart_item');
    this.summaryTotal    = page.locator('.summary_total_label');
    this.finishBtn       = page.locator('[data-test="finish"]');

    // Step 3 — Confirmation
    this.confirmHeader   = page.locator('.complete-header');
    this.confirmText     = page.locator('.complete-text');
    this.backHomeBtn     = page.locator('[data-test="back-to-products"]');
  }

  // ── Actions ──────────────────────────────────────────

  // Fill in the checkout information form
  async fillInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  // Click Continue on step 1
  async clickContinue() {
    await this.continueBtn.click();
  }

  // Fill info and continue in one step
  async submitInformation(firstName, lastName, postalCode) {
    await this.fillInformation(firstName, lastName, postalCode);
    await this.clickContinue();
  }

  // Click Finish on step 2 (order summary)
  async clickFinish() {
    await this.finishBtn.click();
  }

  // Complete full checkout in one call
  async completeCheckout(firstName, lastName, postalCode) {
    await this.submitInformation(firstName, lastName, postalCode);
    await this.clickFinish();
  }

  // Get the order total text from summary page
  async getOrderTotal() {
    return await this.summaryTotal.textContent();
  }

  // Get number of items in the order summary
  async getSummaryItemCount() {
    return await this.summaryItems.count();
  }
}

module.exports = { CheckoutPage };