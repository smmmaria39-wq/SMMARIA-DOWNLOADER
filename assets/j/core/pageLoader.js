// Shared page initialization lives in app.js. This module is reserved for future lazy-loaded views.
export function markPageReady() { document.documentElement.dataset.appReady = 'true'; }
