import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function getErrorMessage(error) {
  return error?.response?.data?.message || error?.message || '请求失败';
}

export const portfolioApi = {
  async getSkills() {
    const { data } = await api.get('/skills');
    return data.list;
  },
  async getProjects() {
    const { data } = await api.get('/projects');
    return data.list;
  },
  async getArticles(params = {}) {
    const { data } = await api.get('/articles', { params });
    return data;
  },
  async getCategories() {
    const { data } = await api.get('/categories');
    return data.list;
  },
  async getArticle(id) {
    const { data } = await api.get(`/articles/${id}`);
    return data.article;
  },
  async sendContactMessage(payload) {
    const { data } = await api.post('/contact', payload);
    return data;
  },
  async login(payload) {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },
  async me() {
    const { data } = await api.get('/auth/me');
    return data.user;
  },
  async getAdminArticles() {
    const { data } = await api.get('/admin/articles');
    return data.list;
  },
  async getAdminArticle(id) {
    const { data } = await api.get(`/admin/articles/${id}`);
    return data.article;
  },
  async createArticle(payload) {
    const { data } = await api.post('/admin/articles', payload);
    return data;
  },
  async updateArticle(id, payload) {
    const { data } = await api.put(`/admin/articles/${id}`, payload);
    return data;
  },
  async deleteArticle(id) {
    const { data } = await api.delete(`/admin/articles/${id}`);
    return data;
  },
  async getAdminCategories() {
    const { data } = await api.get('/admin/categories');
    return data.list;
  },
  async createCategory(payload) {
    const { data } = await api.post('/admin/categories', payload);
    return data;
  },
  async updateCategory(id, payload) {
    const { data } = await api.put(`/admin/categories/${id}`, payload);
    return data;
  },
  async deleteCategory(id) {
    const { data } = await api.delete(`/admin/categories/${id}`);
    return data;
  },
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post('/admin/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
  async updateProfile(payload) {
    const { data } = await api.put('/admin/profile', payload);
    return data;
  },
};
