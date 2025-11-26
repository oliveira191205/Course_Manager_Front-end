import api from './api'

export default {

  /**
   * Mapeia para o [HttpGet] GetAll() no ProfessorController
   */
  getProfessors() {
    return api.get('/professor')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no ProfessorController
   */
  getProfessorsById(id) {
    return api.get(`/professor/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Create() no ProfessorController
   */
  createProfessor(professorData) {
    return api.post('/professor', professorData)
  },

  /**
   * Mapeia para o [HttpPut] Update() no ProfessorController
   */
  updateProfessor(id, professorData) {
    return api.put(`/professor/${id}`, professorData)
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no ProfessorController
   */
  deleteProfessor(id) {
    return api.delete(`/professor/${id}`)
  },

  /**
   * Endpoint depende do backend (ajuste se necessário)
   */
  login(credentials) {
    return api.post('/auth/professor/login', credentials)
  },

  /**
   * usado em InstrutorView.vue → registrarProfessor()
   */
  addProfessor(professorData) {
    return this.createProfessor(professorData)
  },

  /**
   * Mapeia para o [HttpGet("{professorId}/courses")] no ProfessorController
   */
  getCoursesForProfessor(professorId) {
    return api.get(`/professor/${professorId}/courses`);
  }
}