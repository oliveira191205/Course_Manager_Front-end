describe('API - Cursos e Conteúdo', () => {
  const API_URL = 'http://localhost:57633/api';
  let cursoId;

  it('Deve listar todos os cursos - Status 200', () => {
    cy.request('GET', `${API_URL}/course`)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an('array');
        expect(response.body.length).to.be.greaterThan(0);
        
        cursoId = response.body[0].id;
      });
  });

  it('Deve buscar detalhes de um curso específico - Status 200', () => {
    expect(cursoId).to.not.be.undefined; 
    cy.request('GET', `${API_URL}/course/${cursoId}`)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('id', cursoId);
        expect(response.body).to.have.property('nome'); 
        expect(response.body).to.have.property('descricao');
      });
  });

  it('Deve listar os módulos de um curso - Status 200', () => {
    cy.request('GET', `${API_URL}/course/${cursoId}/modules`)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.an('array');
        
        if (response.body.length > 0) {
          expect(response.body[0]).to.have.property('nome');
          expect(response.body[0]).to.have.property('id');
        }
      });
  });
});