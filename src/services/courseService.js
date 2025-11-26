import api from './api'

export default {
  /**
   * Mapeia para o [HttpGet] GetAll() no CourseController
   */

  getCourses() {
    return api.get('/course')
  },

  /**
   * Mapeia para o [HttpGet("{id}")] GetById(Guid id) no CourseController
   */
  getCourseById(id) {
    return api.get(`/course/${id}`)
  },

  /**
   * Mapeia para o [HttpPost] Create(Course course) no CourseController
   */
  createCourse(courseData) {
    return api.post('/course', courseData)
  },

  /**
   * Mapeia para o [HttpPut("{id}")] Update(Guid id, Course course) no CourseController
   */
  updateCourse(id, courseData) {
    return api.put(`/course/${id}`, courseData)
  },

  /**
   * Mapeia para o [HttpDelete("{id}")] Delete(Guid id) no CourseController
   */
  deleteCourse(id) {
    return api.delete(`/course/${id}`)
  },
  
  /**
   * Mapeia para o [HttpGet("{courseId}/modules")] no CourseController
   */
  getCourseModules(courseId) {
    return api.get(`/course/${courseId}/modules`)
  }

}