import api from './api';

export default {
  getStudentCourses() { return api.get('/studentcourse') },
  getStudentCourseById(id) { return api.get(`/studentcourse/${id}`) },
  createStudentCourse(data) { return api.post('/studentcourse', data) },
  updateStudentCourse(id, data) { return api.put(`/studentcourse/${id}`, data) },
  deleteStudentCourse(id) { return api.delete(`/studentcourse/${id}`) },

  /**
   * Busca o progresso do aluno em um curso
   * Rota: GET /api/studentcourse/progress/{studentId}/{courseId}
   */
  getProgress(studentId, courseId) {
    return api.get(`/studentcourse/progress/${studentId}/${courseId}`);
  },

  /**
   * Atualiza o progresso do aluno (salva a porcentagem)
   * Rota: POST /api/studentcourse/update-progress
   */
  updateProgress(studentId, courseId, porcentagem) {
    const payload = {
        StudentId: studentId,
        CourseId: courseId,
        Progress: parseInt(porcentagem, 10)
    };
    return api.post(`/studentcourse/update-progress`, payload);
  }
};