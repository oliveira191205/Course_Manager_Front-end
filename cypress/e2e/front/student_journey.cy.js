describe('Frontend - Jornada do Aluno (Curso e Progresso)', () => {
  
  beforeEach(() => {
    cy.visit('/login');
    cy.get('.second-content .input-icon.email').type('alunoteste@email.com', { force: true });
    cy.get('.second-content .input-icon.senha').type('senha', { force: true });
    
    cy.get('.second-content form').submit();

    cy.url({ timeout: 10000 }).should('eq', 'http://localhost:5173/');
  });

  it('Deve navegar da Home até o Conteúdo do Curso', () => {
    cy.get('.curso-card').first().click();

    cy.url().should('include', '/curso/');
    cy.contains('Resumo').should('be.visible');
    cy.get('button.matricular').should('be.visible');

    cy.get('button.matricular').click();

    cy.url().should('include', '/conteudo');
    cy.get('.menu-modulos').should('be.visible');
  });

  it('Deve responder uma questão e avançar (Fluxo de Aprovação)', () => {
    cy.get('.curso-card').contains('MySQL').click();
    cy.get('button.matricular').click();

    cy.wait(1000);
    cy.contains('h2', 'Módulo 1').should('be.visible');

    cy.contains('label', 'Structured Query Language').click();

    const stub = cy.stub();
    cy.on('window:alert', stub);

    cy.contains('button', 'Enviar Respostas').click();

    cy.wait(1000).then(() => {
      expect(stub.getCall(0)).to.be.calledWithMatch(/Parabéns/);
    });

    cy.contains('button', 'Próximo Módulo').should('be.visible').click();
    
    cy.contains('h2', 'Módulo 2').should('be.visible');
  });
});