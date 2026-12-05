import { getUser, getGuestId, getToken } from '../utils/storage.js';
import { apiRequest } from '../services/api.js';

export function initAccountPages() {
  const guest = getGuestId();
  const guestDisplay = document.getElementById('guest-id-display');
  if (guestDisplay) guestDisplay.textContent = guest;
  const user = getUser();
  const name = document.getElementById('profile-name');
  const email = document.getElementById('profile-email');
  const uid = document.getElementById('profile-uid');
  if (name && user) name.textContent = user.name || 'SMMARIA user';
  if (email && user) email.textContent = user.email || '';
  if (uid && user) uid.textContent = user.uid || user.id || 'Authenticated';
  const body = document.getElementById('history-table-body');
  if (body && getToken()) loadHistory(body);
  const activity = document.getElementById('dashboard-activity');
  if (activity && getToken()) loadDashboard(activity);
}
async function loadHistory(body) {
  try {
    const data = await apiRequest('/users/me/activity');
    const rows = data.activities || [];
    body.innerHTML = rows.length ? rows.map(row => `<tr><td>${safe(row.title || 'Media')}</td><td>${safe(row.platform || '—')}</td><td>${safe(row.mediaType || '—')}</td><td>${safe(row.createdAt || '—')}</td><td><span class="status-pill">${safe(row.status || 'Recorded')}</span></td></tr>`).join('') : '<tr><td colspan="5" class="table-empty">No activity yet.</td></tr>';
  } catch { body.innerHTML = '<tr><td colspan="5" class="table-empty">Could not load history. Check backend configuration.</td></tr>'; }
}
async function loadDashboard(target) {
  try {
    const data = await apiRequest('/users/me/activity');
    const rows = data.activities || [];
    document.getElementById('stat-total').textContent = rows.length;
    document.getElementById('stat-videos').textContent = rows.filter(x => x.mediaType === 'video').length;
    document.getElementById('stat-images').textContent = rows.filter(x => x.mediaType === 'image').length;
    target.textContent = rows.length ? `${rows.length} activities found. Open Download history to view details.` : 'No activity yet.';
  } catch { target.textContent = 'Could not load activity. Check backend configuration.'; }
}
function safe(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
