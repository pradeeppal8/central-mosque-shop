import express from 'express';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, nextId, nextOrderId, save } from './db.js';
import { hashPassword, newToken, verifyPassword } from './auth.js';
import { badges, dashboard, unitsSold } from './stats.js';
import { shippingFor } from './seed.js';

const PORT = Number(process.env.PORT) || 5055;
const ADMIN = {
  name: process.env.ADMIN_NAME || 'Admin',
  email: process.env.ADMIN_EMAIL || 'admin@centralmosque.org',
  password: process.env.ADMIN_PASSWORD || 'admin123',
};
const STATUSES = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];
// Customer-facing pages the admin can switch off (Settings → Module Access). Labels live in src/modules.js.
const MODULES = ['splash', 'home', 'shop', 'product', 'cart', 'checkout', 'orders', 'account', 'about'];
const modules = () => Object.fromEntries(MODULES.map((k) => [k, db.modules?.[k] !== false]));

const app = express();
app.use(express.json());

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const wrap = (fn) => (req, res, next) => {
  try {
    const out = fn(req, res);
    if (out !== undefined) res.json(out);
  } catch (e) {
    next(e);
  }
};

function startSession(role, id) {
  const token = newToken();
  db.sessions[token] = { role, id, createdAt: new Date().toISOString() };
  save();
  return token;
}

const requireRole = (role) => (req, res, next) => {
  const token = req.get('authorization')?.replace(/^Bearer\s+/i, '');
  const session = token && db.sessions[token];
  if (!session || session.role !== role) return next(new HttpError(401, 'Please log in again'));
  req.session = session;
  req.token = token;
  next();
};

const publicCustomer = (c) => ({ id: c.id, name: c.name, email: c.email });
const notify = (type, text, link) => {
  db.notifications.push({ id: nextId(db.notifications), type, text, link, read: false, createdAt: new Date().toISOString() });
};

/* ---------------- Shop: customer auth & orders ---------------- */

app.get('/api/modules', wrap(() => modules()));

/* ---------------- Public: donation pledges (Donate page) ---------------- */
// Records a pledge (amount + donor details). No card payment is taken here — the donor is shown
// how to pay, and the masjid team can follow up from the admin notifications.

app.post('/api/donations', wrap((req) => {
  const clean = (v, max) => String(v ?? '').trim().slice(0, max);
  const amount = Math.round(Number(req.body.amount) * 100) / 100;
  const cause = clean(req.body.cause, 120) || 'General donation';
  const firstName = clean(req.body.firstName, 60);
  const lastName = clean(req.body.lastName, 60);
  const email = clean(req.body.email, 120).toLowerCase();
  if (!Number.isFinite(amount) || amount < 1 || amount > 100000) throw new HttpError(400, 'Please choose or enter a valid amount');
  if (firstName.length < 1 || lastName.length < 1) throw new HttpError(400, 'Please enter your first and last name');
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new HttpError(400, 'Please enter a valid email address');

  const paymentMethod = clean(req.body.paymentMethod, 40) || 'Bank transfer';

  db.donations ||= [];
  const donation = {
    id: nextId(db.donations), amount, cause, firstName, lastName, email, paymentMethod,
    status: 'Pledged', createdAt: new Date().toISOString(),
  };
  db.donations.push(donation);
  notify('donation', `New donation pledge: ${amount} from ${firstName} ${lastName} (${cause})`, '/admin/notifications');
  save();
  return { ok: true, ...publicDonation(donation) };
}));

/* ---------------- Public: event bookings ---------------- */
// Records a booking request. No payment is taken; the masjid team confirms by email/phone.

app.post('/api/events/:slug/bookings', wrap((req) => {
  if (!/^[a-z0-9-]{1,80}$/.test(req.params.slug)) throw new HttpError(404, 'Event not found');
  const clean = (v, max) => String(v ?? '').trim().slice(0, max);
  const name = clean(req.body.name, 80);
  const phone = clean(req.body.phone, 30);
  const email = clean(req.body.email, 120).toLowerCase();
  const comment = clean(req.body.comment, 1000);
  const spaces = Math.floor(Number(req.body.spaces));
  if (name.length < 2) throw new HttpError(400, 'Please enter your name');
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new HttpError(400, 'Please enter a valid email address');
  if (!Number.isInteger(spaces) || spaces < 1 || spaces > 10) throw new HttpError(400, 'Please choose 1 to 10 spaces');
  if (req.body.consent !== true) throw new HttpError(400, 'Please agree to us storing your details for this booking');

  db.bookings ||= [];
  const booking = {
    id: nextId(db.bookings), event: req.params.slug, name, phone, email, comment, spaces,
    status: 'Requested', createdAt: new Date().toISOString(),
  };
  db.bookings.push(booking);
  notify('booking', `New booking: ${spaces} space(s) for "${req.params.slug}" from ${name}`, '/admin/notifications');
  save();
  return { ok: true, id: booking.id, spaces };
}));

