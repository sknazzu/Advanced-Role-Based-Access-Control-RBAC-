//  import axios from "axios";

// //  import api from './api';
// const REST_API_BASE_URL = "http://localhost:8081/api/jobs";

// export const listJobs = () => axios.get(REST_API_BASE_URL);

// export const createJob = (job) => axios.post(REST_API_BASE_URL, job);

// export const getJob = (jobId) => axios.get(`${REST_API_BASE_URL}/${jobId}`);

// export const updateJob = (jobId, job) =>
//   axios.put(`${REST_API_BASE_URL}/${jobId}`, job);

// export const deleteJob = (jobId) =>
//   axios.delete(`${REST_API_BASE_URL}/${jobId}`);

// export const getApplicants = (jobId) =>
//   axios.get(`${REST_API_BASE_URL}/${jobId}/applicants`);

// export const applyToJob = (jobId, body) =>
//   axios.post(`${REST_API_BASE_URL}/${jobId}/apply`, body);

// services/JobService.js
import api from './api';

export const listJobs = () => api.get('/api/jobs');
export const createJob = (job) => api.post('/api/jobs', job);
export const getJob = (jobId) => api.get(`/api/jobs/${jobId}`);
export const updateJob = (jobId, job) => api.put(`/api/jobs/${jobId}`, job);
export const deleteJob = (jobId) => api.delete(`/api/jobs/${jobId}`);
export const getApplicants = (jobId) => api.get(`/api/jobs/${jobId}/applicants`);
export const applyToJob = (jobId, body) => api.post(`/api/jobs/${jobId}/apply`, body);
