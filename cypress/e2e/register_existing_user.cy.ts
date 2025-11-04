// UWAGA: ZMIEŃ TĘ WARTOŚĆ NA LOGIN ISTNIEJĄCEGO UŻYTKOWNIKA!
const existingUsername = `testuser_1762245117003`; 
const password1 = 'Password123';

describe('Negative Sign Up Test: Existing User', () => {

    beforeEach(() => {
        cy.viewport(1200, 800);
        cy.visit('https://www.demoblaze.com/');
        
        // Stworzenie stuba alertu, aby test mógł go automatycznie obsłużyć
        cy.window().then((win) => {
            cy.stub(win, 'alert').as('alertStub');
        });
    });

    /**
     * TEST: Próba rejestracji użytkownika o nazwie już zajętej.
     */
    it('Should prevent registration with an existing username and display "This user already exist" alert', () => {
        cy.log('*** KROK 1: Przejście do modala rejestracji ***');
        cy.get('#signin2').click(); 
        cy.wait(500); 

        cy.log('*** KROK 2: Wprowadzenie istniejącej nazwy i hasła ***');
        cy.get('#sign-username').type(existingUsername);
        cy.get('#sign-password').type(password1);

        cy.log('*** KROK 3: Kliknięcie "Sign up" ***');
        cy.contains('button', 'Sign up').click();

        // WERYFIKACJA: Sprawdzenie komunikatu błędu
        cy.get('@alertStub')
          .should('have.been.calledOnceWith', 'This user already exist.'); 
        
        // KROK: Zamknięcie modala
        cy.get('#signInModal button.close').click(); 
    });
});