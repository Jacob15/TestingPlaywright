const { Given, When, Then } = require('@cucumber/cucumber');
const { expect} = require('@playwright/test');
const playwright = require('@playwright/test');

Given('User enters valid credentials with username {string} and password {string}', async function (username, password) {
           // Write code here that turns the phrase above into concrete actions
           const browser = await playwright.chromium.launch({ headless: false });
           const context = await browser.newContext();
           this.page = await context.newPage();
           await this.page.goto('https://www.saucedemo.com/');
           await this.page.fill('#user-name', username);
           await this.page.fill('#password', password);
                  
         });
       
   
       
Given('User clicks on the login button', async function () {
           // Write code here that turns the phrase above into concrete actions
            await this.page.click('#login-button');
                  
         });
       
  
       
When('User should be logged in successfully', async function () {
           // Write code here that turns the phrase above into concrete actions
            await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
         });
   

       
   
When('User adds the item to the cart', async function () {
           // Write code here that turns the phrase above into concrete actions
           await this.page.click('#add-to-cart-sauce-labs-backpack');
         });
When('User proceeds to checkout', async function () {
           // Write code here that turns the phrase above into concrete actions
           await this.page.click('.shopping_cart_link');
         });
       
Then('User should be able to place the order successfully', async function () {
           // Write code here that turns the phrase above into concrete actions
          //await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
          await this.page.click('#checkout');
          await this.page.fill('#first-name', 'John');
          await this.page.fill('#last-name', 'Doe');
          await this.page.fill('#postal-code', '12345');
          await this.page.click('#continue');
          await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
          await this.page.click('#finish');
          await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
          await expect(this.page.locator('.complete-header')).toHaveText('Thank you for your order!');
         });