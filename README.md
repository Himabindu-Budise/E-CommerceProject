# E-Commerce Automation Testing Framework

Automated end-to-end testing framework for the [SauceDemo](https://www.saucedemo.com) e-commerce web application, built using **Playwright** with the **Page Object Model (POM)** design pattern.

---

## About the Project

This project demonstrates practical QA automation skills including test design, framework architecture, cross-browser testing, and CI/CD integration. The application under test is SauceDemo — a demo e-commerce site purpose-built for QA practice.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Playwright | Browser automation framework |
| JavaScript | Scripting language |
| Node.js | Runtime environment |
| Page Object Model | Design pattern for maintainability |
| GitHub Actions | CI/CD — auto-runs tests on every push |

---

## Test Coverage

### Login Tests (`tests/login.spec.js`)
- Valid user can log in successfully
- Locked-out user sees correct error message
- Invalid credentials show error
- Empty fields validation

### Product Tests (`tests/products.spec.js`)
- Products page loads after login
- Sort by price (low to high / high to low)
- Add item to cart — cart badge updates
- Product details page navigation

### Cart Tests (`tests/cart.spec.js`)
- Added items appear in cart
- Remove item from cart
- Cart count updates correctly
- Continue shopping navigation

### Checkout Tests (`tests/checkout.spec.js`)
- Full end-to-end purchase flow
- Form validation (empty fields)
- Order confirmation page displayed
- Checkout with multiple items

---

## Project Structure

```
E-CommerceProject/
├── pages/                    # Page Object Model classes
│   ├── LoginPage.js          # Login page locators & actions
│   ├── ProductsPage.js       # Products page locators & actions
│   ├── CartPage.js           # Cart page locators & actions
│   └── CheckoutPage.js       # Checkout page locators & actions
├── tests/                    # Test specification files
│   ├── login.spec.js
│   ├── products.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
├── test-data/                # External test data (data-driven testing)
│   └── users.json
├── .github/workflows/        # GitHub Actions CI/CD
│   └── playwright.yml
├── playwright.config.js      # Playwright configuration
└── package.json
```

---

## How to Run

### Prerequisites
- Node.js (v18 or above)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Himabindu-Budise/E-CommerceProject.git
cd E-CommerceProject

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests

```bash
# Run all tests
npx playwright test

# Run in headed mode (see the browser)
npx playwright test --headed

# Run a specific test file
npx playwright test tests/login.spec.js

# Run with Playwright UI (visual test runner)
npx playwright test --ui

# View HTML test report
npx playwright show-report
```

### Cross-Browser Testing

```bash
# Run on Chrome only
npx playwright test --project=chromium

# Run on Firefox only
npx playwright test --project=firefox

# Run on all browsers
npx playwright test --project=chromium --project=firefox --project=webkit
```

---

## CI/CD

Tests run automatically via **GitHub Actions** on every push to the `main` branch. The workflow:
1. Sets up Node.js environment
2. Installs dependencies and Playwright browsers
3. Runs the full test suite
4. Uploads the HTML test report as an artifact

---

## Bugs Found

| Bug ID | Page | Description | Severity |
|---|---|---|---|
| BUG-001 | Login | Locked-out user message is not user-friendly | Medium |
| BUG-002 | Products | `performance_glitch_user` experiences significant page load delay | Medium |
| BUG-003 | Checkout | No field-level validation messages on empty form | Low |

---

## Author

**Budise Himabindu**
- LinkedIn: [linkedin.com/in/himabindu-budise](https://linkedin.com/in/himabindu-budise)
- GitHub: [github.com/Himabindu-Budise](https://github.com/Himabindu-Budise)
- Email: himabindu10876@gmail.com
