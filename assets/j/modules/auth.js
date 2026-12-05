import { apiRequest } from '../services/api.js';
import { setAuth } from '../utils/storage.js';
import { showToast } from '../components/toast.js';

export function initAuthForms() {
  bind('login-form', '/auth/login');
  bind('register-form', '/auth/register');
}
function bind(id, endpoint) {
  const form = document.getElementById(id);
  form?.addEventListener('submit', async event => {
    event.preventDefault();
    const message = form.querySelector('.form-message');
    const submit = form.querySelector('button[type="submit"]');
    const payload = Object.fromEntries(new FormData(form).entries());
    submit.disabled = true;
    if (message) { message.className = 'form-message'; message.textContent = 'Please wait…'; }
    try {
      const data = await apiRequest(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      if (!data.token) throw new Error('Backend did not return an authentication token.');
      setAuth(data.token, data.user);
      if (message) { message.classList.add('success'); message.textContent = 'Success. Redirecting…'; }
      location.href = 'dashboard.html';
    } catch (error) {
      if (message) { message.classList.add('error'); message.textContent = error.message; }
      else showToast(error.message);
    } finally { submit.disabled = false; }
  });
}
