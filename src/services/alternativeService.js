import api from './api'

export default {

  /**
   * Mapeia para o [HttpGet] GetAll() no AlternativeController
   */
  getAlternatives() {
    return api.get('/alternative')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no AlternativeController
   */
  getAlternativesById(id) {
    return api.get(`/alternative/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Create() no AlternativeController
   */
  createAlternative(alternativeData) {
    return api.post('/alternative', alternativeData)
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no AlternativeController
   */
  deleteAlternative(id) {
    return api.delete(`/alternative/${id}`)
  }

}