import axios from 'axios';

// Point frontend to backend running on port 5001
const API_URL = 'http://localhost:5001/api';

export const api = axios.create({
  baseURL: API_URL,
});

// Add auth token to requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth services
export const register = userData => api.post('/auth/register', userData);
export const login = credentials => api.post('/auth/login', credentials);

// Notice services
export const createNotice = noticeData => api.post('/notices', noticeData);
export const getNotices = () => api.get('/notices');
export const getNotice = id => api.get(`/notices/${id}`);
export const updateNotice = (id, noticeData) =>
  api.put(`/notices/${id}`, noticeData);
export const deleteNotice = id => api.delete(`/notices/${id}`);
