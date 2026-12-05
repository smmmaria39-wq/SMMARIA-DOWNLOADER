import { initNavigation } from './core/navigation.js';
import { initDownloader } from './modules/downloader.js';
import { initAuthForms } from './modules/auth.js';
import { initAccountPages } from './modules/account.js';
import { initSettings } from './modules/settings.js';
import { initPlatformPage } from './modules/platformPages.js';
import { showToast } from './components/toast.js';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());
  initNavigation();
  initDownloader();
  initAuthForms();
  initAccountPages();
  initSettings();
  initPlatformPage();
});

window.addEventListener('unhandledrejection', event => {
  console.error('SMMARIA frontend error:', event.reason);
  showToast('Something went wrong. Please try again.');
});
