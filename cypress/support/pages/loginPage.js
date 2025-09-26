export class LoginPage {
  visitar() {
    cy.visit('/cypress/html/cadastro.html');
  }

  preencherLogin(email, senha) {
    cy.contains('E-mail').next('input').type(email);
    cy.contains('Senha').next('input').type(senha);
  }

  submeter() {
    cy.contains('Entrar').click();
  }

  preencherLogin(email, senha) {
    cy.contains('E-mail').next('input').type(email);
    cy.contains('Senha').next('input').type(senha);
  }

  submeter() {
    cy.contains('Entrar').click();
  }
}




