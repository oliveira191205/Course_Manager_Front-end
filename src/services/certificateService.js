import api from './api'

export default {
  /**
   * Baixa o certificado PDF
   */
  async downloadCertificate(studentId, courseId) {
    return api.get(`/certificate/issue/${studentId}/${courseId}`, {
        responseType: 'blob'
    });
  }
}