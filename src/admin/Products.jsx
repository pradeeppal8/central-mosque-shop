import { useState } from 'react';
import Icon from '../components/Icon';
import ProductArt from '../components/ProductArt';
import { Skeleton } from '../components/Skeleton';
import { useStore } from '../context/StoreContext';
import { categories } from '../data/products';
import { inr } from '../utils';
import { adminApi } from './adminApi';
import { ErrorBox, PageHead, Panel, useAdminData } from './ui';

const catName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

function NumberCell({ value, onSave, prefix }) {
  const [v, setV] = useState(String(value));
  const commit = () => {
    const n = Math.floor(Number(v));
    if (v === String(value)) return;
    if (!(n >= 0)) return setV(String(value));
    onSave(n).catch(() => setV(String(value)));
  };
  return (
    <span className="adm-num-edit">
      {prefix}
      <input
        inputMode="numeric"
        value={v}
        onChange={(e) => setV(e.target.value.replace(/[^\d]/g, ''))}
        onBlur={commit}
        onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      />
    </span>
  );
}

export default function Products() {
  const { notify } = useStore();
  const { data, error, reload } = useAdminData('/products');
  const [q, setQ] = useState('');

  const save = (p, key) => async (n) => {
    try {
      await adminApi(`/products/${p.id}`, { method: 'PATCH', body: { [key]: n } });
      notify(`${p.name}: ${key} updated`);
      reload();
    } catch (e) {
      notify(e.message, 'error');
      throw e;
    }
  };

  const list = data?.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <>
      <PageHead title="Products" subtitle="Price and stock edits save straight to the backend">
        <label className="adm-inline-search">
          <Icon name="search" size={17} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter products" aria-label="Filter products" />
        </label>
      </PageHead>
      <Panel>
        {error && !data ? (
          <ErrorBox error={error} onRetry={reload} />
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Sold</th><th>Rating</th></tr>
              </thead>
              <tbody>
                {!list
                  ? [0, 1, 2, 3, 4].map((i) => <tr key={i}><td colSpan={6}><Skeleton h={36} /></td></tr>)
                  : list.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <span className="adm-prod">
                            <span className="adm-thumb sm"><ProductArt kind={p.kind} color={p.color} /></span>
                            <span className="strong">{p.name}</span>
                          </span>
                        </td>
                        <td>{catName[p.category] || p.category}</td>
                        <td><NumberCell key={`p${p.price}`} value={p.price} prefix="₹" onSave={save(p, 'price')} /></td>
                        <td>
                          <NumberCell key={`s${p.stock}`} value={p.stock} onSave={save(p, 'stock')} />
                          {p.stock < 20 && <span className="adm-pill pending sm">Low</span>}
                        </td>
                        <td>{p.sold}</td>
                        <td><Icon name="star" size={14} fill="var(--gold)" stroke="none" /> {p.rating}</td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
      {data && <p className="adm-foot-note">Total stock value: {inr(data.reduce((s, p) => s + p.price * p.stock, 0))}</p>}
    </>
  );
}
