import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import Toast from '../components/Toast';
import Mosque, { LogoMark } from '../components/Mosque';
import { adminApi, getToken, setToken } from './adminApi';
import { timeAgo } from './ui';
import './admin.css';

const NAV = [
  { to: '/admin', icon: 'home', label: 'Dashboard', end: true },
  { to: '/admin/products', icon: 'box', label: 'Products' },
  { to: '/admin/orders', icon: 'cart', label: 'Orders', badge: 'pendingOrders' },
  { to: '/admin/customers', icon: 'users', label: 'Customers' },
  { to: '/admin/categories', icon: 'grid', label: 'Categories' },
  { to: '/admin/coupons', icon: 'tag', label: 'Coupons' },
  { to: '/admin/reviews', icon: 'star', label: 'Reviews' },
  { to: '/admin/reports', icon: 'barChart', label: 'Reports' },
  { to: '/admin/settings', icon: 'settings', label: 'Settings' },
  { to: '/admin/notifications', icon: 'bell', label: 'Notifications', badge: 'unreadNotifications' },
];

function useClickOutside(ref, onOut) {
  useEffect(() => {
    const h = (e) => ref.current && !ref.current.contains(e.target) && onOut();
    document.addEventListener('pointerdown', h);
    return () => document.removeEventListener('pointerdown', h);
  }, [ref, onOut]);
}

function Bell({ count, onChange }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(null);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close);

  useEffect(() => {
    if (open) adminApi('/notifications').then(setItems).catch(() => setItems([]));
  }, [open]);

  const readAll = async () => {
    await adminApi('/notifications/read', { method: 'POST', body: {} });
    setItems((l) => l?.map((n) => ({ ...n, read: true })));
    onChange();
  };

  const openItem = async (n) => {
    setOpen(false);
    if (!n.read) adminApi('/notifications/read', { method: 'POST', body: { ids: [n.id] } }).then(onChange);
    if (n.link) navigate(n.link);
  };

  return (
    <div className="adm-pop-wrap" ref={ref}>
      <button className="adm-icon-btn" onClick={() => setOpen((o) => !o)} aria-label={`Notifications, ${count} unread`} aria-expanded={open}>
        <Icon name="bell" size={22} />
        {count > 0 && <span className="adm-dot">{count > 9 ? '9+' : count}</span>}
      </button>
      {open && (
        <div className="adm-pop adm-notif">
          <div className="adm-pop-head">
            <strong>Notifications</strong>
            {count > 0 && <button onClick={readAll}>Mark all read</button>}
          </div>
          {!items ? (
            <p className="adm-pop-empty">Loading…</p>
          ) : !items.length ? (
            <p className="adm-pop-empty">You're all caught up.</p>
          ) : (
            <ul>
              {items.slice(0, 6).map((n) => (
                <li key={n.id}>
                  <button className={n.read ? '' : 'unread'} onClick={() => openItem(n)}>
                    <span className="adm-notif-icon"><Icon name={n.type === 'order' ? 'cart' : 'users'} size={16} /></span>
                    <span className="grow">{n.text}<small>{timeAgo(n.createdAt)}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <Link to="/admin/notifications" className="adm-pop-foot" onClick={close}>View all notifications</Link>
        </div>
      )}
    </div>
  );
}

function Profile({ me, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close);
  const initials = me?.name.split(' ').map((s) => s[0]).join('').slice(0, 2);

  return (
    <div className="adm-pop-wrap" ref={ref}>
      <button className="adm-profile" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="adm-avatar">{initials}</span>
        <span className="adm-profile-text">
          <strong>{me?.name}</strong>
          <small>{me?.role}</small>
        </span>
        <Icon name="chevronDown" size={16} />
      </button>
      {open && (
        <div className="adm-pop adm-menu">
          <div className="adm-pop-head"><span className="muted">{me?.email}</span></div>
          <Link to="/admin/settings" onClick={close}><Icon name="settings" size={17} /> Settings</Link>
          <Link to="/" onClick={close}><Icon name="arrowRight" size={17} /> View Store</Link>
          <button onClick={onLogout}><Icon name="logout" size={17} /> Logout</button>
        </div>
      )}
    </div>
  );
}


export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [me, setMe] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState('');

  const refresh = useCallback(() => adminApi('/me').then(setMe).catch(() => {}), []);

  useEffect(() => {
    if (!getToken()) return;
    refresh();
    const t = setInterval(refresh, 30000);
    return () => clearInterval(t);
  }, [refresh]);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  if (!getToken()) return <Navigate to="/admin/login" replace />;

  const logout = async () => {
    await adminApi('/logout', { method: 'POST' }).catch(() => {});
    setToken(null);
    navigate('/admin/login', { replace: true });
  };

  const search = (e) => {
    e.preventDefault();
    navigate(`/admin/orders${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
  };

  const toggleMenu = () => (window.matchMedia('(max-width: 1024px)').matches ? setMobileOpen((o) => !o) : setCollapsed((c) => !c));

  return (
    <div className={`adm ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <aside className="adm-side">
        <Link to="/admin" className="adm-brand">
          <LogoMark size={64} className="adm-brand-logo" />
          <strong>Central Mosque</strong>
          <span>Admin Panel</span>
        </Link>
        <nav className="adm-nav">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} title={n.label}>
              <Icon name={n.icon} size={21} />
              <span className="adm-nav-label">{n.label}</span>
              {n.badge && me?.[n.badge] > 0 && <span className="adm-badge">{me[n.badge]}</span>}
            </NavLink>
          ))}
          <button onClick={logout} title="Logout">
            <Icon name="logout" size={21} />
            <span className="adm-nav-label">Logout</span>
          </button>
        </nav>
        <div className="adm-side-art">
          <Mosque color="#B7A771" windowColor="#1E1E1E" />
        </div>
      </aside>
      <div className="adm-scrim" onClick={() => setMobileOpen(false)} />

      <div className="adm-main">
        <header className="adm-top">
          <button className="adm-icon-btn" onClick={toggleMenu} aria-label="Toggle menu"><Icon name="menu" size={24} /></button>
          <form className="adm-search" onSubmit={search} role="search">
            <Icon name="search" size={19} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search orders, customers…" aria-label="Search orders" />
          </form>
          <div className="adm-top-right">
            <Bell count={me?.unreadNotifications || 0} onChange={refresh} />
            <Profile me={me} onLogout={logout} />
          </div>
        </header>
        <main className="adm-content">
          <Outlet context={{ me, refresh }} />
        </main>
      </div>
      <Toast />
    </div>
  );
}
