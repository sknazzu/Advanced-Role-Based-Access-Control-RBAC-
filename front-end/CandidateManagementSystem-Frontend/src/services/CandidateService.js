// import axios from "axios";
// import api from "./api";


// const REST_API_BASE_URL='http://localhost:8081/api/candidates';


// export const listCandidates= () => {

//     return axios.get(REST_API_BASE_URL);
// }

// export const createCandidate = (candidate) => axios.post(REST_API_BASE_URL,candidate);

// export const getCandidate=(candidateId) => axios.get(REST_API_BASE_URL + '/'+ candidateId);

// export const updateCandidate =(candidateId, candidate) => axios.put(REST_API_BASE_URL + '/'+candidateId,candidate);

// export const deleteCandidate =(candidateId) =>axios.delete(REST_API_BASE_URL + '/' +candidateId);

// services/CandidateService.js
import api from './api';

export const listCandidates = (managerEmail) => {
//   if (managerEmail) return api.get(`/api/candidates?managerEmail=${encodeURIComponent(managerEmail)}`);
  return api.get('/api/candidates');
};
export const createCandidate = (candidate) => api.post('/api/candidates', candidate);
export const getCandidate = (id) => api.get(`/api/candidates/${id}`);
export const updateCandidate = (id, candidate) => api.put(`/api/candidates/${id}`, candidate);
export const deleteCandidate = (id) => api.delete(`/api/candidates/${id}`);
