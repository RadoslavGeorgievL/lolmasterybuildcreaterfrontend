describe('E2E: Register, Login, and Access as Admin via UI', () => {
  const timestamp = Date.now();
  const user = {
    username: `admin_${timestamp}`,
    email: `bbbb@b`,
    password: 'bbb',
    role: 'ADMIN',
  };

  const apiUrl = 'http://localhost:8080';
  let authToken;
  let userId;

  it('registers via UI', () => {
    cy.visit('/register');

    cy.get('input[placeholder="Your username"]').type(user.username);
    cy.get('input[type="email"]').type(user.email);
    cy.get('input[placeholder="••••••••"]').first().type(user.password);
    cy.get('input[placeholder="Re-enter your password"]').type(user.password);
    cy.get('select').select('Admin');

    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/login');
  });

  it('logs in via UI and accesses admin endpoint', () => {
    cy.visit('/login');

    cy.get('input[type="email"]').type(user.email);
    cy.get('input[type="password"]').type(user.password);
    cy.get('button[type="submit"]').click();

    cy.url().should('eq', `${Cypress.config().baseUrl}/`);

    cy.getCookie('token').then((cookie) => {
      authToken = cookie.value;

      cy.request({
        method: 'GET',
        url: `${apiUrl}/api/lol-data/champs`,
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      }).then((res) => {
        expect([200, 204]).to.include(res.status);
        cy.log('Admin resource accessed');
      });

      cy.getCookie('userId').then((idCookie) => {
        userId = idCookie?.value;
      });
    });
  });

});
