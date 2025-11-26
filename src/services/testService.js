import api from './api'

export default {
  /**
   * Mapeia para o [HttpGet] GetAll() no TestController
   */
  getTests() {
    return api.get('/test')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no TestController
   */
  getTestById(id) {
    return api.get(`/test/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Create() no TestController
   */
  createTest(testData) {
    return api.post('/test', testData)
  },

  /**
   * Mapeia para o [HttpPut] Update() no TestController
   */
  updateTest(id, testData) {
    return api.put(`/test/${id}`, testData)
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no TestController
   */
  deleteTest(id) {
    return api.delete(`/test/${id}`)
  }

}