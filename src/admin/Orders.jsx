import { useEffect, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { Skeleton } from '../components/Skeleton';
import { useStore } from '../context/StoreContext';
import { formatDate, inr } from '../utils';
import { adminApi } from './adminApi';
import { ErrorBox, PageHead, Panel, STATUSES, StatusPill, useAdminData } from './ui';

const PAYMENT_LABEL = { card: 'Card', paypal: 'PayPal', cod: 'Cash on Delivery' };

export default function Orders() {
  const { refresh } = useOutletContext();
  const { notify } = useStore();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const status = params.get('status') || '';
  const page = Number(params.get('page')) || 1;
  const [open, setOpen] = useState(null);
  const [draft, setDraft] = useState(q);
  useEffect(() => setDraft(q), [q]);

  const query = new URLSearchParams({ ...(q && { q }), ...(status && { status }), page: String(page) });
  const { data, error, loading, reload } = useAdminData(`/orders?${query}`);

  const set = (patch) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k);
    if (!('page' in patch)) next.delete('page');
    setParams(next);
  };

  const changeStatus = async (order, value) => {
    try {
      await adminApi(`/orders/${order.id}`, { method: 'PATCH', body: { status: value } });
      notify(`${order.id} marked ${value}`);
      reload();
      refresh();
    } catch (e) {
      notify(e.message, 'error');
    }
  };

  const total = data ? Object.values(data.counts).reduce((a, b) => a + b, 0) : 0;

  return (
    <>
      <PageHead title="Orders" subtitle="Track and update every order placed in the shop">
        <form className="adm-inline-search" onSubmit={(e) => { e.preventDefault(); set({ q: draft.trim() }); }}>
          <Icon name="search" size={17} />
          <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Order ID, name or email" aria-label="Search orders" />
          {q && <button type="button" onClick={() => { setDraft(''); set({ q: '' }); }} aria-label="Clear search"><Icon name="x" size={15} /></button>}
        </form>
      </PageHead>

      <div className="adm-tabs" role="tablist">
        <button className={!status ? 'active' : ''} onClick={() => set({ status: '' })}>All <small>{data ? total : '–'}</small></button>
        {STATUSES.map((s) => (
          <button key={s} className={status === s ? 'active' : ''} onClick={() => set({ status: s })}>
            {s} <small>{data ? data.counts[s] : '–'}</small>
          </button>
        ))}
      </div>

      <Panel>
        {error && !data ? (
          <ErrorBox error={error} onRetry={reload} />
        ) : (
          <div className={`adm-table-wrap ${loading && data ? 'is-loading' : ''}`}>
            <table className="adm-table">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Items</th><th>Amount</th><th>Payment</th><th>Date</th><th>Status</th></tr>
              </thead>
              <tbody>
                {!data ? (
                  [0, 1, 2, 3, 4, 5].map((i) => <tr key={i}><td colSpan={7}><Skeleton h={22} /></td></tr>)
                ) : !data.items.length ? (
                  <tr><td colSpan={7} className="adm-empty">No orders found.</td></tr>
                ) : (
                  data.items.map((o) => (
                    <FragmentRow key={o.id} o={o} open={open === o.id} onToggle={() => setOpen(open === o.id ? null : o.id)} onStatus={changeStatus} />
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
        {data && data.pages > 1 && (
          <div className="adm-pager">
            <span>Page {data.page} of {data.pages} · {data.total} orders</span>
            <button className="btn btn-outline-dark btn-sm" disabled={page <= 1} onClick={() => set({ page: String(page - 1) })}><Icon name="arrowLeft" size={14} /> Prev</button>
            <button className="btn btn-outline-dark btn-sm" disabled={page >= data.pages} onClick={() => set({ page: String(page + 1) })}>Next <Icon name="arrowRight" size={14} /></button>
          </div>
        )}
      </Panel>
    </>
  );
}

function FragmentRow({ o, open, onToggle, onStatus }) {
  const count = o.items.reduce((s, i) => s + i.qty, 0);
  return (
    <>
      <tr className="clickable" onClick={onToggle}>
        <td className="strong nowrap">
          <Icon name={open ? 'chevronDown' : 'chevronRight'} size={14} /> #{o.id}
        </td>
        <td>{o.customer.name}<small className="adm-sub">{o.customer.email}</small></td>
        <td>{count} {count === 1 ? 'item' : 'items'}</td>
        <td className="strong">{inr(o.amount)}</td>
        <td>{PAYMENT_LABEL[o.payment] || o.payment}</td>
        <td className="nowrap">{formatDate(o.createdAt)}</td>
        <td onClick={(e) => e.stopPropagation()}>
          <select className={`adm-status-select ${o.status.toLowerCase()}`} value={o.status} onChange={(e) => onStatus(o, e.target.value)} aria-label={`Status of ${o.id}`}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </td>
      </tr>
      {open && (
        <tr className="adm-detail">
          <td colSpan={7}>
            <div className="adm-detail-grid">
              <div>
                <h4>Items</h4>
                {o.items.map((it) => (
                  <p key={it.id}>{it.name} × {it.qty}<span>{inr(it.price * it.qty)}</span></p>
                ))}
                <p className="muted">Shipping<span>{o.shipping ? inr(o.shipping) : 'Free'}</span></p>
              </div>
              <div>
                <h4>Deliver to</h4>
                {o.address ? (
                  <p className="muted">{o.address.name}<br />{o.address.line}, {o.address.city}<br />{o.address.phone}</p>
                ) : (
                  <p className="muted">No address provided</p>
                )}
                <p><StatusPill status={o.status} /></p>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
