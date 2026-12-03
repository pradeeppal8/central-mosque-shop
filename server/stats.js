const DAY = 86400000;
const startOfDay = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};
const time = (x) => new Date(x.createdAt).getTime();
const pct = (cur, prev) => (prev ? Math.round(((cur - prev) / prev) * 1000) / 10 : null);
const isSale = (o) => o.status !== 'Cancelled';

// Buckets `list` into one value per day over [from, from + days).
function daily(list, from, days, value) {
  const out = Array(days).fill(0);
  for (const x of list) {
    const i = Math.floor((time(x) - from) / DAY);
    if (i >= 0 && i < days) out[i] += value(x);
  }
  return out;
}

export function unitsSold(orders) {
  const sold = {};
  for (const o of orders) if (isSale(o)) for (const it of o.items) sold[it.id] = (sold[it.id] || 0) + it.qty;
  return sold;
}

export function dashboard(db, range) {
  const from = startOfDay(Date.now()) - (range - 1) * DAY;
  const prevFrom = from - range * DAY;
  const between = (list, a, b) => list.filter((x) => time(x) >= a && time(x) < b);

  const sales = db.orders.filter(isSale);
  const cur = between(sales, from, Infinity);
  const prev = between(sales, prevFrom, from);
  const revenue = (l) => l.reduce((s, o) => s + o.amount, 0);
  const units = (l) => l.reduce((s, o) => s + o.items.reduce((a, i) => a + i.qty, 0), 0);

  const dailyRevenue = daily(sales, from, range, (o) => o.amount);
  const dailyOrders = daily(db.orders, from, range, () => 1);
  const newCustomers = daily(db.customers, from, range, () => 1);
  const dailyUnits = daily(sales, from, range, (o) => o.items.reduce((a, i) => a + i.qty, 0));

  const custBefore = db.customers.filter((c) => time(c) < from).length;
  let running = custBefore;
  const customerGrowth = newCustomers.map((n) => (running += n));

  const sold = unitsSold(db.orders);
  const topProducts = db.products
    .map((p) => ({ id: p.id, name: p.name, kind: p.kind, color: p.color, sold: sold[p.id] || 0 }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4);

  const statusOrder = ['Delivered', 'Shipped', 'Pending', 'Cancelled'];
  const orderStatus = statusOrder.map((status) => ({ status, count: db.orders.filter((o) => o.status === status).length }));

  return {
    range,
    stats: {
      orders: { value: db.orders.length, change: pct(between(db.orders, from, Infinity).length, between(db.orders, prevFrom, from).length), trend: dailyOrders },
      revenue: { value: revenue(sales), change: pct(revenue(cur), revenue(prev)), trend: dailyRevenue },
      customers: {
        value: db.customers.length,
        change: pct(between(db.customers, from, Infinity).length, between(db.customers, prevFrom, from).length),
        trend: customerGrowth,
      },
      products: {
        value: db.products.length,
        lowStock: db.products.filter((p) => p.stock < 20).length,
        change: pct(units(cur), units(prev)),
        trend: dailyUnits,
      },
    },
    sales: {
      total: revenue(cur),
      change: pct(revenue(cur), revenue(prev)),
      points: dailyRevenue.map((value, i) => ({ date: new Date(from + i * DAY).toISOString(), value })),
    },
    recentOrders: [...db.orders]
      .sort((a, b) => time(b) - time(a))
      .slice(0, 5)
      .map((o) => ({ id: o.id, customer: o.customer.name, amount: o.amount, status: o.status, date: o.createdAt })),
    topProducts,
    orderStatus,
  };
}

export function badges(db) {
  return {
    pendingOrders: db.orders.filter((o) => o.status === 'Pending').length,
    unreadNotifications: db.notifications.filter((n) => !n.read).length,
  };
}