/* ---------------- Public: campaign comments ---------------- */
// Comments appear straight away. The commenter's email is stored for the masjid team but never
// sent back to the browser. (If spam becomes a problem, add an `approved` flag + admin review.)

const SLUG_RE = /^[a-z0-9-]{1,80}$/;
const publicComment = (c) => ({ id: c.id, name: c.name, subject: c.subject, message: c.message, date: c.createdAt });

app.get('/api/campaigns/:slug/comments', wrap((req) => {
  if (!SLUG_RE.test(req.params.slug)) throw new HttpError(404, 'Campaign not found');
  return (db.comments || []).filter((c) => c.campaign === req.params.slug).map(publicComment);
}));

app.post('/api/campaigns/:slug/comments', wrap((req) => {
  if (!SLUG_RE.test(req.params.slug)) throw new HttpError(404, 'Campaign not found');
  const clean = (v, max) => String(v ?? '').trim().slice(0, max);
  const name = clean(req.body.name, 80);
  const email = clean(req.body.email, 120).toLowerCase();
  const subject = clean(req.body.subject, 120);
  const message = clean(req.body.message, 2000);
  if (name.length < 2) throw new HttpError(400, 'Please enter your name');
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new HttpError(400, 'Please enter a valid email address');
  if (!subject) throw new HttpError(400, 'Please enter a subject');
  if (message.length < 3) throw new HttpError(400, 'Please write your comment');

  db.comments ||= [];
  const comment = { id: nextId(db.comments), campaign: req.params.slug, name, email, subject, message, createdAt: new Date().toISOString() };
  db.comments.push(comment);
  notify('comment', `New comment from ${name} on campaign "${req.params.slug}"`, '/admin/notifications');
  save();
  return publicComment(comment);
}));

// Total pledged per cause/campaign (no personal data) — used for the campaign progress bars.
app.get('/api/campaign-totals', wrap(() => {
  const totals = {};
  for (const d of db.donations || []) totals[d.cause] = Math.round(((totals[d.cause] || 0) + d.amount) * 100) / 100;
  return totals;
}));

// Receipt data for the success page — deliberately WITHOUT the donor's name or email.
const publicDonation = (d) => ({ id: d.id, amount: d.amount, cause: d.cause, paymentMethod: d.paymentMethod, status: d.status, date: d.createdAt });

app.get('/api/donations/:id', wrap((req) => {
  const d = (db.donations || []).find((x) => x.id === Number(req.params.id));
  if (!d) throw new HttpError(404, 'Donation not found');
  return publicDonation(d);
}));

/* ---------------- Public: enquiry form (home page) ---------------- */

const ENQUIRY_TYPES = ['General question', 'Hajj & Umrah', 'Zakat & donations', 'Classes & events', 'Nikah & services', 'Shop & orders'];

app.post('/api/enquiries', wrap((req) => {
  const clean = (v, max) => String(v ?? '').trim().slice(0, max);
  const name = clean(req.body.name, 80);
  const email = clean(req.body.email, 120).toLowerCase();
  const phone = clean(req.body.phone, 30);
  const type = ENQUIRY_TYPES.includes(req.body.type) ? req.body.type : 'General question';
  const message = clean(req.body.message, 2000);
  if (name.length < 2) throw new HttpError(400, 'Please enter your name');
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new HttpError(400, 'Please enter a valid email address');
  if (message.length < 5) throw new HttpError(400, 'Please write your question');

  db.enquiries ||= [];
  const enquiry = {
    id: nextId(db.enquiries), name, email, phone, type, message,
    joinContactList: req.body.joinContactList === true, createdAt: new Date().toISOString(),
  };
  db.enquiries.push(enquiry);
  notify('enquiry', `New enquiry from ${name} (${type})`, '/admin/notifications');
  save();
  return { ok: true, id: enquiry.id };
}));

