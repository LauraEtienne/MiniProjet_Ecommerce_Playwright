import { test, expect } from './fixture';
import users from '../tests/data/users.json'; //import users data from the JSON file
import products from '../tests/data/products.json'; //import products data from the JSON file

const selectedProduct = products.products[0]; // Select the first product from the products data

test.beforeEach(async ({page, browsing, authenticationPage, plpPage, pdpPage, cartPage}) => {
    await page.goto(process.env.URL!);

     await test.step('The user logs in', async () => {
        //Authentication
        //1. Go to the auth page from the header
        await browsing.loginHeader.click();
        //2. Fill out and submit the login form
        await authenticationPage.submitConnexionForm(users.authentifiCheckout.email,users.authentifiCheckout.password);
        });

    await test.step('The user navigates to the product list', async () => {
        //User clicks on "Produits" in the header
        await browsing.produitsHeader.click();
        //Check that the Products page is displayed
        await expect(plpPage.pageTitle).toBeVisible();
        });

    await test.step('The user goes to the PDP and adds the product to the shopping cart', async () => {
        //User clicks on a product card
        await plpPage.clickProductLinkAndCheckItWorks(plpPage.getProductLocator(selectedProduct.id), new RegExp(`.*/product/${selectedProduct.id}`));
        //user adds product to the cart
        await pdpPage.addToCartButton.click();
        });

    await test.step('The user goes to the cart and check that the product is displayed', async () => {  
         //wait for the cart count to be updated
         await expect(browsing.cartCount).toHaveText('1');
         //User clicks on the cart icon in the header after cart updated
         await browsing.cartHeader.click();
         //Cart must be displayed
         await expect(page).toHaveURL(/\/cart/);
         await expect(cartPage.pageTitle).toBeVisible();
         //Check that the name of the selected product is displayed in the cart
         await expect(cartPage.getProductName(selectedProduct.name)).toBeVisible(); 
         //Check that the quantity of the selected product is correct
         await expect(cartPage.getProductQuantity(selectedProduct.id)).toHaveText('1');
         //Check that the price of the selected product is correct
         await expect(cartPage.getProductPrice(selectedProduct.price)).toBeVisible();  
         });

});



test('The user submits an empty delivery form', async ({ cartPage, checkoutPage }) => {

    await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submit delivery data
        await checkoutPage.submitDeliveryData("","", "", "","","","");
        //expect focus to be on the first name field after submitting empty delivery data
        await expect(checkoutPage.firstnameEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });

   });



    test('The user submits an empty payment form', async ({ cartPage, checkoutPage }) => {
    
    await test.step('The user goes to checkout, submits delivery data', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submit delivery data
        await checkoutPage.submitDeliveryData(users.authentifiCheckout.firstName,users.authentifiCheckout.lastName, users.authentifiCheckout.email, users.authentifiCheckout.phone,users.authentifiCheckout.address,users.authentifiCheckout.city,users.authentifiCheckout.postalCode);
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.cardNumberEdit).toBeVisible();
              });


    await test.step('The user submits the payment form empty', async () => {
        //User submit empty payment
        await checkoutPage.submitPaymentData("", "", "", "");
        //expect focus to be on the first cardnumber field after submitting empty payment data
        await expect(checkoutPage.cardNumberEdit).toBeFocused();
        //User does not see the success message
        await expect(checkoutPage.successMessage).not.toBeVisible();
        });

    });



    test('The user submits delivery form with empty firstname', async ({ cartPage, checkoutPage }) => {

    await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submits delivery data with empty first name
        await checkoutPage.submitDeliveryData("",users.authentifiCheckout.lastName, users.authentifiCheckout.email, users.authentifiCheckout.phone,users.authentifiCheckout.address,users.authentifiCheckout.city,users.authentifiCheckout.postalCode);
        //expect focus to be on the first name field after submitting empty delivery data
        await expect(checkoutPage.firstnameEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });

   });


   test('The user submits delivery form with empty lastname', async ({ cartPage, checkoutPage }) => {

    await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submits delivery data with empty last name
        await checkoutPage.submitDeliveryData(users.authentifiCheckout.firstName,"", users.authentifiCheckout.email, users.authentifiCheckout.phone,users.authentifiCheckout.address,users.authentifiCheckout.city,users.authentifiCheckout.postalCode);
        //expect focus to be on the last name field after submitting empty last name
        await expect(checkoutPage.nameEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });
   });


    test('The user submits delivery form with empty address', async ({ cartPage, checkoutPage }) => {

    await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submits delivery data with empty address
        await checkoutPage.submitDeliveryData(users.authentifiCheckout.firstName,users.authentifiCheckout.lastName, users.authentifiCheckout.email, users.authentifiCheckout.phone,"",users.authentifiCheckout.city,users.authentifiCheckout.postalCode);
        //expect focus to be on the address field after submitting empty delivery data
        await expect(checkoutPage.addressEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });
   });


    test('The user submits delivery form with empty postal code', async ({ cartPage, checkoutPage }) => {

    await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submits delivery data with empty postal code
        await checkoutPage.submitDeliveryData(users.authentifiCheckout.firstName,users.authentifiCheckout.lastName, users.authentifiCheckout.email, users.authentifiCheckout.phone,users.authentifiCheckout.address,users.authentifiCheckout.city,"");
        //expect focus to be on the postal code field after submitting empty delivery data
        await expect(checkoutPage.postalCodeEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });
   });


      test('The user submits delivery form with empty city', async ({ cartPage, checkoutPage }) => {

        await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submits delivery data with empty city
        await checkoutPage.submitDeliveryData(users.authentifiCheckout.firstName,users.authentifiCheckout.lastName, users.authentifiCheckout.email, users.authentifiCheckout.phone,users.authentifiCheckout.address,"",users.authentifiCheckout.postalCode);
        //expect focus to be on the city field after submitting empty delivery data
        await expect(checkoutPage.cityEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });
   });


   test('The user submits delivery form with empty phone', async ({ cartPage, checkoutPage }) => {

        await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submits delivery data with empty phone
        await checkoutPage.submitDeliveryData(users.authentifiCheckout.firstName,users.authentifiCheckout.lastName, users.authentifiCheckout.email, "",users.authentifiCheckout.address,users.authentifiCheckout.city,users.authentifiCheckout.postalCode);
        //expect focus to be on the phone field after submitting empty delivery data
        await expect(checkoutPage.phoneEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });
   });


     test('The user submits delivery form with empty email', async ({ cartPage, checkoutPage }) => {

        await test.step('The user goes to checkout, empty delivery data and submits the form', async () => {
        //User clicks on the "Passer au Paiement" button
        await cartPage.checkoutButton.click();
        //Checkout must be displayed 
        await expect(checkoutPage.deliveryTitle).toBeVisible();
        //additional explicit wait to avoid flakiness
        await expect(checkoutPage.firstnameEdit).toBeVisible();
        //wait for values before removing them
        await expect(checkoutPage.firstnameEdit).not.toHaveValue("");
        //User submits delivery data with empty email
        await checkoutPage.submitDeliveryData(users.authentifiCheckout.firstName,users.authentifiCheckout.lastName, "", users.authentifiCheckout.phone,users.authentifiCheckout.address,users.authentifiCheckout.city,users.authentifiCheckout.postalCode);
        //expect focus to be on the email field after submitting empty delivery data
        await expect(checkoutPage.emailEdit).toBeFocused();
        //User does not see the card number field after submitting empty delivery data
        await expect(checkoutPage.cardNumberEdit).not.toBeVisible();
              });
   });