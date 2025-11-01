import { expect, test } from '@playwright/test';

test('Login Page Verification', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());
  await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

  // ---- Credentials ----
  const username = 'rahulshettyacadem'; // try invalid like 'rahul' too
  const password = 'learning';

  // ---- Step 1: Fill credentials and submit ----
  await page.locator('#username').fill(username);
  await page.locator("[type='password']").fill(password);
  await page.locator("[type='submit']").click();

  // ---- Step 2: Wait for either success or error ----
  const errorMsg = page.locator("[style*='block']");
  const dashboardTitle = page.locator('.navbar-brand').first(); // ✅ unique now

  await Promise.race([
    errorMsg.waitFor({ state: 'visible', timeout: 5000 }).catch(() => null),
    dashboardTitle.waitFor({ state: 'visible', timeout: 5000 }).catch(() => null)
  ]);

  // ---- Step 3: Check which appeared ----
  if (await errorMsg.isVisible()) {
    const text = await errorMsg.textContent();
    console.log("❌ Login failed: " + text);
    expect(text).toContain("Incorrect username/password.");
  } else if (await dashboardTitle.isVisible()) {
    console.log("✅ Login successful! Redirected to Dashboard.");
    await expect(page).toHaveTitle(/ProtoCommerce/i);
  } else {
    throw new Error("❗ Unexpected state: Neither success nor error message appeared");
  }
});




// import {expect,test} from '@playwright/test';

// test('Login Page Verification',async ({browser,page})=>{
        
//     const context=await browser.newContext();
//     const pageV=await context.newPage();
//     await pageV.goto("https://rahulshettyacademy.com/loginpagePractise/");
//     console.log(await pageV.title());
//     expect(pageV).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

//     await pageV.locator('input#username').fill('rahulshettyacademy');
//     await pageV.locator("[type='password']").fill("learning");
//     await pageV.locator("[type='submit']").click();
//     console.log(await pageV.title());

//     const inValidMsg= pageV.locator("[style*='block']");
//     const dashBoardTitle=pageV.locator(".navbar-brand");

//     if(await inValidMsg.isVisible()){
//         const errorMsg=await inValidMsg.textContent();
//         console.log(inValidMsg);
//         expect(errorMsg).toContain("Incorrect username/password.");
//     }else if(await dashBoardTitle.isVisible()){
//         const dashboardMsg=await dashBoardTitle.textContent();
//          console.log(dashboardMsg);
//          expect(dashboardMsg).toContain("ProtoCommerce");
//     }


// });