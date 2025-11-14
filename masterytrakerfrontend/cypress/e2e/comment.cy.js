describe('E2E: Post a comment on a random build', () => {
  it('logs in, visits a random build, and posts a comment', () => {
    const commentText = `Test comment ${Date.now()}`; // Unique text

    cy.visit('/login');
    cy.get('input[type="email"]').type('bbbb@b');
    cy.get('input[type="password"]').type('bbb');
    cy.get('button[type="submit"]').click();

    cy.url().should('eq', 'http://localhost:5173/');
    cy.visit('/builds');

    cy.get('a.btn-outline').should('have.length.gt', 0).then(($links) => {
      const randomIndex = Math.floor(Math.random() * $links.length);
      cy.wrap($links[randomIndex]).click();
    });

    cy.contains('Comments').should('exist');

    cy.get('textarea[placeholder="Write a comment…"]').type(commentText);
    cy.get('button[type="submit"]').contains('Post').click();

    cy.contains(commentText).should('exist');
  });
});
