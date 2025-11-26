describe('API - Progresso do Aluno', () => {
  const API_URL = 'http://localhost:57633/api';
  let studentId;
  let courseId;

  before(() => {
    cy.request('POST', `${API_URL}/auth/login`, {
      email: 'alunoteste@email.com',
      password: 'senha'
    }).then((res) => {
      studentId = res.body.id;
    });

    cy.request('GET', `${API_URL}/course`).then((res) => {
      courseId = res.body[0].id;
    });
  });

  it('Deve salvar o progresso do aluno - Status 200', () => {
    const novoProgresso = 50;

    cy.request({
      method: 'POST',
      url: `${API_URL}/studentcourse/update-progress`,
      body: {
        StudentId: studentId,
        CourseId: courseId,
        Progress: novoProgresso
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('Deve recuperar o progresso salvo - Status 200', () => {
    cy.request('GET', `${API_URL}/studentcourse/progress/${studentId}/${courseId}`)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('progressPercent');
        expect(response.body.progressPercent).to.be.at.least(50);
      });
  });
});