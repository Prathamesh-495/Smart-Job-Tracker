import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api/jobs' });

export const getAllJobs = () => API.get('');
export const getJobById = (id) => API.get(`/${id}`);
export const getJobsByStatus = (status) => API.get(`/status/${status}`);
export const createJob = (job) => API.post('', job);
export const updateJob = (id, job) => API.put(`/${id}`, job);
export const deleteJob = (id) => API.delete(`/${id}`);
