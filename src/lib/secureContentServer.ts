// Server-backed secure content utility
const API_BASE = import.meta.env.VITE_API_BASE || '';

export type Permission = {
  view?: boolean;
  edit?: boolean;
  download?: boolean;
};

export type AccessKey = {
  key: string;
  name?: string;
  permissions: Permission;
  createdAt: string;
};

export async function getSection(section: string) {
  const key = getActiveKey();
  const q = key ? `?key=${encodeURIComponent(key)}` : '';
  const res = await fetch(`${API_BASE}/api/content/${encodeURIComponent(section)}${q}`, { credentials: 'include' });
  if (!res.ok) return null;
  const j = await res.json();
  return j.data;
}

export async function setSection(section: string, value: any) {
  const res = await fetch(`${API_BASE}/api/content/${encodeURIComponent(section)}`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(value) });
  return res.ok;
}

export async function listKeys(): Promise<AccessKey[]> {
  const res = await fetch(`${API_BASE}/api/keys`, { credentials: 'include' });
  if (!res.ok) return [];
  return res.json();
}

export async function createKey(permissions: Permission, name?: string) {
  const res = await fetch(`${API_BASE}/api/keys`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ permissions, name }) });
  if (!res.ok) throw new Error('Failed to create key');
  return res.json();
}

export async function revokeKey(key: string) {
  const res = await fetch(`${API_BASE}/api/keys/${encodeURIComponent(key)}`, { method: 'DELETE', credentials: 'include' });
  return res.ok;
}

export async function validateKey(key: string, permission: keyof Permission = 'view') {
  const res = await fetch(`${API_BASE}/api/validate-key`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key, permission }) });
  if (!res.ok) return false;
  const j = await res.json();
  return !!j.ok;
}

export function setActiveKey(key: string | null) {
  if (!key) {
    sessionStorage.removeItem('active_access_key');
    return;
  }
  sessionStorage.setItem('active_access_key', key);
}

export function getActiveKey(): string | null {
  return sessionStorage.getItem('active_access_key');
}

export async function isAuthorized(permission: keyof Permission = 'view') {
  const key = getActiveKey();
  if (!key) return false;
  return await validateKey(key, permission);
}

export async function getPublicPlaceholder(section: string) {
  return getSection(section);
}

export default {
  getSection,
  setSection,
  listKeys,
  createKey,
  revokeKey,
  validateKey,
  setActiveKey,
  getActiveKey,
  isAuthorized,
  getPublicPlaceholder
};
