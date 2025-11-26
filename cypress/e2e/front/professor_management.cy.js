describe('Frontend - Área do Instrutor', () => {
  
  beforeEach(() => {
    // 1. Acessa a rota de Instrutor
    cy.visit('/instrutor');

    cy.get('.second-content .input-icon.email').type('professorteste@email.com', { force: true });
    cy.get('.second-content .input-icon.senha').type('senha', { force: true });
    
    cy.get('.second-content form').submit();

    cy.url({ timeout: 10000 }).should('eq', 'http://localhost:5173/');
    
    cy.contains('a', 'Gerenciar Cursos').click();
  });

  it('Deve criar um novo Curso', () => {
    const cursoTitulo = `Curso Cypress ${Date.now()}`;

    cy.contains('+ Adicionar novo curso').click();

    cy.get('input[placeholder="Digite o título"]').type(cursoTitulo);
    cy.get('input[placeholder="Ex: 20"]').type('10'); 
    
    cy.contains('label', 'Categoria')
      .parent()
      .find('select')
      .select('Programação', { force: true });
    
    
    cy.get('textarea').type('Descrição do curso de teste automatizado.');

    const stub = cy.stub();
    cy.on('window:alert', stub);
    
    cy.contains('button', 'Salvar').click();

    cy.url().should('include', '/gerenciar-cursos');
    
    cy.contains(cursoTitulo).should('exist');
  });

  it('Deve adicionar um Módulo a um curso existente', () => {
    cy.get('.btn-acao.editar').first().click();

    cy.contains('h2', 'Gerenciador de Módulos').should('exist');

    cy.contains('+ Adicionar novo módulo').click();
    
    const moduloTitulo = `Módulo Cypress ${Date.now()}`;
    cy.get('input#titulo').type(moduloTitulo);
    
    const stub = cy.stub();
    cy.on('window:alert', stub);
    
    cy.contains('button', 'Salvar').click();

    cy.contains(moduloTitulo).should('exist');
  });
});