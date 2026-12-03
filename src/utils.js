import { productById } from './data/products';

export const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export const discount = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

export const FREE_SHIPPING_MIN = 499;
export const shippingFor = (subtotal) => (subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : 49);

export const orderTotal = (order) => {
  const sub = order.items.reduce((s, it) => s + (productById[it.id]?.price || 0) * it.qty, 0);
  return sub + shippingFor(sub);
};
