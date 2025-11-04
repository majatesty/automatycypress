const uniqueUsername3 = `testuser_${Date.now()}`; 

describe('Negative Registration Test: Empty Password', () => {

    beforeEach(() => {
        cy.viewport(1200, 800);
        cy.visit('https://www.demoblaze.com/'); 
    });

    it('Should prevent registration with a username but empty password and display an alert', () => {
        
        // 1. Otwarcie modalu rejestracji
        cy.get('#signin2').click();
        cy.get('#signInModal').should('be.visible');

        // 2. Wprowadzenie nazwy użytkownika:
        cy.get('#sign-username').type(uniqueUsername3);
        
        // **********************************************
        
        cy.get('#sign-password').invoke('removeAttr', 'required'); 
    
        cy.get('#sign-password').invoke('val', ''); 
        // **********************************************
        
        // 4. Zaślepka alertu
        const alertStub = cy.stub();
        cy.on('window:alert', alertStub);

        // 5. Kliknięcie Zarejestruj
        cy.get('#signInModal').contains('Sign up').click();

        // 6. Weryfikacja: Wystarczający czas oczekiwania (1.5s)
        cy.wait(1500).then(() => {
            // Komunikat, którego oczekujemy: "Please fill out Username and Password."
            expect(alertStub).to.have.been.calledWith('Please fill out Username and Password.');
        });

        // 7. Dodatkowa weryfikacja: modal powinien być nadal widoczny
        cy.get('#signInModal').should('be.visible');
    });
});