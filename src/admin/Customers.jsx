import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Skeleton } from '../components/Skeleton';
import { formatDate, inr } from '../utils';
import { ErrorBox, PageHead, Panel, useAdminData } from './ui';

export default function Customers() {
  const { data, error, reload } = useAdminData('/customers');
  const [q, setQ] = useState('');
  const s = q.trim().toLowerCase();
  const list = data?.filter((c) => `${c.name} ${c.email}`.toLowerCase().includes(s));

  return (
    <>
      <PageHead title="Customers" subtitle={data ? `${data.length} registered customers` : 'Registered customers'}>
        <label className="adm-inline-search">
          <Icon name="search" size={17} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or email" aria-label="Filter customers" />
        </label>
      </PageHead>
      <Panel>
        {error && !data ? (
          <ErrorBox error={error} onRetry={reload} />
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr><th>Customer</th><th>Joined</th><th>Orders</th><th>Total Spent</th><th>Last Order</th></tr>
              </thead>
              <tbody>
                {!list
                  ? [0, 1, 2, 3, 4].map((i) => <tr key={i}><td colSpan={5}><Skeleton h={30} /></td></tr>)
                  : !list.length
                    ? <tr><td colSpan={5} className="adm-empty">No customers found.</td></tr>
                    : list.map((c) => (
                        <tr key={c.id}>
                          <td>
                            <span className="adm-prod">
                              <span className="adm-avatar sm">{c.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}</span>
                              <span>{c.name}<small className="adm-sub">{c.email}</small></span>
                            </span>
                          </td>
                          <td className="nowrap">{formatDate(c.joined)}</td>
                          <td>{c.orders ? <Link className="adm-link" to={`/admin/orders?q=${encodeURIComponent(c.email)}`}>{c.orders}</Link> : 0}</td>
                          <td className="strong">{inr(c.spent)}</td>
                          <td className="nowrap">{c.lastOrder ? formatDate(c.lastOrder) : '—'}</td>
                        </tr>
                      ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  );
}
