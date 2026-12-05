import { apiRequest } from './api.js';
export const getCurrentUser = () => apiRequest('/users/me');
