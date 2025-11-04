describe('Product Searching and Filtering on Euro.com.pl', () => {

    beforeEach(() => {
        cy.viewport(1400, 900);
        cy.visit('https://www.euro.com.pl/');
        
        // Akceptacja plików Cookies (jeśli modal się pojawi)
        // Zapewnia to, że element wyszukiwania nie jest zasłonięty.
        cy.get('body').then(($body) => {
            if ($body.find('#btn-accept-all').length) {
                cy.get('#btn-accept-all').click();
            }
        });
    });

    it('Should search for "electronics" and filter results by price range (1000 - 3000 PLN)', () => {
        
        const searchPhrase = 'electronics';
        const minPrice = 1000;
        const maxPrice = 3000;

        // 1. Wyszukiwanie Produktu
        cy.log(`1. Wyszukiwanie frazy: "${searchPhrase}"`);
        cy.get('#search-text').type(searchPhrase);
        cy.get('#search-btn').click(); 
        
        // Weryfikacja, że jesteśmy na stronie z wynikami
        cy.url().should('include', `/search/`);
        cy.get('.search-list-box .product-box').should('exist');
        
        // 2. Aplikacja Filtra: Ustawienie zakresu cenowego
        cy.log(`2. Aplikacja Filtra Cenowego: ${minPrice} PLN - ${maxPrice} PLN`);
        
        // Wprowadzenie minimalnej ceny
        cy.get('#min-price').clear().type(minPrice.toString());
        
        // Wprowadzenie maksymalnej ceny
        cy.get('#max-price').clear().type(maxPrice.toString());
        
        // Kliknięcie przycisku filtru (lub użycie enter/fokusa, ale kliknięcie jest najbezpieczniejsze)
        cy.get('.price-filter-submit').click({force: true});
        
        // Poczekanie na załadowanie się wyników po filtracji
        cy.url().should('include', `price_from:${minPrice}`).and('include', `price_to:${maxPrice}`);
        cy.get('.search-list-box .product-box', { timeout: 10000 }).should('be.visible');

        // 3. Weryfikacja: Wyniki Wyszukiwania i Filtrowania
        cy.log('3. Weryfikacja: Sprawdzenie, czy produkty spełniają kryteria wyszukiwania i filtrów');

        // Sprawdzenie, czy nazwy produktów zawierają słowo kluczowe
        cy.get('.search-list-box .product-box').each(($productBox) => {
            // Weryfikacja kryterium wyszukiwania (nazwa)
            cy.wrap($productBox).find('.product-name').should('include.text', 'Telefon');
            
            // Weryfikacja kryterium filtrowania (cena)
            cy.wrap($productBox).find('.price-normal')
                .invoke('text')
                .then(priceText => {
                    // Usuwamy zł, spacje i przecinki, konwertujemy na liczbę
                    const priceString = priceText.replace(/zł| /g, '').replace(',', '.').trim();
                    const price = parseFloat(priceString);

                    // Asercja: Cena musi być w zakresie
                    expect(price).to.be.within(minPrice, maxPrice, 
                        `Cena ${price} jest poza zakresem ${minPrice}-${maxPrice} dla produktu: ${$productBox.find('.product-name').text()}`);
                });
        });

        cy.log('✅ Weryfikacja pomyślna: Wszystkie produkty spełniają kryteria wyszukiwania i filtrowania cenowego.');
    });
});