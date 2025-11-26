import api from './api'

export default {

  /**
   * Mapeia para o [HttpGet] GetAll() no ContentController
   */
  getContents() {
    return api.get('/content')
  },

  /**
   * Mapeia para o [HttpGet] GetById() no ContentController
   */
  getContentsById(id) {
    return api.get(`/content/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Create() no ContentController
   */
  createContent(contentData) {
    return api.post('/content', contentData)
  },

  /**
   * Mapeia para o [HttpPut] Update() no ContentController
   */
  updateContent(id, contentData) {
    return api.put(`/content/${id}`, contentData)
  },

  /**
   * Mapeia para o [HttpDelete] Delete() no ContentController
   */
  deleteContent(id) {
    return api.delete(`/content/${id}`)
  }


}