app.post('/api/auth/register', wrap((req) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || password.length < 6) throw new HttpError(400, 'Please fill in all fields correctly');
  if (db.customers.some((c) => c.email === email)) throw new HttpError(409, 'An account with this email already exists');

  const customer = { id: nextId(db.customers), name, email, password: hashPassword(password), createdAt: new Date().toISOString() };
  db.customers.push(customer);
  notify('customer', `New customer ${name} signed up`, '/admin/customers');
  return { user: publicCustomer(customer), token: startSession('customer', customer.id) };
}));

app.post('/api/auth/login', wrap((req) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const customer = db.customers.find((c) => c.email === email);
  if (!customer || !verifyPassword(String(req.body.password || ''), customer.password)) throw new HttpError(401, 'Incorrect email or password');
  return { user: publicCustomer(customer), token: startSession('customer', customer.id) };
}));

app.post('/api/auth/logout', requireRole('customer'), wrap((req) => {
  delete db.sessions[req.token];
  save();
  return { ok: true };
}));

const shopOrder = (o) => ({ id: o.id, date: o.createdAt, status: o.status, items: o.items.map(({ id, qty }) => ({ id, qty })), address: o.address, payment: o.payment });

app.get('/api/orders/mine', requireRole('customer'), wrap((req) =>
  db.orders.filter((o) => o.customerId === req.session.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(shopOrder)
));

app.post('/api/orders', requireRole('customer'), wrap((req) => {
  const customer = db.customers.find((c) => c.id === req.session.id);
  if (!customer) throw new HttpError(401, 'Please log in again');
  if (!modules().checkout) throw new HttpError(403, 'Checkout is closed at the moment. Please try again later.');
  const items = (req.body.items || []).map(({ id, qty }) => {
    const p = db.products.find((x) => x.id === Number(id));
    const n = Math.floor(Number(qty));
    if (!p || !(n > 0)) throw new HttpError(400, 'Invalid cart item');
    if (p.stock < n) throw new HttpError(409, `${p.name} has only ${p.stock} left in stock`);
    return { id: p.id, name: p.name, price: p.price, qty: n };
  });
  if (!items.length) throw new HttpError(400, 'Your cart is empty');

  for (const it of items) db.products.find((p) => p.id === it.id).stock -= it.qty;
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const order = {
    id: nextOrderId(),
    customerId: customer.id,
    customer: { name: customer.name, email: customer.email },
    items,
    subtotal,
    shipping: shippingFor(subtotal),
    amount: subtotal + shippingFor(subtotal),
    status: 'Pending',
    payment: String(req.body.payment || 'card'),
    address: req.body.address || null,
    createdAt: new Date().toISOString(),
  };
  db.orders.push(order);
  notify('order', `New order ${order.id} from ${customer.name}`, `/admin/orders?q=${order.id}`);
  save();
  return shopOrder(order);
}));

/* ---------------- Admin ---------------- */

const admin = express.Router();

app.post('/api/admin/login', wrap((req) => {
  const ok = String(req.body.email || '').trim().toLowerCase() === ADMIN.email && req.body.password === ADMIN.password;
  if (!ok) throw new HttpError(401, 'Incorrect admin email or password');
  return { token: startSession('admin', 0), admin: { name: ADMIN.name, email: ADMIN.email, role: 'Super Admin' } };
}));

admin.use(requireRole('admin'));

admin.get('/me', wrap(() => ({ name: ADMIN.name, email: ADMIN.email, role: 'Super Admin', ...badges(db) })));

admin.post('/logout', wrap((req) => {
  delete db.sessions[req.token];
  save();
  return { ok: true };
}));

admin.get('/dashboard', wrap((req) => {
  const range = [7, 30, 90].includes(Number(req.query.range)) ? Number(req.query.range) : 30;
  return { ...dashboard(db, range), ...badges(db) };
}));

admin.get('/orders', wrap((req) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const status = STATUSES.includes(req.query.status) ? req.query.status : null;
  const page = Math.max(1, Number(req.query.page) || 1);
  const size = 15;
  const list = db.orders
    .filter((o) => (!status || o.status === status) && (!q || `${o.id} ${o.customer.name} ${o.customer.email}`.toLowerCase().includes(q)))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const counts = Object.fromEntries(STATUSES.map((s) => [s, db.orders.filter((o) => o.status === s).length]));
  return { items: list.slice((page - 1) * size, page * size), total: list.length, page, pages: Math.max(1, Math.ceil(list.length / size)), counts };
}));

