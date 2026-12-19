import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const fetchLogs = async (params = {}) => {
  const response = await API.get('/logs', { params });
  return response.data;
};

export const uploadLogs = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await API.post('/logs/upload', formData);

  return response.data;
};

export default API;