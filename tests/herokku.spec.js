import {test, expect} from '@playwright/test';

test('herokku_formauthentication', async ({ page }) => {   

    await page.goto('https://the-internet.herokuapp.com/'); 
    await page.locator('text=Form Authentication').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');
    await page.locator('#username').fill('tomsmith');
    await page.locator('#password').fill('SuperSecretPassword!');
    await page.locator('button[type="submit"]').click();
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    await page.locator('i.icon-2x.icon-signout').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');   




});
test("herokku_dropdown", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    //await page.locator(['text=Dropdown']).click();
    await page.getByRole('link', { name: 'Dropdown', exact: true }).click();

    await expect(page).toHaveURL('https://the-internet.herokuapp.com/dropdown');
    await page.locator('#dropdown').selectOption('1');
    expect(await page.locator('#dropdown').inputValue()).toBe('1');

    

    
})
test("herokku_customDropdown", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Custom Dropdown', exact: true }).click(); 
    await page.locator('#fruit-combo').click();
    const options = await page.locator('#fruit-listbox').allTextContents();
    console.log('Dropdown options:', options);
    await page.locator('#fruit-listbox #fruit-apple').click();
    await expect(page.locator('#fruit-combo')).toHaveText('Apple');}) 
test("herokku_checkboxes", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Checkboxes', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/checkboxes');
    await page.locator('input[type="checkbox"]').first().check();
    await expect(page.locator('input[type="checkbox"]').first()).toBeChecked();
    await page.locator('input[type="checkbox"]').last().uncheck();
    await expect(page.locator('input[type="checkbox"]').last()).not.toBeChecked();  
})    
test("herokku_contextmenu", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Context Menu', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/context_menu');
    await page.locator('#hot-spot').click({ button: 'right' });
    await page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    }   )
})
test("herokku_draganddrop", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Drag and Drop', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/drag_and_drop');
    await page.locator('#column-a').dragTo(page.locator('#column-b'));
    await expect(page.locator('#column-a')).toHaveText('B');
})
test("herokku_dynamiccontrols", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Dynamic Controls', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_controls');
    await page.locator('button:has-text("Remove")').click();
    await page.waitForSelector('#message', { state: 'visible' });
    await expect(page.locator('#message')).toHaveText('It\'s gone!');
    await page.locator('button:has-text("Add")').click();
    await page.waitForSelector('#message', { state: 'visible' });
    await expect(page.locator('#message')).toHaveText('It\'s back!');
    await page.locator('button:has-text("Enable")').click();
    await page.waitForSelector('#message', { state: 'visible' });
    await expect(page.locator('#message')).toHaveText('It\'s enabled!');
    await page.locator('button:has-text("Disable")').click();
    await page.waitForSelector('#message', { state: 'visible' });
    await expect(page.locator('#message')).toHaveText('It\'s disabled!');

})
test("herokku_fileupload", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'File Upload', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/upload');
    const filePath = 'tests/testfile.txt';      
    await page.setInputFiles('input[type="file"]', filePath);
    await page.locator('input[type="submit"]').click();
    await expect(page.locator('#uploaded-files')).toHaveText('testfile.txt');
    

})
test("herokku_filedownload", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'File Download', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/download');
    const downloadPromise = page.waitForEvent('download'); // Start waiting for the download before clicking the link
    await page.locator('a:has-text("testfile.txt")').click();
    const download = await downloadPromise; // Wait for the download to start
    const path = await download.path(); // Get the path of the downloaded file
    console.log('Downloaded file path:', path);
   // await page.waitForTimeout(2000); // Wait for the download to complete
    // await page.waitForEvent('download').then(async (download) => {
    //     const path = await download.path();
    //     console.log('Downloaded file path:', path);
    // })
})
test("herokku_iframe", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Frames', exact: true }).click();
    await page.getByRole('link', { name: 'iFrame', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/iframe');
    const frame = page.frameLocator('#mce_0_ifr');
    await frame.locator('#tinymce').fill('Hello, World!');
    await expect(frame.locator('#tinymce')).toHaveText('Hello, World!');

})
test("herokku_javascriptalerts", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'JavaScript Alerts', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/javascript_alerts');
    //const dialogPromise = page.waitForEvent('dialog'); // Start waiting for the dialog before clicking the button
    await page.locator('button:has-text("Click for JS Alert")').click();
    await page.once('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    });
    await page.locator('button:has-text("Click for JS Alert")').click();

    //const dialog = await dialogPromise; // Wait for the dialog to appear
    //console.log(`Dialog message: ${dialog.message()}`);
    
    //await dialog.accept();
    
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
   // await page.off('dialog'); // Remove the previous dialog event listener
   //const dialogPromise2 = page.waitForEvent('dialog'); // Start waiting for the dialog before clicking the button
    
    await page.once('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    });
    await page.locator('button:has-text("Click for JS Confirm")').click();
    //const dialog2 = await dialogPromise2; // Wait for the dialog to appear
    //console.log(`Dialog message: ${dialog2.message()}`);
    //await dialog2.accept();
    await expect(page.locator('#result')).toHaveText('You clicked: Ok');
   // await page.off('dialog'); // Remove the previous dialog event listener
   //const dialogPromise3 = page.waitForEvent('dialog'); // Start waiting for the dialog before clicking the button
   
    await page.once('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept('Hello, World!');
    });
     await page.locator('button:has-text("Click for JS Prompt")').click();
    //const dialog3 = await dialogPromise3; // Wait for the dialog to appear
    //console.log(`Dialog message: ${dialog3.message()}`);
    //await dialog3.accept('Hello, World!');
    await expect(page.locator('#result')).toHaveText('You entered: Hello, World!');
    // await page.off('dialog'); // Remove the previous dialog event listener
})
test("herokku_javascripterror", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'JavaScript onload event error', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/javascript_error');
    await page.on('console', msg => {
        if (msg.type() === 'error') {
            console.log(`Console error: ${msg.text()}`);
        }
    })
    
    

})
test("herokku_dynamicloading", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Dynamic Loading', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_loading');
    await page.getByRole('link', { name: 'Example 1: Element on page that is hidden', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_loading/1');
    await page.locator('button:has-text("Start")').click();
    await page.waitForSelector('#finish', { state: 'visible' });
    await expect(page.locator('#finish')).toHaveText('Hello World!');
    await page.goBack();
    await page.getByRole('link', { name: 'Example 2: Element rendered after the fact', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_loading/2');
    await page.locator('button:has-text("Start")').click();
    await page.waitForSelector('#finish', { state: 'visible' });
    await expect(page.locator('#finish')).toHaveText('Hello World!');
})
test("herokku_floatingmenu", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Floating Menu', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/floating_menu');
    await page.evaluate(() => {
        window.scrollBy(0, 1000);
    });
    await expect(page.locator('#menu')).toBeVisible();
    await page.evaluate(() => {
        window.scrollBy(0, -1000);
    });
    await expect(page.locator('#menu')).toBeVisible();
})
test("herokku_hovers", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Hovers', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/hovers');
    await page.locator('.figure').first().hover();
    await expect(page.locator('.figure').first().locator('h5')).toHaveText('name: user1');
    await page.locator('.figure').nth(1).hover();
    await expect(page.locator('.figure').nth(1).locator('h5')).toHaveText('name: user2');
    await page.locator('.figure').last().hover();
    await expect(page.locator('.figure').last().locator('h5')).toHaveText('name: user3');
})
test("herokku_formvalidation", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Form Validation', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/form_validation');
    await page.getByLabel('username').fill('testuser');
    await page.getByLabel('email').fill('a.jacobabraham@gmail.com');
    await page.locator('input[name="age"]').fill('25');

    await page.getByLabel('password').fill('testpassword');
    await page.getByLabel('terms').check();
    await page.getByRole('button', { name: 'Create account' }).click();
    await expect(page.locator('#result')).toHaveText('Account created for testuser');
    await page.getByLabel('username').fill('');
    

    const username = page.getByLabel('username');


    await page.getByRole('button', { name: 'Create account' }).click();
   const validationMessage = await username.evaluate(el => el.validationMessage);
     expect(validationMessage).toContain('Please fill out this field');
  
})
test("herokku_keypresses", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Key Presses', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/key_presses');
    await page.keyboard.press('Enter');
    await expect(page.locator('#result')).toHaveText('You entered: ENTER');
    await page.keyboard.press('Space');
    await expect(page.locator('#result')).toHaveText('You entered: SPACE');
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('#result')).toHaveText('You entered: UP');       
})
test("herokku_notificationmessage", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Notification Messages', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/notification_message_rendered');
    await page.locator('a:has-text("Click here")').click();
    const message = await page.locator('#flash').textContent();
    console.log('Notification message:', message);
   
})
test("herokku_redirectlink", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Redirect Link', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/redirector');
    await page.locator('a:has-text("here")').click();
    await page.locator('a:has-text("200")').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes/200');
    
})
test("herokku_statuscodes", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Status Codes', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes');
    await page.locator('a:has-text("200")').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes/200');
    await page.locator('a:has-text("here")').click();
    await page.locator('a:has-text("301")').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes/301');
    await page.locator('a:has-text("here")').click();
    await page.locator('a:has-text("404")').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes/404');
    await page.locator('a:has-text("here")').click();
    await page.locator('a:has-text("500")').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/status_codes/500');
})
test("herokku_dateandtimepicker", async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Date & Time Pickers', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/date_pickers');
    await page.locator('input[type="date"]').fill('2024-06-15');
    await expect(page.locator('input[type="date"]')).toHaveValue('2024-06-15');
    await page.locator('input[type="time"]').fill('12:30');
    await expect(page.locator('input[type="time"]')).toHaveValue('12:30');
    await page.locator('input[type="datetime-local"]').fill('2024-06-15T12:30');
    await expect(page.locator('input[type="datetime-local"]')).toHaveValue('2024-06-15T12:30');
    await page.locator('input[type="month"]').fill('2024-06');
    await expect(page.locator('input[type="month"]')).toHaveValue('2024-06');
    await page.locator('input[type="week"]').fill('2024-W24');
    await expect(page.locator('input[type="week"]')).toHaveValue('2024-W24');
    await expect(page.locator('input[type="text"]')).not.toBeEditable();
    
    await page.locator('button:has-text("Open calendar")').click();
    await page.locator('button[data-date$="2026-12-03"]').click();
    await expect(page.locator('input[type="text"]')).toHaveValue('2026-12-03');
    await page.locator('button:has-text("Open calendar")').visible();


    
})
test("herokku_resizable",{tag: '@resizable'}, async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('link', { name: 'Responsive Layout', exact: true }).click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/responsive');
    await page.locator('h3:has-text("Responsive Layout")').scrollIntoViewIfNeeded();
    await page.locator('h3:has-text("Responsive Layout")').click();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/responsive');
    await page.locator('h3:has-text("Responsive Layout")').isVisible();
    await page.getByRole('link', { name: 'Home', exact: true }).click();
    await expect (page.locator("p#nav-result")).toHaveText('You clicked Home');
    await page.getByRole('link', { name: 'Pricing', exact: true }).click();
    await expect (page.locator("p#nav-result")).toHaveText('You clicked Pricing');
    await page.getByRole('link', { name: 'Contact', exact: true }).click();
    await expect (page.locator("p#nav-result")).toHaveText('You clicked Contact'); 
    await page.getByRole('link', { name: 'Products', exact: true }).click();   
    await expect (page.locator("p#nav-result")).toHaveText('You clicked Products');
    })