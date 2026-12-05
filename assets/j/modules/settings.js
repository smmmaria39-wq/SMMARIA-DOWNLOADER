import { STORAGE_KEYS } from '../config/constants.js';
export function initSettings() {
  const select = document.getElementById('theme-select');
  if (!select) return;
  const saved = localStorage.getItem(STORAGE_KEYS.theme) || 'dark';
  select.value = saved;
  applyTheme(saved);
  select.addEventListener('change', () => {
    localStorage.setItem(STORAGE_KEYS.theme, select.value);
    applyTheme(select.value);
  });
}
function applyTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
}
