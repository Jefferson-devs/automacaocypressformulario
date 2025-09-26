export class CadastroPage {
  visitar() {
    cy.visit('cypress/html/cadastro.html');
  }

  preencherFormulario(dados) {
    cy.contains('Nome Completo').next('input').type(dados.nome);
    cy.contains('CPF').next('input').type(dados.cpf);
    cy.contains('RG').next('input').type(dados.rg);
    cy.contains('Data de Nascimento').next('input').type(dados.nascimento);
    cy.contains('Telefone Celular').next('input').type(dados.telefone);
    cy.contains('E-mail').next('input').type(dados.email);
    cy.contains('Endereço Completo').next('input').type(dados.endereco);
    cy.contains('CEP').next('input').type(dados.cep);
    cy.contains('Cidade').next('input').type(dados.cidade);
    cy.contains('Estado').next('select').select(dados.estado);
    cy.contains('Profissão').next('input').type(dados.profissao);
    cy.contains('Renda Mensal').next('input').type(dados.renda);
    cy.contains('Senha').next('input').type(dados.senha);
  }

  submeter() {
    cy.contains('Cadastrar').click();
  }
}