admin.patch('/orders/:id', wrap((req) => {
  const order = db.orders.find((o) => o.id === req.params.id);
  if (!order) throw new HttpError(404, 'Order not found');
  if (!STATUSES.includes(req.body.status)) throw new HttpError(400, 'Invalid status');
  // Cancelling returns items to stock; reviving a cancelled order takes them back out.
  const wasCancelled = order.status === 'Cancelled';
  const nowCancelled = req.body.status === 'Cancelled';
  if (wasCancelled !== nowCancelled) {
    for (const it of order.items) {
      const p = db.products.find((x) => x.id === it.id);
      if (p) p.stock += nowCancelled ? it.qty : -it.qty;
    }
  }
  order.status = req.body.status;
  save();
  return order;
}));

admin.get('/products', wrap(() => {
  const sold = unitsSold(db.orders);
  return db.products.map((p) => ({ id: p.id, name: p.name, category: p.category, kind: p.kind, color: p.color, price: p.price, mrp: p.mrp, stock: p.stock, rating: p.rating, sold: sold[p.id] || 0 }));
}));

admin.patch('/products/:id', wrap((req) => {
  const p = db.products.find((x) => x.id === Number(req.params.id));
  if (!p) throw new HttpError(404, 'Product not found');
  for (const key of ['price', 'stock']) {
    if (req.body[key] === undefined) continue;
    const n = Math.floor(Number(req.body[key]));
    if (!(n >= 0)) throw new HttpError(400, `Invalid ${key}`);
    p[key] = n;
  }
  save();
  return p;
}));

admin.get('/categories', wrap(() => {
  const sold = unitsSold(db.orders);
  const map = {};
  for (const p of db.products) {
    const c = (map[p.category] ||= { slug: p.category, products: 0, sold: 0, stock: 0 });
    c.products += 1;
    c.sold += sold[p.id] || 0;
    c.stock += p.stock;
  }
  return Object.values(map);
}));

admin.get('/customers', wrap(() =>
  db.customers
    .map((c) => {
      const mine = db.orders.filter((o) => o.customerId === c.id);
      return {
        ...publicCustomer(c),
        joined: c.createdAt,
        orders: mine.length,
        spent: mine.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + o.amount, 0),
        lastOrder: mine.reduce((m, o) => (o.createdAt > m ? o.createdAt : m), null),
      };
    })
    .sort((a, b) => b.joined.localeCompare(a.joined))
));

admin.patch('/modules', wrap((req) => {
  db.modules ||= {};
  for (const k of MODULES) if (typeof req.body[k] === 'boolean') db.modules[k] = req.body[k];
  save();
  return modules();
}));

admin.get('/notifications', wrap(() => [...db.notifications].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 30)));

admin.post('/notifications/read', wrap((req) => {
  const ids = req.body.ids;
  for (const n of db.notifications) if (!ids || ids.includes(n.id)) n.read = true;
  save();
  return badges(db);
}));

admin.get('/reports/orders.csv', (req, res) => {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [['Order', 'Date', 'Customer', 'Email', 'Items', 'Amount', 'Status', 'Payment']];
  for (const o of [...db.orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt))) {
    rows.push([o.id, o.createdAt.slice(0, 10), o.customer.name, o.customer.email, o.items.map((i) => `${i.name} x${i.qty}`).join('; '), o.amount, o.status, o.payment]);
  }
  res.type('text/csv').attachment(`orders-${new Date().toISOString().slice(0, 10)}.csv`).send(rows.map((r) => r.map(esc).join(',')).join('\n'));
});

app.use('/api/admin', admin);

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// In production, serve the built React app from the same server.
const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (req, res) => res.sendFile(join(dist, 'index.html')));
}

app.use((err, req, res, next) => {
  if (!err.status) console.error(err);
  res.status(err.status || 500).json({ error: err.status ? err.message : 'Something went wrong' });
});

app.listen(PORT, () => console.log(`API ready on http://localhost:${PORT}`));
