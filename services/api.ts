import axios from 'axios';
import { getToken } from '../utils/storage';

const API_BASE_URL = 'http://10.241.183.92:5001/api'; // CHANGE THIS!

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;