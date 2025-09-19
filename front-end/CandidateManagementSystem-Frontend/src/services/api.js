// services/api.js
import axios from 'axios';
// import api from './api';
// const api = axios.create({
//   baseURL: 'http://localhost:8081', // backend host + port
//   timeout: 10000,
// });

// attach token
// api.interceptors.request.use(cfg => {
//   const token = localStorage.getItem('token');
//   if (token) cfg.headers['Authorization'] = `Bearer ${token}`;
//   return cfg;
// }, err => Promise.reject(err));


const api = axios.create({
  baseURL: 'http://localhost:8081', // backend base URL
  timeout: 10000,
});

// Attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


// handle 401 globally
// api.interceptors.response.use(res => res, err => {
//   if (err.response && err.response.status === 401) {
//     localStorage.removeItem('token');
//     localStorage.removeItem('role');
//     localStorage.removeItem('email');
//     window.location.href = '/login';
//   }
//   return Promise.reject(err);
// });

export default api;
