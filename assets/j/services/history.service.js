import { apiRequest } from './api.js';
export const getActivity = () => apiRequest('/users/me/activity');
