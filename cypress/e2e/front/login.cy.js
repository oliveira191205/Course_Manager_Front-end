describe('Frontend - Autenticação', () => {
  
  beforeEach(() => {
    cy.visit('/login');
  });

  it('Deve exibir os formulários de login e cadastro corretamente', () => {
    cy.get('.second-content').contains('Acessar conta').should('exist');
    cy.get('.first-content').contains('Criar Conta').should('exist');
    
    cy.get('#signin').should('exist'); 
    cy.get('#signup').should('exist'); 
  });

  it('Deve bloquear login com senha incorreta (Validação Visual)', () => {
    const stub = cy.stub();
    cy.on('window:alert', stub);

    cy.get('.second-content .input-icon.email').type('aluno@teste.com', { force: true });
    cy.get('.second-content .input-icon.senha').type('senhaerrada123', { force: true });
    
    cy.get('#entrarBtn').click({ force: true });

    cy.wait(1000).then(() => {
      expect(stub.getCall(0)).to.be.calledWithMatch(/inválidos|Falha/);
    });
  });

  it('Deve realizar o cadastro de um novo aluno', () => {
    const stub = cy.stub();
    cy.on('window:alert', stub);

    const timestamp = Date.now();
    const novoEmail = `front_test_${timestamp}@email.com`;
    const novoCPF = timestamp.toString().slice(0, 11); 

    cy.get('.first-content .input-icon.usuario').type('Aluno Teste Front', { force: true });
    cy.get('.first-content .input-icon.email').type(novoEmail, { force: true });
    cy.get('.first-content .input-icon.cpf').type(novoCPF, { force: true });
    cy.get('.first-content .input-icon.senha').type('123', { force: true });

    cy.get('.first-content button.btn-second').click({ force: true });

    cy.wait(1000).then(() => {
      expect(stub.getCall(0)).to.be.calledWithMatch(/sucesso/);
    });
  });

  it('Deve realizar login com sucesso e redirecionar para Home', () => {
    cy.get('.second-content .input-icon.email').type('alunoteste@email.com', { force: true });
    cy.get('.second-content .input-icon.senha').type('senha', { force: true });
    
    cy.get('.second-content form').submit();

    cy.url({ timeout: 10000 }).should('eq', 'http://localhost:5173/');
    
    cy.contains('Cursos Disponíveis', { timeout: 10000 }).should('exist');
  });
});