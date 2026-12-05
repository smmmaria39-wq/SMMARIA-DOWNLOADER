import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '../config/config.js';
import { getToken } from '../utils/storage.js';

export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL || API_BASE_URL.includes('YOUR-BACKEND-DOMAIN')) {
    throw new Error('Backend API URL has not been configured yet.');
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    return await fetch(`${API_BASE_URL.replace(/\/$/, '')}${path}`, {
      ...options, headers, signal: controller.signal
    }).then(async response => {
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
      return data;
    });
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('The request timed out. Please try again.');
    throw error;
  } finally { clearTimeout(timer); }
}
