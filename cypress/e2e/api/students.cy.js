describe('API - Estudantes (Cadastro)', () => {
  const API_URL = 'http://localhost:57633/api';
  
  const timestamp = Date.now();
  const novoAluno = {
    name: `Aluno Cypress ${timestamp}`,
    email: `cypress_${timestamp}@teste.com`,
    cpf: timestamp.toString().slice(0, 11),
    password: '123'
  };

  it('Deve cadastrar um novo estudante com sucesso - Status 201', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/student`,
      body: novoAluno
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('id');
      expect(response.body.email).to.eq(novoAluno.email);
    });
  });

  it('Não deve permitir cadastro com e-mail duplicado - Status 400/500', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/student`,
      failOnStatusCode: false,
      body: novoAluno
    }).then((response) => {
      expect(response.status).to.be.oneOf([400, 500]);
      
      if (response.body.message) {
        expect(response.body.message).to.include('uso');
      }
    });
  });

  it('Não deve permitir cadastro com campos vazios - Status 400', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/student`,
      failOnStatusCode: false,
      body: {
        name: '',
        email: '',
        password: ''
      }
    }).then((response) => {
      expect(response.status).to.eq(400);
    });
  });
});