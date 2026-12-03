import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import PageBanner from '../components/PageBanner';
import ProductArt from '../components/ProductArt';
import { OrderCardSkeleton, Repeat } from '../components/Skeleton';
import useAsync from '../hooks/useAsync';
import { delay } from '../api';
import { productById } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatDate, inr, orderTotal } from '../utils';

const TABS = ['All Orders', 'Pending', 'Shipped', 'Delivered'];
const TRACK = ['Pending', 'Shipped', 'Delivered'];

export default function MyOrders() {
  const { orders } = useStore();
  const [tab, setTab] = useState('All Orders');
  const [openId, setOpenId] = useState(null);
  const { loading } = useAsync(() => delay(true, 800), []);

  const list = tab === 'All Orders' ? orders : orders.filter((o) => o.status === tab);

  return (
    <>
      <PageBanner title="My Orders" crumbs={[{ label: 'My Orders' }]} compact>
        <div className="tabs-pill" role="tablist">
          {TABS.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
              {t}
              {!loading && <small>{t === 'All Orders' ? orders.length : orders.filter((o) => o.status === t).length}</small>}
            </button>
          ))}
        </div>
      </PageBanner>

      <div className="container orders-list">
        {loading ? (
          <Repeat n={3}>{(i) => <OrderCardSkeleton key={i} />}</Repeat>
        ) : list.length === 0 ? (
          <div className="card empty">
            <span className="empty-icon"><Icon name="box" size={28} /></span>
            <h3>No {tab === 'All Orders' ? '' : tab.toLowerCase()} orders</h3>
            <p>When you place an order it will appear here.</p>
            <Link to="/shop" className="btn btn-gold">Shop Now</Link>
          </div>
        ) : (
          list.map((o) => {
            const open = openId === o.id;
            const stage = TRACK.indexOf(o.status);
            return (
              <article className="order-card" key={o.id}>
                <div className="order-top">
                  <span className="order-id">#{o.id}</span>
                  <span className="order-date">{formatDate(o.date)}</span>
                  <span className={`status ${o.status.toLowerCase()}`}>{o.status}</span>
                </div>
                <div className="order-bottom">
                  <div className="order-thumbs">
                    {o.items.map((it) => {
                      const p = productById[it.id];
                      return (
                        <Link to={`/product/${p.id}`} className="thumb" key={it.id} title={p.name}>
                          <ProductArt kind={p.kind} color={p.color} />
                        </Link>
                      );
                    })}
                  </div>
                  <button className="total-pill" onClick={() => setOpenId(open ? null : o.id)} aria-expanded={open}>
                    Total: {inr(orderTotal(o))}
                    <Icon name={open ? 'chevronDown' : 'arrowRight'} size={14} />
                  </button>
                </div>

                {open && (
                  <div className="order-details">
                    <div className="track">
                      {TRACK.map((s, i) => (
                        <div key={s} className={`track-step ${i <= stage ? 'done' : ''}`}>
                          <span className="dot">{i <= stage && <Icon name="check" size={12} strokeWidth={3} />}</span>
                          {s === 'Pending' ? 'Order Placed' : s}
                        </div>
                      ))}
                    </div>
                    {o.items.map((it) => {
                      const p = productById[it.id];
                      return (
                        <div className="mini-item" key={it.id}>
                          <span className="grow">{p.name} <small className="muted">× {it.qty}</small></span>
                          <strong>{inr(p.price * it.qty)}</strong>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </>
  );
}
