import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Tambahkan token ke setiap request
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

// Handle error response
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// API Endpoints
export const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',
};

export const MAHASISWA_ENDPOINTS = {
  REGISTER_SEMINAR: '/mahasiswa/seminar/register',
  GET_STATUS: '/mahasiswa/seminar/status',
  GET_SCHEDULE: '/mahasiswa/seminar/schedule',
  CHECKIN: '/mahasiswa/attendance/checkin',
  GET_ATTENDANCE: '/mahasiswa/attendance',
};

export const DOSEN_ENDPOINTS = {
  GET_SUBMISSIONS: '/dosen/submissions',
  APPROVE_SUBMISSION: '/dosen/submissions/approve',
  GET_SCHEDULE: '/dosen/schedule',
  GET_STUDENTS: '/dosen/students',
};

export const ADMIN_ENDPOINTS = {
  GET_USERS: '/admin/users',
  GET_SUBMISSIONS: '/admin/submissions',
  CREATE_SCHEDULE: '/admin/schedule/create',
  PUBLISH_SCHEDULE: '/admin/schedule/publish',
};