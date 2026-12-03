import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import Icon from '../components/Icon';
import Mosque from '../components/Mosque';
import ProductArt from '../components/ProductArt';
import { Skeleton } from '../components/Skeleton';
import { formatDate, inr } from '../utils';
import { compact, downloadOrdersCsv, shortDate } from './adminApi';
import { AreaChart, Donut, Sparkline } from './charts';
import { ErrorBox, Panel, STATUS_COLORS, StatusPill, useAdminData } from './ui';
import { useStore } from '../context/StoreContext';

const RANGES = [
  { value: 7, label: 'Last 7 Days' },
  { value: 30, label: 'Last 30 Days' },
  { value: 90, label: 'Last 90 Days' },
];

function Change({ value }) {
  if (value == null) return <span className="adm-change flat">New</span>;
  const up = value >= 0;
  return (
    <span className={`adm-change ${up ? 'up' : 'down'}`}>
      <Icon name={up ? 'trendUp' : 'trendDown'} size={13} strokeWidth={2.4} /> {Math.abs(value)}%
    </span>
  );
}

function StatCard({ icon, label, value, change, note, trend }) {
  return (
    <div className="adm-stat">
      <span className="adm-stat-icon"><Icon name={icon} size={24} /></span>
      <div className="adm-stat-body">
        <span className="adm-stat-label">{label}</span>
        <strong className="adm-stat-value">{value}</strong>
        <span className="adm-stat-meta"><Change value={change} />{note && <small>{note}</small>}</span>
      </div>
      <Sparkline values={trend} />
    </div>
  );
}

function Welcome({ name }) {
  return (
    <section className="adm-welcome pattern-dark">
      <div className="adm-welcome-text">
        <p>Welcome to</p>
        <h1>Central Mosque</h1>
        <h2>Admin Dashboard</h2>
        <span>{name ? `Assalamu alaikum, ${name}. ` : ''}Manage your mosque shop with ease.</span>
        <Link to="/" className="btn btn-gold">View Store <Icon name="arrowRight" size={16} /></Link>
      </div>
      <div className="adm-welcome-art" aria-hidden="true">
        <svg className="adm-moon" viewBox="0 0 40 40"><path d="M27 4a16 16 0 1 0 9 26A13 13 0 0 1 27 4z" /></svg>
        <Mosque color="#cdb97c" windowColor="rgba(30,30,30,.55)" />
      </div>
    </section>
  );
}

