import{expect,test} from "@playwright/test";

test("Test case 1: Language filter → Java",async({page})=>{
    await page.goto("https://practicetestautomation.com/");
    expect(await page.title()).toBe("Practice Test Automation | Learn Selenium WebDriver");

    const practice=page.locator("#menu-item-20 a");
    await practice.click();

    const praticeTitlePage=await page.locator(".post-title").textContent();
    expect(praticeTitlePage).toBe("Practice");

    await page.getByText("Test Table").click({timeout:2000});
    expect(await page.locator("header .post-title").textContent()).toBe("Test Table");

    const allLanguages=await page.locator("input[name='lang']").all();
    // console.log(allLanguages)
    for(const language of allLanguages){
        const value=await language.inputValue();
          console.log(`${value}`);
          if(value.trim()==="Java"){
            await language.click({timeout:2000});
            break;
          }
    }

    console.log(`================`);
    const allJavaLanguage = await page.locator("td[headers='col_lang']", { hasText: "Java" }).all();
    for(const lang of allJavaLanguage){
        const onlyJavaLanguage=await lang.textContent();
        console.log(onlyJavaLanguage);
        expect(onlyJavaLanguage).toContain('Java');
    }


})


test.only("Test case 2: Level filter → Beginner only",async({page})=>{

    await page.goto("https://practicetestautomation.com/");
    expect(await page.title()).toBe("Practice Test Automation | Learn Selenium WebDriver");

    const practice=page.locator("#menu-item-20 a");
    await practice.click();

    const praticeTitlePage=await page.locator(".post-title").textContent();
    expect(praticeTitlePage).toBe("Practice");

    await page.getByText("Test Table").click({timeout:2000});
    expect(await page.locator("header .post-title").textContent()).toBe("Test Table");

    const onlyLavelBox=page.locator('fieldset:has(legend:has-text("Level"))');
    const Alllevel=onlyLavelBox.locator('label');
    const count=await Alllevel.count();

    for(let i=0;i<count;i++){
        const l=Alllevel.nth(i);
        if(await l.isChecked() && await l.textContent()===" Beginner"){
            continue;
        }else{
            console.log(`This is going to be unchecked: ${await l.textContent()}`)
           await l.click();
        }
    }


    for(let i=0;i<count;i++){
        const l=Alllevel.nth(i);
        if(await l.textContent()===" Beginner"){
           expect(await l.isChecked()).toBeTruthy();
        }
    }

    // await page.pause();
})


test("Test case 3: Min enrollments → 10,000+",async({page})=>{
     await page.goto("https://practicetestautomation.com/");
    expect(await page.title()).toBe("Practice Test Automation | Learn Selenium WebDriver");

    const practice=page.locator("#menu-item-20 a");
    await practice.click();

    const praticeTitlePage=await page.locator(".post-title").textContent();
    expect(praticeTitlePage).toBe("Practice");

    await page.getByText("Test Table").click({timeout:2000});
    expect(await page.locator("header .post-title").textContent()).toBe("Test Table");

    await page.locator(".dropdown-button").click();

    const allPriceRole=page.locator('[role="option"]');
    console.log(await allPriceRole.count());

    for(let i=0;i<await allPriceRole.count();i++){
        const value=await allPriceRole.nth(i).textContent()
        console.log(value);
        if(value=="10,000+"){
            await allPriceRole.nth(i).click();
            break;
        }
    }

    //verify the price should be greater then 10,000+
    const allTableRow= page.locator("tbody tr:visible");
    let rowCount=await allTableRow.count();

    for(let i=0;i<rowCount;i++){
         const price = await allTableRow.nth(i).locator('td').nth(4).textContent();
         const priceInNumber=Number(price);
         console.log(priceInNumber);
         if(priceInNumber>10000){
         console.log(`visible number : ${priceInNumber}`);
        }
        expect(priceInNumber).toBeGreaterThanOrEqual(10000); // numeric comparison
    }

})

