import { CadastroPage } from '../../../support/pages/CadastroPage';

describe('Cadastro Bancário', () => {
  const cadastroPage = new CadastroPage();

  beforeEach(() => {
    cadastroPage.visitar();
  });

  it('Deve cadastrar um novo usuário com sucesso', () => {
    cy.fixture('usuario').then((usuario) => {
      cadastroPage.preencherFormulario(usuario);
      cadastroPage.submeter();
    });
  });
});

