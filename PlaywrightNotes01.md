🧭 Topic: End-to-End E-Commerce Flow Automation in Playwright

🎯 Objective

Automate a complete client-side purchase flow — from login to product checkout and order verification — using Playwright.
This script tests:
Login functionality
Product search and add-to-cart
Cart validation
Checkout flow (with dynamic country dropdown)
Order confirmation and order history verification

🧩 Code Overview
const { test, expect } = require('@playwright/test');

test('@Web Client App – Purchase Flow', async ({ page }) => {


// 🔹 Test Data
const email = "anshika@gmail.com";
const password = "Iamking@000";
const productName = 'ZARA COAT 3';
 

// 🔹 Step 1: Login
await page.goto("https://rahulshettyacademy.com/client");
await page.locator("#userEmail").fill(email);
await page.locator("#userPassword").fill(password);
await page.locator("[value='Login']").click();
 
// 🔹 Step 2: Wait for product dashboard
await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();
const products = page.locator(".card-body");
const titles = await page.locator(".card-body b").allTextContents();
console.log("Available Products:", titles);

// 🔹 Step 3: Add target product to cart
for (let i = 0; i < await products.count(); i++) {
if (await products.nth(i).locator("b").textContent() === productName) {
await products.nth(i).locator("text= Add To Cart").click();
break;
}
}

// 🔹 Step 4: Go to Cart and Validate Product
await page.locator("[routerlink*='cart']").click();
await page.locator("div li").first().waitFor();
const visible = await page.locator(`h3:has-text("${productName}")`).isVisible();
expect(visible).toBeTruthy();

// 🔹 Step 5: Proceed to Checkout
await page.locator("text=Checkout").click();
 
// 🔹 Step 6: Handle Dynamic Country Dropdown
await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
const dropdown = page.locator(".ta-results");
await dropdown.waitFor();
const optionsCount = await dropdown.locator("button").count();

for (let i = 0; i < optionsCount; ++i) {
const text = await dropdown.locator("button").nth(i).textContent();
if (text.trim() === "India") {
await dropdown.locator("button").nth(i).click();
break;
}
}

// 🔹 Step 7: Confirm Email and Place Order
await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".action__submit").click();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

// 🔹 Step 8: Capture Order ID and Verify in My Orders
const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
console.log("Order ID:", orderId);
await page.locator("button[routerlink*='myorders']").click();
await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");

for (let i = 0; i < await rows.count(); ++i) {
const rowOrderId = await rows.nth(i).locator("th").textContent();
if (orderId.includes(rowOrderId)) {
await rows.nth(i).locator("button").first().click();
break;
}
}
const orderDetailsId = await page.locator(".col-text").textContent();
expect(orderId.includes(orderDetailsId)).toBeTruthy();

});

🧠 Concepts Covered (Topic-Wise Notes)
1️⃣ Wait Strategies

await page.waitForLoadState('networkidle'):
Waits for network calls to finish — ensures the dashboard is fully loaded before interacting.
await locator.waitFor() ensures the element exists in DOM before proceeding.

🧩 Interview Tip:
“What’s the difference between waitForLoadState() and waitForSelector()?”
→ waitForLoadState waits for page-level events (like navigation, API calls), while waitForSelector or locator.waitFor waits for specific element availability.
 
2️⃣ Dynamic Element Interaction
await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
This simulates real typing with delay, giving the application time to load suggestions.
It avoids flakiness when the server is slow.

🧠 Tricky Point:
If you type too fast (without delay), auto-suggest dropdown may not populate → test fails intermittently.
🧩 Possible Question:
“How do you handle flaky dynamic dropdowns in Playwright?”
→ Use pressSequentially() with delay or add explicit wait for suggestion container.

3️⃣ Looping Through Elements
The following logic identifies the target product among multiple cards:
for (let i = 0; i < count; ++i) {
if (await products.nth(i).locator("b").textContent() === productName) {
await products.nth(i).locator("text= Add To Cart").click();
break;
}
}

🧠 Tip to Remember:
Always await inside loops.
Use nth(i) for indexing locators.
Use break; once condition is met to optimize execution.
 
🧩 Interview Question:
“Can you iterate through elements in Playwright and click a specific one?”
Yes, by using .nth() combined with conditional text check.
 
4️⃣ Assertions
Examples:
expect(bool).toBeTruthy();
await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");


🧠 Key Difference:
expect() vs await expect():
Use await when checking asynchronous locators.
expect() alone works with already resolved variables.

🧩 Interview Question:
“Why do we write await expect(locator).toHaveText() instead of expect(await locator.textContent())?”
Because await expect(locator) retries automatically until the condition passes or times out — it’s smart wait.

5️⃣ Capturing and Using Text Across Pages
Used in order validation:
const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
expect(orderId.includes(orderDetailsId)).toBeTruthy();

🧠 Tip: Always trim your text using .trim() if spaces can cause mismatch.
🧩 Interview Question:
“How can you pass values like order IDs between pages?”
Store it in a variable and compare after navigation, just like above.

6️⃣ Locator Strategies
page.locator("text=Checkout")
page.locator("[routerlink*='cart']")
page.locator("h3:has-text('ZARA COAT 3')")

🧠 Trick:
Use :has-text() to match elements containing specific text.
Use attribute partial match like *= for flexible locators.

🧩 Question:
“What’s the difference between text= and :has-text()?”
text= → looks for an element that exactly matches text.
:has-text() → can match partial text inside nested elements.

⚙️ Important Notes / Revision Points
Concept Remember
pressSequentially() Add { delay: 150 } for slow dropdowns
waitForLoadState('networkidle') Waits until no network calls for 500ms
:has-text() Helps when element has nested text
await expect(locator).toHaveText() Smart retry assertion
allTextContents() To debug list of all matching elements
nth(i) To target indexed elements inside a locator group
toBeTruthy() Checks if the expression is logically true
break Prevents clicking multiple elements unnecessarily
expect(variable).toContain(value) Partial text match
Dynamic waits Never use hard waits like waitForTimeout() — prefer intelligent waits

🧾 Possible Interview Questions from This Script
How do you handle dynamic dropdowns in Playwright?
Explain smart waiting vs. hard waiting in Playwright.
 Why do we use { delay: 150 } in pressSequentially()?
How can you verify dynamic order IDs after navigation?
Difference between .locator() and .getByRole()?
What is networkidle, and when should you use it?
How does toHaveText() differ from textContent() assertion?
Can you explain the Playwright locator retry mechanism?
Why do we prefer explicit waits over sleep statements?
What are best practices for handling flaky UI tests?

🌟 Pro Tips to Revise Before Interviews
Revise this flow twice — it’s a complete practical scenario.
Understand why each wait or assertion is written — not just syntax.
Be able to explain how to stabilize tests when APIs or UI load slowly.
Mention “I use intelligent waits and pressSequentially with delay to handle flakiness.”
Practice explaining how you handle end-to-end data flow (login → order → verification).
