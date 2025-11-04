// Generowanie unikalnej nazwy użytkownika, aby uniknąć konfliktów rejestracji
// const uniqueUsername = `testuser_${Date.now()}`;
const timestamp = Date.now();
const uniqueUsername = `testuser_${timestamp}`;
const password = 'Password123';
let alertText: string;

describe('User Registration and Login Test Suite', () => {


    // Przed każdym testem: Ustawienie rozmiaru okna dla lepszej widoczności
    beforeEach(() => {
        // cy.log(`Stworzono unikalnego użytkownika: **${uniqueUsername}**`);
        cy.log(`Stworzono użytkownika: **${uniqueUsername}**`);
        cy.viewport(1200, 800);
        // Obsługa wyskakujących okienek (alertów), które DemoBlaze używa do komunikacji
        cy.on('window:alert', (text) => {
            alertText = text;
        });
    });


    /**
     * WARUNEK 1: Rejestracja nowego użytkownika
     */
    it('1. Should successfully register a new unique user', () => {
        cy.log('*** KROK 1: Nawigacja do rejestracji ***');
        cy.visit('https://www.demoblaze.com/');
        
        // NOWE: Utworzenie stuba i przypisanie go do aliasu
        cy.window().then((win) => {
            cy.stub(win, 'alert').as('alertStub');
        });
        
        // Przejście do strony rejestracji (Sign up)
        cy.get('#signin2').click(); 

        cy.log('*** KROK 2: Wprowadzenie danych i rejestracja ***');
        cy.wait(500); 

        cy.get('#sign-username').type(uniqueUsername);
        cy.get('#sign-password').type(password);

        // Kliknięcie przycisku 'Sign up'
        cy.contains('button', 'Sign up').click();

        cy.log('*** KROK 3: Weryfikacja sukcesu ***');
        // NOWE: Sprawdzanie wywołania aliasu stuba
        cy.get('@alertStub')
          .should('have.been.calledOnceWith', 'Sign up successful.'); 
        
    });

    /**
     * WARUNEK 2: Logowanie nowo utworzonymi danymi
     */
    it('2. Should successfully log in with the newly created credentials', () => {
        cy.log('*** KROK 1: Przejście do logowania ***');
        cy.visit('https://www.demoblaze.com/');
        
        // Kliknięcie 'Log in'
        cy.get('#login2').click(); 

        cy.log('*** KROK 2: Wprowadzenie danych i logowanie ***');
        cy.wait(500); 

        // Wprowadzenie nazwy użytkownika
        cy.get('#loginusername').type(uniqueUsername);
        
        // Wprowadzenie hasła
        cy.get('#loginpassword').type(password);

        // Kliknięcie przycisku 'Log in'
        cy.contains('button', 'Log in').click();

        cy.log('*** KROK 3: Weryfikacja sukcesu (przekierowanie na homepage) ***');
        
        // Weryfikacja, że element 'Welcome [nazwa_użytkownika]' jest widoczny.
        // To jest nasz wskaźnik udanego logowania i przekierowania na Homepage.
        cy.get('#nameofuser')
          .should('be.visible')
          .and('contain', `Welcome ${uniqueUsername}`);
        
        cy.log(`Użytkownik ${uniqueUsername} zalogowany pomyślnie.`);
    });
});