export default function Dashboard() {
  const { me, refresh } = useOutletContext();
  const { notify } = useStore();
  const navigate = useNavigate();
  const [range, setRange] = useState(30);
  const { data, error, reload } = useAdminData(`/dashboard?range=${range}`);

  useEffect(() => {
    const t = setInterval(() => {
      reload();
      refresh();
    }, 60000);
    return () => clearInterval(t);
  }, [reload, refresh]);

  const report = () => downloadOrdersCsv().then(() => notify('Orders report downloaded')).catch((e) => notify(e.message, 'error'));

  if (error && !data) return <ErrorBox error={error} onRetry={reload} />;

  const s = data?.stats;
  const statusTotal = data?.orderStatus.reduce((a, b) => a + b.count, 0) || 0;
  const maxSold = data?.topProducts[0]?.sold || 1;

  return (
    <div className="adm-dash">
      <div className="adm-row adm-row-top">
        <Welcome name={me?.name} />
        <div className="adm-stats">
          {!s ? (
            [0, 1, 2, 3].map((i) => <Skeleton key={i} h={128} r={16} />)
          ) : (
            <>
              <StatCard icon="cart" label="Total Orders" value={s.orders.value.toLocaleString('en-IN')} change={s.orders.change} trend={s.orders.trend} />
              <StatCard icon="rupee" label="Total Revenue" value={inr(s.revenue.value)} change={s.revenue.change} trend={s.revenue.trend} />
              <StatCard icon="users" label="Total Customers" value={s.customers.value.toLocaleString('en-IN')} change={s.customers.change} trend={s.customers.trend} />
              <StatCard
                icon="box"
                label="Total Products"
                value={s.products.value}
                change={s.products.change}
                note={s.products.lowStock ? `${s.products.lowStock} low stock` : 'units sold'}
                trend={s.products.trend}
              />
            </>
          )}
        </div>
      </div>

      <div className="adm-row adm-row-mid">
        <Panel
          icon="barChart"
          title="Sales Overview"
          action={
            <select className="adm-select" value={range} onChange={(e) => setRange(Number(e.target.value))} aria-label="Date range">
              {RANGES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          }
        >
          {!data ? (
            <Skeleton h={300} r={12} />
          ) : (
            <>
              <div className="adm-hero-num">
                <strong>{inr(data.sales.total)}</strong>
                <Change value={data.sales.change} />
              </div>
              <p className="adm-hero-label">Revenue · {RANGES.find((r) => r.value === range).label.toLowerCase()} vs previous period</p>
              <AreaChart points={data.sales.points} format={inr} formatTick={(v) => compact(v)} formatDate={shortDate} />
            </>
          )}
        </Panel>

        <Panel icon="cart" title="Recent Orders" action={<Link to="/admin/orders" className="adm-link">View All <Icon name="arrowRight" size={14} /></Link>}>
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr><th>#</th><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {!data
                  ? [0, 1, 2, 3, 4].map((i) => <tr key={i}><td colSpan={6}><Skeleton h={22} /></td></tr>)
                  : data.recentOrders.map((o, i) => (
                      <tr key={o.id} className="clickable" onClick={() => navigate(`/admin/orders?q=${o.id}`)}>
                        <td>{i + 1}</td>
                        <td className="strong">#{o.id}</td>
                        <td>{o.customer}</td>
                        <td>{inr(o.amount)}</td>
                        <td><StatusPill status={o.status} /></td>
                        <td className="nowrap">{formatDate(o.date)}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <div className="adm-row adm-row-bottom">
        <Panel icon="trophy" title="Top Products" action={<Link to="/admin/products" className="adm-link">View All <Icon name="arrowRight" size={14} /></Link>}>
          <ul className="adm-top-products">
            {!data
              ? [0, 1, 2, 3].map((i) => <li key={i}><Skeleton h={48} r={10} /></li>)
              : data.topProducts.map((p) => (
                  <li key={p.id}>
                    <span className="adm-thumb"><ProductArt kind={p.kind} color={p.color} /></span>
                    <div className="grow">
                      <div className="adm-tp-row"><span>{p.name}</span><small>{p.sold} sold</small></div>
                      <span className="adm-bar"><i style={{ width: `${(p.sold / maxSold) * 100}%` }} /></span>
                    </div>
                  </li>
                ))}
          </ul>
        </Panel>

        <Panel icon="box" title="Order Status">
          {!data ? (
            <Skeleton h={180} r={12} />
          ) : (
            <div className="adm-status">
              <Donut
                data={data.orderStatus.map((d) => ({ label: d.status, value: d.count, color: STATUS_COLORS[d.status] }))}
                total={statusTotal}
                label="Total Orders"
              />
              <ul className="adm-legend">
                {data.orderStatus.map((d) => (
                  <li key={d.status}>
                    <i style={{ background: STATUS_COLORS[d.status] }} />
                    <span>{d.status}</span>
                    <strong>{statusTotal ? ((d.count / statusTotal) * 100).toFixed(1) : 0}%</strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Panel>

        <Panel icon="users" title="Quick Actions">
          <div className="adm-quick">
            <Link to="/admin/products"><Icon name="box" size={24} />Manage Products</Link>
            <Link to="/admin/orders?status=Pending"><Icon name="cart" size={24} />Pending Orders</Link>
            <Link to="/admin/customers"><Icon name="users" size={24} />View Customers</Link>
            <button onClick={report}><Icon name="barChart" size={24} />Generate Report</button>
          </div>
        </Panel>

        <section className="adm-dua pattern-dark">
          <Mosque className="adm-dua-art" color="rgba(183,167,113,.55)" windowColor="rgba(30,30,30,.6)" />
          <p>May Allah accept<br />our good deeds.</p>
          <span className="adm-dua-rule"><i /> ✦ <i /></span>
        </section>
      </div>
    </div>
  );
}