test("Test case 4: Combined filters → Python + Beginner + 10,000+",async({page})=>{

     await page.goto("https://practicetestautomation.com/");
    expect(await page.title()).toBe("Practice Test Automation | Learn Selenium WebDriver");

    const practice=page.locator("#menu-item-20 a");
    await practice.click();

    const praticeTitlePage=await page.locator(".post-title").textContent();
    expect(praticeTitlePage).toBe("Practice");

    await page.getByText("Test Table").click({timeout:2000});
    expect(await page.locator("header .post-title").textContent()).toBe("Test Table");

    //select python
    const languageBox=page.locator("fieldset:has(legend:has-text('Language'))");
    const allPresentLanguages=languageBox.locator("label");
    let totalLanguage= await allPresentLanguages.count();

    for(let i=0;i<totalLanguage;i++){
        const language=await allPresentLanguages.nth(i).textContent();
        if(language?.trim()==="Python"){
            await allPresentLanguages.nth(i).click();
            break;
        }
        console.log(language)
    }


    //select level

    const onlyLavelBox=page.locator('fieldset:has(legend:has-text("Level"))');
    const Alllevel=onlyLavelBox.locator('label');
    const count=await Alllevel.count();

    for(let i=0;i<count;i++){
        const l=Alllevel.nth(i);
        if(await l.isChecked() && await l.textContent()===" Beginner"){
            continue;
        }else{
            console.log(`This is going to be unchecked: ${await l.textContent()}`)
           await l.click();
        }
    }

     //verify the price should be greater then 10,000+

         await page.locator(".dropdown-button").click();

    const allPriceRole=page.locator('[role="option"]');
    console.log(await allPriceRole.count());

    for(let i=0;i<await allPriceRole.count();i++){
        const value=await allPriceRole.nth(i).textContent()
        console.log(value);
        if(value=="10,000+"){
            await allPriceRole.nth(i).click();
            break;
        }
    }

    const allTableRow= page.locator("tbody tr:visible");
    let rowCount=await allTableRow.count();

    for(let i=0;i<rowCount;i++){
         const price = await allTableRow.nth(i).locator('td').nth(4).textContent();
         const priceInNumber=Number(price);
         console.log(priceInNumber);
         if(priceInNumber>10000){
         console.log(`visible number : ${priceInNumber}`);
        }
        expect(priceInNumber).toBeGreaterThanOrEqual(10000); // numeric comparison
    }


    //  await page.pause();


})



test("Test case 5: No results state",async({page})=>{

      await page.goto("https://practicetestautomation.com/");
    expect(await page.title()).toBe("Practice Test Automation | Learn Selenium WebDriver");

    const practice=page.locator("#menu-item-20 a");
    await practice.click();

    const praticeTitlePage=await page.locator(".post-title").textContent();
    expect(praticeTitlePage).toBe("Practice");

    await page.getByText("Test Table").click({timeout:2000});
    expect(await page.locator("header .post-title").textContent()).toBe("Test Table");


      //select java
    const languageBox=page.locator("fieldset:has(legend:has-text('Language'))");
    const allPresentLanguages=languageBox.locator("label");
    let totalLanguage= await allPresentLanguages.count();

    for(let i=0;i<totalLanguage;i++){
        const language=await allPresentLanguages.nth(i).textContent();
        if(language?.trim()==="Java"){
            await allPresentLanguages.nth(i).click();
            break;
        }
        console.log(language)
    }

  //select level

    const onlyLavelBox=page.locator('fieldset:has(legend:has-text("Level"))');
    const Alllevel=onlyLavelBox.locator('label');
    const count=await Alllevel.count();

    for(let i=0;i<count;i++){
        const l=Alllevel.nth(i);
        if(await l.isChecked() && await l.textContent()===" Advanced"){
            continue;
        }else{
            console.log(`This is going to be unchecked: ${await l.textContent()}`)
           await l.click();
        }
    }

      //verify the price should be greater then 10,000+

      await page.locator(".dropdown-button").click();

    const allPriceRole=page.locator('[role="option"]');
    console.log(await allPriceRole.count());

    for(let i=0;i<await allPriceRole.count();i++){
        const value=await allPriceRole.nth(i).textContent()
        console.log(value);
        if(value=="10,000+"){
            await allPriceRole.nth(i).click();
            break;
        }
    }

   const errorMsg= await page.locator("#noData").textContent();
   expect(errorMsg?.trim()).toBe('No matching courses.');

})

