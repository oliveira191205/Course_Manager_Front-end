import api from './api' 

export default {
  /**
   * Mapeia para o [HttpGet("{id}")] no ModuleController
   */
  getModuleById(id) {
    return api.get(`/module/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] no ModuleController
   */
  createModule(moduleData) {
    return api.post('/module', moduleData)
  },

  /**
   * Mapeia para o [HttpPut("{id}")] no ModuleController
   */
  updateModule(id, moduleData) {
    return api.put(`/module/${id}`, moduleData)
  },

  /**
   * Mapeia para o [HttpDelete("{id}")] no ModuleController
   */
  deleteModule(id) {
    return api.delete(`/module/${id}`)
  },


  submitAnswers(moduleId, studentId, answers) {
    return api.post(`/module/${moduleId}/submit`, {
      ModuleId: moduleId,
      StudentId: studentId,
      Answers: answers
    });
  }
}