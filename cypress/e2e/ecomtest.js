import HomePage from '../pages/HomePage.js'
import ProductPage from '../pages/ProductPage.js'
import CartPage from '../pages/CartPage.js'
import ConfirmationPage from '../pages/ConfirmationPage.js'

describe('End to End ecommerce Test', function () {

    before(function () {
        //runs once before all tests in this block
        cy.fixture('example').then(function (data) {
            this.data = data
        })

    })


    it('Submit Order', function () {
        Cypress.config('defaultCommandTimeout', 10000)
        const productName = this.data.productName
        const homepage = new HomePage()
        homepage.visitLoginPage()
        homepage.enterUsername(this.data.username)
        homepage.enterPassword(this.data.password)
        homepage.clickSignIn()
        const productPage = new ProductPage()
        productPage.pageValidation()
        productPage.getCardCount().should('have.length', 4)
        productPage.selectProduct(productName)
        productPage.selectFirstProduct()

        productPage.goToCart()
        const cartPage = new CartPage()
        cartPage.sumOfProducts().then(function (sum) {
            expect(sum).to.be.lessThan(200000);
        })


        cartPage.checkoutItems()
        const confirmationPage = new ConfirmationPage()
        confirmationPage.submitFormDetails()
        confirmationPage.getAlertMessage().should('contain', 'Success')


    });





});






















