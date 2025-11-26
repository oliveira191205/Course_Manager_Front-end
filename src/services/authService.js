import api from './api';

export default {

  login(credentials) {
    return api.post('/auth/login', credentials);
  },

  loginProfessor(credentials) {
    return api.post('/auth/login', credentials);
  },

  handleLoginSuccess(userData) {

    
    localStorage.setItem('authUser', JSON.stringify(userData));

    window.dispatchEvent(new Event('auth-change'));
  },


  logout() {
    localStorage.removeItem('authUser');
    window.dispatchEvent(new Event('auth-change'));
  },


  getUser() {
    const user = localStorage.getItem('authUser');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated() {
    return !!localStorage.getItem('authUser');
  },


  getAuthenticatedUser() {
    const user = localStorage.getItem('authUser');
    return user ? JSON.parse(user) : null;
  },


  getAuthenticatedUser() {
    const user = localStorage.getItem('authUser');
    return user ? JSON.parse(user) : null;
  }
};