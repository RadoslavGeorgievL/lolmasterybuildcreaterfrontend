describe('E2E: Login and Create Valid Build via UI', () => {
  const email = 'bbbb@b';
  const password = 'bbb';
  const buildTitle = `Test Build ${Date.now()}`;

  Cypress.on('uncaught:exception', () => false);

  it('logs in and creates a valid build from UI', () => {
    cy.visit('/login');
    cy.get('input[type="email"]').type(email);
    cy.get('input[type="password"]').type(password);
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${Cypress.config().baseUrl}/`);

    cy.visit('/buildcreator');

    cy.contains('Loading champions…', { timeout: 10000 }).should('not.exist');
    cy.contains('Random').click();
    cy.get('button').contains('Next').should('not.be.disabled').click();

    cy.contains('Loading runes…', { timeout: 10000 }).should('not.exist');
    const runePaths = ['Domination', 'Inspiration', 'Precision', 'Resolve', 'Sorcery'];

    cy.then(() => {
      const primary = Cypress._.sample(runePaths);
      const secondary = Cypress._.sample(runePaths.filter(p => p !== primary));

      cy.contains(primary).parent().click();
      cy.wait(300);

      cy.contains('Primary Path')
        .parent()
        .find('div.grid > div.space-y-1')
        .each($slot => {
          cy.wrap($slot).find('img').then($imgs => {
            const rand = Cypress._.random(0, $imgs.length - 1);
            cy.wrap($imgs[rand]).click({ force: true });
          });
        });

      cy.contains(secondary).parent().click();
      cy.wait(300);

      cy.contains('Secondary Path')
        .parent()
        .find('div.max-h-60 > div.grid > div.space-y-1')
        .not(':first')
        .then($slots => {
          const picks = [];
          Cypress._.shuffle($slots.toArray()).forEach(slot => {
            if (picks.length < 2) {
              const imgs = Cypress.$(slot).find('img');
              const rand = Cypress._.random(0, imgs.length - 1);
              picks.push(imgs[rand]);
            }
          });
          picks.forEach(img => cy.wrap(img).click({ force: true }));
        });
    });

    cy.get('button').contains('Next').should('not.be.disabled').click();

   cy.get('div.cursor-pointer img', { timeout: 10000 }).should('have.length.greaterThan', 3);
    cy.get('div.cursor-pointer img').eq(0).click();
    cy.get('div.cursor-pointer img').eq(1).click();
    cy.get('button').contains('Next').should('not.be.disabled').click();

    cy.contains('Loading spells…', { timeout: 10000 }).should('not.exist');
    cy.get('input[placeholder="Enter build name…"]').type(buildTitle);
    cy.get('.card img').eq(0).click();
    cy.get('.card img').eq(1).click();
    cy.get('button').contains('Save Build').should('not.be.disabled').click();

    cy.on('window:alert', msg => {
      expect(msg).to.match(/✔️ Build \d+ created!/);
    });
  });
});
