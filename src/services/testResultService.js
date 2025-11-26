import api from './api'

export default {
  /**
   * Mapeia para o [HttpGet] GetAll() no TestResultController
   */
  getTestResults() {
    return api.get('/testresult')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no TestResultController
   */
  getTestResultById(id) {
    return api.get(`/testresult/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Create() no TestResultController
   */
  addTestResult(testResultData) {
    return api.post('/testresult', testResultData)
  },

  /**
   * Mapeia para o [HttpPut] Update() no TestResultController
   */
  updateTestResult(id, testResultData) {
    return api.put(`/testresult/${id}`, testResultData)
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no TestResultController
   */
  deleteTestResult(id) {
    return api.delete(`/testresult/${id}`)
  }

}