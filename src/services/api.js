import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:57633/api',
  headers: {
    'Content-Type': 'application/json'
  }
})



api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken') 

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.request.use(
  config => {
    console.log('📤 Requisição:', config.method.toUpperCase(), config.url, config.data);
    return config;
  },
  error => {
    console.error('❌ Erro na requisição:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  response => {
    console.log('✅ Resposta recebida:', response.status, response.data);
    return response;
  },
  error => {
    if (error.response) {
      console.error('❌ Erro do servidor:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('❌ Sem resposta do servidor - Backend offline ou CORS bloqueado');
    } else {
      console.error('❌ Erro:', error.message);
    }
    return Promise.reject(error);
  }
);


export default api
