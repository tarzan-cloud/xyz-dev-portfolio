const API_BASE = import.meta.env.VITE_API_BASE || '';

export async function isPasswordSet(): Promise<boolean> {
  const res = await fetch(`${API_BASE}/api/admin/password-set`, { credentials: 'include' });
  const j = await res.json();
  return !!j.set;
}

export async function login(password: string) {
  const res = await fetch(`${API_BASE}/api/admin/login`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password }) });
  const j = await res.json();
  return j.ok === true;
}

export async function logout() {
  await fetch(`${API_BASE}/api/admin/logout`, { method: 'POST', credentials: 'include' });
}

export async function isLoggedIn() {
  const res = await fetch(`${API_BASE}/api/admin/status`, { credentials: 'include' });
  if (!res.ok) return false;
  const j = await res.json();
  return !!j.loggedIn;
}

export async function changePassword(current: string | null, next: string) {
  const res = await fetch(`${API_BASE}/api/admin/change-password`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ current, next }) });
  const j = await res.json();
  return j.ok === true;
}

export default { isPasswordSet, login, logout, isLoggedIn, changePassword };