test("Test case 6: Reset button visibility and behavior",async({page})=>{

    await page.goto("https://practicetestautomation.com/");
    expect(await page.title()).toBe("Practice Test Automation | Learn Selenium WebDriver");

    const practice=page.locator("#menu-item-20 a");
    await practice.click();

    const praticeTitlePage=await page.locator(".post-title").textContent();
    expect(praticeTitlePage).toBe("Practice");

    await page.getByText("Test Table").click({timeout:2000});
    expect(await page.locator("header .post-title").textContent()).toBe("Test Table");

    //reset button enable
    const resetBtn=page.locator("#resetFilters");
    expect(await resetBtn.isHidden()).toBeTruthy();

       //select java
    const languageBox=page.locator("fieldset:has(legend:has-text('Language'))");
    const allPresentLanguages=languageBox.locator("label");
    let totalLanguage= await allPresentLanguages.count();

    for(let i=0;i<totalLanguage;i++){
        const language=await allPresentLanguages.nth(i).textContent();
        if(language?.trim()==="Java"){
            await allPresentLanguages.nth(i).click();
            break;
        }
        console.log(language)
    }

    expect(await resetBtn.isHidden()).toBeFalsy();
    await resetBtn.click();

  
// After reseting the value check Any is selected.
    for(let i=0;i<totalLanguage;i++){
        const language=await allPresentLanguages.nth(i).textContent();
        if(language?.trim()==="Any"){
            expect(await allPresentLanguages.nth(i).isChecked()).toBeTruthy();
        }else{
            expect(await allPresentLanguages.nth(i).isChecked()).toBeFalsy();
        }
    }

     //select level

    const onlyLavelBox=page.locator('fieldset:has(legend:has-text("Level"))');
    const Alllevel=onlyLavelBox.locator('label');
    const count=await Alllevel.count();

    for(let i=0;i<count;i++){
        const l=Alllevel.nth(i);
        console.log(await l.textContent());
        expect(await l.isChecked()).toBeTruthy();
    }

    // wait for animation
   await page.waitForTimeout(3000);

    // check min enrollment
   const visibleOptions = page.locator('[role="option"][aria-selected="true"]');
    console.log(await visibleOptions.count());

    for(let i=0;i<await visibleOptions.count();i++){
        const value=await visibleOptions.nth(i).textContent()
        console.log(value);
        expect(value).toBe("Any");
    }

   //reset button hidden
    expect(await resetBtn.isHidden()).toBeTruthy();

    const totalRow=await page.locator('tbody tr').count();
    console.log(totalRow);
    expect(totalRow).toEqual(9);

})


test("Test case 8: Sort by Course Name (alphabetical)",async({page})=>{

    await page.goto("https://practicetestautomation.com/");
    expect(await page.title()).toBe("Practice Test Automation | Learn Selenium WebDriver");

    const practice=page.locator("#menu-item-20 a");
    await practice.click();

    const praticeTitlePage=await page.locator(".post-title").textContent();
    expect(praticeTitlePage).toBe("Practice");

    await page.getByText("Test Table").click({timeout:2000});
    expect(await page.locator("header .post-title").textContent()).toBe("Test Table");

    //Check subject
         const allTableRow= page.locator("tbody tr:visible");
        let rowCount=await allTableRow.count();

      const previousNonSortedCourses=[];
      const afterSortedCourses=[];
      


       for(let i=0;i<rowCount;i++){
         const courses = await allTableRow.nth(i).locator('td').nth(1).textContent();
         console.log(courses);
         previousNonSortedCourses.push(courses);
        }
   console.log("========================")

        //sort by courses
        const sortBy=page.locator("#sortBy");
        await sortBy.click();
        await sortBy.selectOption("Course Name");




    for(let i=0;i<rowCount;i++){
         const courses = await allTableRow.nth(i).locator('td').nth(1).textContent();
         console.log(courses);
         afterSortedCourses.push(courses);
    }

    // for(const c of previousNonSortedCourses){
    //     console.log(c?.toString());
    // }
    // for(const c of afterSortedCourses){
    //     console.log(c?.toString());
    // }


    console.log("=======Checking started=====")
    console.log(`previousNonSortedCourses: ${previousNonSortedCourses.length}`);
    console.log(`afterSortedCourses: ${afterSortedCourses.length}`);
    const beforeCheck=previousNonSortedCourses.sort();
    for(let i=0;i<beforeCheck.length;i++){
         expect(beforeCheck[i]?.trim()).toBe(afterSortedCourses[i]?.trim());
    }


})