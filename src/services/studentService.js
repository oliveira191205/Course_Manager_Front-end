import api from './api'

export default {
  /**
   * Mapeia para o [HttpGet] GetAll() no StudentController
   */
  getStudents() {
    return api.get('/student')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no StudentController
   */
  getStudentById(id) {
    return api.get(`/student/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Add() no StudentController
   */
  addStudent(studentData) {
    return api.post('/student', studentData)
  },

  /**
   * Mapeia para o [HttpPut] Update() no StudentController
   */
  updateStudent(id, studentData) {
    return api.put(`/student/${id}`, studentData)
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no StudentController
   */
  deleteStudent(id) {
    return api.delete(`/student/${id}`)
  }

}