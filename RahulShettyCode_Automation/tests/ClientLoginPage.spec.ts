import {expect,test} from '@playwright/test';

test('New Login Page',async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/");

   const email= page.locator('input#userEmail');
   const password= page.locator('input#userPassword');
   const btn= page.locator('input#login');

   await email.fill('nmd0254@gmail.com');
   await password.fill('abAB12!@');
   await btn.click();

   const pagetitle=page.locator('div h3');
   const errorLogin=page.locator('');
   

   await page.waitForLoadState('networkidle'); // this line mean wait until network call is sucessfully complted. used this for allTextContents(); if this networkidle didnt work then for the locator which u wanted to wait use .waitfor() 
   const listOfCardTitle=page.locator('div b');
   console.log(await pagetitle.textContent());
   console.log(await page.title());
   console.log(await listOfCardTitle.allTextContents()) // it might failed or give empty list so to avoid this problem we need to wait till the network gets idle.

});