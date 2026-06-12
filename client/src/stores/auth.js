import { defineStore } from 'pinia';
import { portfolioApi } from '../services/api';

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('portfolio_user') || 'null');
  } catch (error) {
    return null;
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('portfolio_token') || '',
    user: readStoredUser(),
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token),
  },
  actions: {
    async login(payload) {
      const data = await portfolioApi.login(payload);
      this.token = data.token;
      this.user = data.user;
      localStorage.setItem('portfolio_token', data.token);
      localStorage.setItem('portfolio_user', JSON.stringify(data.user));
      return data;
    },
    async loadMe() {
      if (!this.token) return null;

      try {
        this.user = await portfolioApi.me();
        localStorage.setItem('portfolio_user', JSON.stringify(this.user));
        return this.user;
      } catch (error) {
        this.logout();
        return null;
      }
    },
    logout() {
      this.token = '';
      this.user = null;
      localStorage.removeItem('portfolio_token');
      localStorage.removeItem('portfolio_user');
    },
    setUser(user) {
      this.user = user;
      localStorage.setItem('portfolio_user', JSON.stringify(user));
    },
  },
});
