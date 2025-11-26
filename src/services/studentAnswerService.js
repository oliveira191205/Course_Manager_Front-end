import api from './api'

export default {

  /**
   * Mapeia para o [HttpGet] GetAll() no StudentAnswerController
   */
  getStudentAnswers() {
    return api.get('/studentanswer')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no StudentAnswerController
   */
  getStudentAnswerById(id) {
    return api.get(`/studentanswer/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Add() no StudentAnswerController
   */
  addStudentAnswer(studentanswerData) {
    return api.post('/studentanswer', studentanswerData)
  },

  /**
   * Mapeia para o [HttpPut] Update() no StudentAnswerController
   */
  updateStudentAnswer(id, studentanswerData) {
    return api.put(`/studentanswer/${id}`, studentanswerData)
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no StudentAnswerController
   */
  deleteStudentAnswer(id) {
    return api.delete(`/studentanswer/${id}`)
  }


}