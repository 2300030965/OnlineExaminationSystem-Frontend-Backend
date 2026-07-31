import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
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

// Auth Services
export const authService = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),

  register: (userData) =>
    api.post('/auth/register', userData),

  forgotPassword: (email) =>
    api.post('/auth/forgot-password', { email }),

  resetPassword: (token, newPassword) =>
    api.post('/auth/reset-password', { token, newPassword }),

  getCurrentUser: () =>
    api.get('/auth/me'),
};

// Student Services
export const studentService = {
  getExams: () =>
    api.get('/student/exams/available'),

  getExamById: (id) =>
    api.get(`/exams/${id}`),

  getExamQuestions: (examId) =>
    api.get(`/student/exams/${examId}/questions`),

  submitExam: (examId, answers) =>
    api.post(`/student/exams/${examId}/submit`, { answers }),

  getResults: () =>
    api.get('/student/results'),

  getResultById: (id) =>
    api.get(`/student/results/${id}`),

  getProfile: () =>
    api.get('/student/profile'),

  updateProfile: (data) =>
    api.put('/student/profile', data),

  changePassword: (currentPassword, newPassword) =>
    api.post('/student/profile/change-password', { currentPassword, newPassword }),
};

// Admin Services
export const adminService = {
  // Student Management
  getStudents: (page = 1, limit = 10) =>
    api.get(`/admin/students`),

  getStudentById: (id) =>
    api.get(`/admin/students/${id}`),

  searchStudents: (searchTerm) =>
    api.get(`/admin/students/search?searchTerm=${searchTerm}`),

  updateStudent: (id, userData) =>
    api.put(`/admin/students/${id}`, userData),

  deactivateStudent: (id) =>
    api.put(`/admin/students/${id}/deactivate`),

  activateStudent: (id) =>
    api.put(`/admin/students/${id}/activate`),

  // Exam Management
  getExams: () =>
    api.get('/admin/exams'),

  getExamById: (id) =>
    api.get(`/exams/${id}`),

  createExam: (examData) =>
    api.post('/exams', examData),

  updateExam: (id, examData) =>
    api.put(`/exams/${id}`, examData),

  deleteExam: (id) =>
    api.delete(`/exams/${id}`),

  publishExam: (id) =>
    api.put(`/exams/${id}/publish`),

  unpublishExam: (id) =>
    api.put(`/exams/${id}/unpublish`),

  // Question Management
  getExamQuestions: (examId) =>
    api.get(`/questions/exam/${examId}`),

  addQuestion: (examId, questionData) =>
    api.post(`/questions`, { ...questionData, examId }),

  updateQuestion: (questionId, questionData) =>
    api.put(`/questions/${questionId}`, questionData),

  deleteQuestion: (questionId) =>
    api.delete(`/questions/${questionId}`),

  // Results
  getExamResults: (examId) =>
    api.get(`/results/exam/${examId}`),
};
