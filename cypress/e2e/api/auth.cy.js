describe('API - Autenticação (Login)', () => {
  const API_URL = 'http://localhost:57633/api';

  it('Deve realizar login com sucesso (Aluno) - Status 200', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/auth/login`,
      body: {
        email: 'alunoteste@email.com', 
        password: 'senha'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('type', 'student');
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('name');
    });
  });

  it('Deve rejeitar login com senha incorreta - Status 401', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/auth/login`,
      failOnStatusCode: false, 
      body: {
        email: 'aluno@teste.com',
        password: 'senha_errada_123'
      }
    }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body).to.include('Credenciais Inválidas');
    });
  });

  it('Deve rejeitar login de usuário inexistente - Status 401', () => {
    cy.request({
      method: 'POST',
      url: `${API_URL}/auth/login`,
      failOnStatusCode: false,
      body: {
        email: 'naoexiste@email.com',
        password: '123'
      }
    }).then((response) => {
      expect(response.status).to.eq(401);
    });
  });
});