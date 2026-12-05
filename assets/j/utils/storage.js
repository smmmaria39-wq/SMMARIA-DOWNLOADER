import { STORAGE_KEYS } from '../config/constants.js';
export const getToken = () => localStorage.getItem(STORAGE_KEYS.token);
export const setAuth = (token, user) => {
  localStorage.setItem(STORAGE_KEYS.token, token);
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user || {}));
};
export const clearAuth = () => {
  localStorage.removeItem(STORAGE_KEYS.token);
  localStorage.removeItem(STORAGE_KEYS.user);
};
export const getUser = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.user) || 'null'); }
  catch { return null; }
};
export function getGuestId() {
  let id = localStorage.getItem(STORAGE_KEYS.guestId);
  if (!id) {
    // This is a provisional browser-side ID only. Production backend must issue and
    // validate unique six-digit guest IDs before storing any activity.
    id = String(Math.floor(100000 + Math.random() * 900000));
    localStorage.setItem(STORAGE_KEYS.guestId, id);
  }
  return id;
}
