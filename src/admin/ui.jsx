import { useCallback, useEffect, useState } from 'react';
import Icon from '../components/Icon';
import { adminApi } from './adminApi';

export const STATUSES = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];
export const STATUS_COLORS = { Delivered: '#3f9a5c', Shipped: '#4a7fd4', Pending: '#d99a2b', Cancelled: '#c4544c' };

export function timeAgo(d) {
  const s = Math.max(0, (Date.now() - new Date(d).getTime()) / 1000);
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
}

// Loads an admin endpoint; `reload` refetches without blanking the current data.
export function useAdminData(path) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const load = useCallback(() => {
    setState((s) => ({ ...s, loading: true }));
    return adminApi(path)
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error) => setState((s) => ({ ...s, error, loading: false })));
  }, [path]);
  useEffect(() => {
    load();
  }, [load]);
  return { ...state, reload: load };
}

export function StatusPill({ status }) {
  return <span className={`adm-pill ${status.toLowerCase()}`}>{status}</span>;
}

export function Panel({ icon, title, action, className = '', children }) {
  return (
    <section className={`adm-card ${className}`}>
      {(title || action) && (
        <div className="adm-card-head">
          <h2>{icon && <span className="adm-card-icon"><Icon name={icon} size={19} /></span>}{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function PageHead({ title, subtitle, children }) {
  return (
    <div className="adm-page-head">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  return (
    <div className="adm-error">
      <span>{error.message}</span>
      {onRetry && <button className="btn btn-outline-dark btn-sm" onClick={onRetry}>Retry</button>}
    </div>
  );
}
