// Reserved for optional client-side navigation if the project later adopts an SPA router.
export function currentPage() { return document.body.dataset.page || 'unknown'; }
