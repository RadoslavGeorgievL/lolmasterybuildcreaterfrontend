describe('Real E2E: Admin Login & Data Loading', () => {
  const email = 'bbbb@b';
  const password = 'bbb';

  beforeEach(() => {
    cy.visit('/login');

    cy.get('input[type="email"]').type(email);
    cy.get('input[type="password"]').type(password);
    cy.get('button[type="submit"]').click();

    cy.url().should('eq', `${Cypress.config().baseUrl}/`);
  });

  it('logs in and loads admin data', () => {
    cy.visit('/admin');

    cy.contains('Load Champions').click();
    cy.contains(/Champs v.* loaded/, { timeout: 10000 }).should('exist');

    cy.contains('Load Items').click();
    cy.contains(/Items v.* loaded/).should('exist');

    cy.contains('Load Runes').click();
    cy.contains(/Runes: \d+ loaded/).should('exist');

    cy.contains('Load Spells').click();
    cy.contains(/Spells v\d+ loaded/).should('exist');
  });
});
