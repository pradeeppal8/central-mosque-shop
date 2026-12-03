import { request } from '../api';

const KEY = 'cm_admin_token';

export const getToken = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const setToken = (token) => {
  try {
    if (token) localStorage.setItem(KEY, token);
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable */
  }
};

// Authenticated admin call. An expired session sends the admin back to the login page.
export async function adminApi(path, opts = {}) {
  try {
    return await request(`/admin${path}`, { ...opts, token: getToken() });
  } catch (e) {
    if (e.status === 401) {
      setToken(null);
      window.location.assign('/admin/login');
    }
    throw e;
  }
}

export async function downloadOrdersCsv() {
  const res = await fetch('/api/admin/reports/orders.csv', { headers: { Authorization: `Bearer ${getToken()}` } });
  if (!res.ok) throw new Error('Could not generate the report');
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = url;
  a.download = res.headers.get('content-disposition')?.match(/filename="?([^";]+)"?/)?.[1] || 'orders.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export const compact = (n) => (n >= 100000 ? `${+(n / 100000).toFixed(1)}L` : n >= 1000 ? `${+(n / 1000).toFixed(1)}k` : String(Math.round(n)));
export const shortDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
