// Fake API layer — simulates network latency so skeleton loaders are visible.
import { products, categories, priceRanges, user } from './data/products';

export const wait = (ms = 800) => new Promise((r) => setTimeout(r, ms + Math.random() * 400));

export async function fetchCategories() {
  await wait(600);
  return categories.map((c) => ({ ...c, count: products.filter((p) => p.category === c.slug).length }));
}

export async function fetchProducts({ category = 'all', ranges = [], sort = 'default', q = '' } = {}) {
  await wait();
  let list = [...products];
  if (category !== 'all') list = list.filter((p) => p.category === category);
  if (q) {
    const s = q.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(s) || p.short.toLowerCase().includes(s));
  }
  if (ranges.length) {
    const active = priceRanges.filter((r) => ranges.includes(r.id));
    list = list.filter((p) => active.some((r) => p.price >= r.min && p.price <= r.max));
  }
  const sorters = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    popular: (a, b) => b.reviews - a.reviews,
  };
  if (sorters[sort]) list.sort(sorters[sort]);
  return list;
}

export async function fetchProduct(id) {
  await wait();
  const product = products.find((p) => p.id === Number(id));
  if (!product) throw new Error('Product not found');
  const related = products.filter((p) => p.category === product.category && p.id !== product.id);
  const fill = products.filter((p) => p.category !== product.category);
  return { product, related: [...related, ...fill].slice(0, 4) };
}

export async function fetchUser() {
  await wait(700);
  return user;
}

// Real backend (server/). Throws an Error carrying the server's message.
export async function request(path, { method = 'GET', body, token } = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Please try again.');
  }
  const data = res.headers.get('content-type')?.includes('json') ? await res.json() : null;
  if (!res.ok) {
    const err = new Error(data?.error || 'Something went wrong');
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function delay(data, ms = 600) {
  await wait(ms);
  return data;
}
