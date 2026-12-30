class HomePage {
    constructor() {
        this.username = "#username";
        this.password = "#password";
        this.signInButton = "#signInBtn";
    }

    visitLoginPage() {
        cy.visit("https://rahulshettyacademy.com/loginpagePractise/#");
    }

    enterUsername(username) {
        cy.get(this.username).type(username);
    }

    enterPassword(password) {
        cy.get(this.password).type(password);
    }

    clickSignIn() {
        cy.get(this.signInButton).click();
    }
}

export default HomePage;