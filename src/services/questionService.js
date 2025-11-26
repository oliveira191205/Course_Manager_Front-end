import api from './api'

export default {

  /**
   * Mapeia para o [HttpGet] GetAll() no QuestionController
   */
  getQuestions() {
    return api.get('/question')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no QuestionController
   */
  getQuestionById(id) {
    return api.get(`/question/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Add() no QuestionController
   */
  addQuestion(questionData) {
    return api.post('/question', questionData)
  },

  /**
   * Mapeia para o [HttpPut] Update() no QuestionController
   */
  updateQuestion(id, questionData) {
    return api.put(`/question/${id}`, questionData)
  },

  /**
   * Rota Backend: GET /api/module/{moduleId}/questions
   */
  getQuestionsByModuleId(moduleId) {
    return api.get(`/module/${moduleId}/questions`);
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no QuestionController
   */
  deleteQuestion(id) {
    return api.delete(`/question/${id}`)
  }


}