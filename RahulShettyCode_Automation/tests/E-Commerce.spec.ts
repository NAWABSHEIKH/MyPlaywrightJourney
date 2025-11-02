import {expect,test} from '@playwright/test';

test('E-Commerce End to End Project',async ({browser})=>{
         const context = await browser.newContext();
         const page=await context.newPage();
         await page.goto("https://rahulshettyacademy.com/client");
         console.log(await page.title());

         await page.getByPlaceholder("email@example.com").pressSequentially("nmd0254@gmail.com"); 
         await page.getByPlaceholder("enter your passsword").pressSequentially("abAB12!@");
         await page.getByRole("button",{name:"Login"}).click();  

         await page.waitForLoadState("domcontentloaded")
         const title=page.locator(".card-body b").first();
         console.log(await title.textContent());

        const allCardInfo= page.locator(".card-body");
        const allCardNumber=await allCardInfo.count();
        console.log(`this is final count ${allCardNumber}`);


        for(let i=0;i<allCardNumber;i++){
            // console.log(i);
            // console.log(await allCardInfo.nth(i).locator("b").textContent());
            const productTitle=await allCardInfo.nth(i).locator("b").textContent();
            if(productTitle=="ADIDAS ORIGINAL"){
                await allCardInfo.nth(i).getByRole("button",{name:"Add To Cart"}).click();
                break;
            }

        }
        
        await page.waitForLoadState("networkidle");
        await page.getByText("Cart").first().click();

   const cartSection=page.locator(".cartSection");  //.cartSection h3
   const checkTitle=await cartSection.locator("h3").textContent();
   console.log("This is my title"+checkTitle);
   expect(checkTitle).toContain("ADIDAS ORIGINAL");

   await page.getByRole("button",{name:"Checkout"}).click();
   page.waitForLoadState("domcontentloaded");
   const checkOutTitleProductList=page.locator("text= ADIDAS ORIGINAL ");
   expect(await checkOutTitleProductList.textContent()).toContain("ADIDAS ORIGINAL");
   

  await page.locator("[class*= ng-pristine]").nth(2).pressSequentially("mdmdmd1234@gmail.com",{delay:150}); 
  await page.getByPlaceholder("Select Country").pressSequentially("indi");
  await page.getByText("India").last().click();
  await page.locator("[class*=action__submit]").click();


  await page.waitForLoadState("domcontentloaded");
  const confirmationPage=await page.locator("[class='hero-primary']").textContent();
  expect(confirmationPage).toContain("Thankyou");

 page.pause();


         

})