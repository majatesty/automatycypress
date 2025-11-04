describe('Adding Item to Cart on Sauce Demo', () => {

    beforeEach(() => {
        cy.viewport(1200, 800);
        cy.visit('https://www.saucedemo.com/');
    });

    const login = () => {
        cy.get('#user-name').type('standard_user');
        cy.get('#password').type('secret_sauce');
        cy.get('#login-button').click();
        cy.url().should('include', '/inventory.html');
    }

    it('Should select a product, add it to cart, and verify the cart content', () => {
        
        // 1. Logowanie
        cy.log('1. Logowanie do aplikacji');
        login();

        // 2. Wybór Produktu i ZAPISANIE DANYCH DO ALIASÓW
        cy.log('2. Zapisanie nazwy i ceny pierwszego produktu do aliasów (@productName, @productPrice)');

        // Pobranie nazwy pierwszego produktu i stworzenie aliasu
        cy.get('.inventory_item_name').first()
            .invoke('text')
            .as('productName'); // <-- ALIAS DLA NAZWY

        // Pobranie ceny pierwszego produktu i stworzenie aliasu
        cy.get('.inventory_item_price').first()
            .invoke('text')
            .as('productPrice'); // <-- ALIAS DLA CENY
        
        // 3. Dodanie Produktu do Koszyka
        cy.log('3. Dodanie produktu do koszyka');
        cy.get('.btn_primary').first().click();
        
        // Weryfikacja zmiany tekstu przycisku
        cy.get('.btn_secondary').should('contain', 'Remove'); 

        // 4. Przejście do Koszyka
        cy.log('4. Przejście do koszyka');
        cy.get('.shopping_cart_link').click();
        cy.url().should('include', '/cart.html');

        // 5. Weryfikacja Koszyka za pomocą Aliasów
        cy.log('5. Weryfikacja zawartości koszyka za pomocą aliasów');

        // Używamy funkcji .then() do odczytania aliasów (@aliasName)
        cy.get('@productName').then((productNameAlias) => {
            // Weryfikacja Nazwy Produktu
            cy.get('.inventory_item_name')
                .should('have.text', productNameAlias);
        });

        cy.get('@productPrice').then((productPriceAlias) => {
             // Weryfikacja Ceny Produktu
            cy.get('.inventory_item_price')
                .should('have.text', productPriceAlias);
        });

        // Weryfikacja Ilości Produktu (domyślnie 1)
        cy.get('.cart_quantity').should('have.text', '1');

        cy.log('✅ Weryfikacja pomyślna: Produkt został dodany do koszyka z poprawnymi danymi.');
    });
});