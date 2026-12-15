Feature: Ecommerce testing

Scenario: Login and order for a item
Given User enters valid credentials with username "standard_user" and password "secret_sauce"
And User clicks on the login button
When User should be logged in successfully

And User adds the item to the cart
And User proceeds to checkout
Then User should be able to place the order successfully    
