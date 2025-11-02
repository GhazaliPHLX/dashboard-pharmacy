import type { User } from '../types/auth.type';

const TOKEN_KEY = 'kusuriya_token';
const USER_KEY = 'kusuriya_user';

export const authUtils = {
  // Save token & user to localStorage
  login: (token: string, user: User) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  // Remove token & user from localStorage
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  // Get token
  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  // Get user
  getUser: (): User | null => {
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  // Check if user is logged in
  isAuthenticated: (): boolean => {
    return !!authUtils.getToken();
  },

  // Check if user is admin
  isAdmin: (): boolean => {
    const user = authUtils.getUser();
    return user?.role === 'admin';
  }
};