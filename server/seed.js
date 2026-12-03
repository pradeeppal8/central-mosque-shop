// Builds the first-run database: catalogue from the shop data plus ~90 days of
// believable order history so the admin dashboard has something to show.
import { products } from '../src/data/products.js';
import { hashPassword } from './auth.js';

const DAY = 86400000;
const DAYS = 90;

const NAMES = [
  'Aamir Khan', 'Rahul Sharma', 'Sana Begum', 'Imran Ali', 'Neha Gupta', 'Ayesha Siddiqui', 'Mohammed Yusuf',
  'Fatima Shaikh', 'Zaid Ansari', 'Priya Verma', 'Bilal Qureshi', 'Hina Khan', 'Arjun Mehta', 'Nadia Hussain',
  'Omar Farooq', 'Rukhsar Bano', 'Salman Malik', 'Zoya Mirza', 'Faisal Rahman', 'Kavya Nair', 'Tariq Javed',
  'Mariam Patel', 'Adil Shah', 'Sadia Akhtar', 'Irfan Pathan', 'Noor Jahan', 'Kabir Das', 'Huda Rizvi',
  'Rehan Syed', 'Anjali Singh',
];
const CITIES = ['London, UK', 'Birmingham, UK', 'Leicester, UK', 'Manchester, UK', 'Bradford, UK', 'Luton, UK'];
const PAYMENTS = ['card', 'card', 'card', 'paypal', 'cod'];

// Deterministic PRNG so every fresh install gets the same demo data.
function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const shippingFor = (subtotal) => (subtotal === 0 || subtotal >= 499 ? 0 : 49);

export function createSeed() {
  const rand = mulberry32(42);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const now = Date.now();

  const catalogue = products.map((p) => ({ ...p, stock: 15 + Math.floor(rand() * 140) }));
  const weights = catalogue.map((p) => p.reviews);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const weightedProduct = () => {
    let r = rand() * totalWeight;
    return catalogue.find((_, i) => (r -= weights[i]) < 0) || catalogue[0];
  };

  const customers = [
    { id: 1, name: 'Pradeep Pal', email: 'pradeep@gmail.com', password: hashPassword('demo1234'), createdAt: new Date(now - 140 * DAY).toISOString() },
    ...NAMES.map((name, i) => ({
      id: i + 2,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
      password: null,
      createdAt: new Date(now - Math.floor(rand() * 120 + 2) * DAY).toISOString(),
    })),
  ];

  const orders = [];
  let seq = 10001;
  for (let d = DAYS; d >= 0; d--) {
    const count = Math.floor(rand() * 4 + 1 + (DAYS - d) / 35);
    for (let n = 0; n < count; n++) {
      const t = now - d * DAY - Math.floor(rand() * 10 * 3600000);
      const eligible = customers.filter((c) => new Date(c.createdAt).getTime() <= t);
      if (!eligible.length) continue;
      const c = pick(eligible);

      const lines = new Map();
      const lineCount = rand() < 0.6 ? 1 : rand() < 0.75 ? 2 : 3;
      for (let i = 0; i < lineCount; i++) {
        const p = weightedProduct();
        lines.set(p.id, (lines.get(p.id) || 0) + (rand() < 0.8 ? 1 : 2));
      }
      const items = [...lines].map(([id, qty]) => {
        const p = catalogue.find((x) => x.id === id);
        return { id, name: p.name, price: p.price, qty };
      });
      const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

      const age = (now - t) / DAY;
      let status;
      if (rand() < 0.04) status = 'Cancelled';
      else if (age >= 8) status = 'Delivered';
      else if (age >= 3) status = rand() < 0.7 ? 'Shipped' : 'Delivered';
      else status = rand() < 0.7 ? 'Pending' : 'Shipped';

      orders.push({
        id: `CM${seq++}`,
        customerId: c.id,
        customer: { name: c.name, email: c.email },
        items,
        subtotal,
        shipping: shippingFor(subtotal),
        amount: subtotal + shippingFor(subtotal),
        status,
        payment: pick(PAYMENTS),
        address: { name: c.name, line: `${Math.floor(rand() * 200) + 1} Mosque Street`, city: pick(CITIES), phone: '+44 20 1234 5678' },
        createdAt: new Date(t).toISOString(),
      });
    }
  }
  orders.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  orders.forEach((o, i) => (o.id = `CM${10001 + i}`));

  const notifications = orders.slice(-6).map((o, i) => ({
    id: i + 1,
    type: 'order',
    text: `New order ${o.id} from ${o.customer.name}`,
    link: `/admin/orders?q=${o.id}`,
    read: i < 1,
    createdAt: o.createdAt,
  }));

  return { products: catalogue, customers, orders, notifications, sessions: {} };
}
