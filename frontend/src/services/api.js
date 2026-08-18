import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('member');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me')
};

export const memberAPI = {
  getProfile: () => api.get('/members/profile'),
  updateProfile: (data) => api.put('/members/profile', data),
  deleteProfile: () => api.delete('/members/profile')
};

export const chatAPI = {
  sendMessage: (data) => api.post('/chat', data),
  getSessions: () => api.get('/chat/sessions'),
  getSession: (id) => api.get(`/chat/sessions/${id}`),
  createSession: () => api.post('/chat/sessions'),
  deleteSession: (id) => api.delete(`/chat/sessions/${id}`)
};

export const symptomAPI = {
  assess: (data) => api.post('/symptoms/assess', data),
  getHistory: (page = 1, limit = 10) => api.get(`/symptoms/history?page=${page}&limit=${limit}`)
};

export const referralAPI = {
  create: (data) => api.post('/referrals', data),
  getAll: () => api.get('/referrals')
};

export const phcAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.district) params.append('district', filters.district);
    if (filters.mandal) params.append('mandal', filters.mandal);
    return api.get(`/phcs?${params.toString()}`);
  }
};

export const facilityAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.district) params.append('district', filters.district);
    if (filters.mandal) params.append('mandal', filters.mandal);
    if (filters.type) params.append('type', filters.type);
    const query = params.toString();
    return api.get(`/facilities${query ? `?${query}` : ''}`);
  },
  getById: (id) => api.get(`/facilities/${id}`)
};

export default api;
