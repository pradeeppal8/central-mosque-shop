import { useEffect, useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import ProductArt from '../components/ProductArt';
import { Skeleton } from '../components/Skeleton';
import { useStore } from '../context/StoreContext';
import { categories } from '../data/products';
import { MODULES } from '../modules';
import { request } from '../api';
import { adminApi, downloadOrdersCsv } from './adminApi';
import { ErrorBox, PageHead, Panel, timeAgo, useAdminData } from './ui';
import { DEFAULT_THEME_COLOR, getThemeColor, saveThemeColor } from '../theme';

export function Categories() {
  const { data, error, reload } = useAdminData('/categories');
  const info = Object.fromEntries(categories.map((c) => [c.slug, c]));
  return (
    <>
      <PageHead title="Categories" subtitle="Products, stock and units sold per category" />
      {error && !data ? (
        <ErrorBox error={error} onRetry={reload} />
      ) : (
        <div className="adm-cat-grid">
          {!data
            ? [0, 1, 2, 3, 4].map((i) => <Skeleton key={i} h={150} r={16} />)
            : data.map((c) => (
                <div key={c.slug} className="adm-card adm-cat">
                  <span className="adm-thumb lg"><ProductArt kind={info[c.slug]?.kind} color={info[c.slug]?.color} /></span>
                  <h3>{info[c.slug]?.name || c.slug}</h3>
                  <dl>
                    <div><dt>Products</dt><dd>{c.products}</dd></div>
                    <div><dt>In stock</dt><dd>{c.stock}</dd></div>
                    <div><dt>Sold</dt><dd>{c.sold}</dd></div>
                  </dl>
                </div>
              ))}
        </div>
      )}
    </>
  );
}

export function Notifications() {
  const { refresh } = useOutletContext();
  const navigate = useNavigate();
  const { data, error, reload } = useAdminData('/notifications');
  const unread = data?.filter((n) => !n.read).length || 0;

  const markAll = async () => {
    await adminApi('/notifications/read', { method: 'POST', body: {} });
    reload();
    refresh();
  };

  const open = async (n) => {
    if (!n.read) await adminApi('/notifications/read', { method: 'POST', body: { ids: [n.id] } });
    refresh();
    if (n.link) navigate(n.link);
    else reload();
  };

  return (
    <>
      <PageHead title="Notifications" subtitle={`${unread} unread`}>
        {unread > 0 && <button className="btn btn-outline-dark btn-sm" onClick={markAll}><Icon name="check" size={15} /> Mark all read</button>}
      </PageHead>
      <Panel>
        {error && !data ? (
          <ErrorBox error={error} onRetry={reload} />
        ) : !data ? (
          <Skeleton h={200} r={12} />
        ) : !data.length ? (
          <p className="adm-empty">No notifications yet.</p>
        ) : (
          <ul className="adm-notif-list">
            {data.map((n) => (
              <li key={n.id}>
                <button className={n.read ? '' : 'unread'} onClick={() => open(n)}>
                  <span className="adm-notif-icon"><Icon name={n.type === 'order' ? 'cart' : 'users'} size={17} /></span>
                  <span className="grow">{n.text}</span>
                  <small>{timeAgo(n.createdAt)}</small>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  );
}

export function Reports() {
  const { notify } = useStore();
  const download = () => downloadOrdersCsv().then(() => notify('Orders report downloaded')).catch((e) => notify(e.message, 'error'));
  return (
    <>
      <PageHead title="Reports" subtitle="Export shop data for accounts and record keeping" />
      <Panel icon="download" title="Orders report">
        <p className="adm-text">A CSV of every order with customer, items, amount, status and payment method. Opens in Excel or Google Sheets.</p>
        <button className="btn btn-gold" onClick={download}><Icon name="download" size={17} /> Download CSV</button>
      </Panel>
    </>
  );
}

function ModuleAccess() {
  const { modules, setModules, notify } = useStore();
  const [busy, setBusy] = useState(null);

  // Pick up changes made from another tab or by another admin.
  useEffect(() => {
    request('/modules').then(setModules).catch(() => {});
  }, [setModules]);

  const toggle = async (m) => {
    const on = modules[m.key] === false;
    setBusy(m.key);
    try {
      setModules(await adminApi('/modules', { method: 'PATCH', body: { [m.key]: on } }));
      notify(`${m.label} turned ${on ? 'on' : 'off'}`);
    } catch (e) {
      notify(e.message, 'error');
    } finally {
      setBusy(null);
    }
  };

  const live = modules ? MODULES.filter((m) => modules[m.key] !== false).length : 0;

  return (
    <Panel icon="grid" title="Module Access" action={modules && <span className="adm-mod-count">{live} of {MODULES.length} live</span>}>
      <p className="adm-text muted">Switch store pages on or off. Visitors to a page that is off see a “Page unavailable” message, and its links are hidden from the header and footer.</p>
      {!modules ? (
        <Skeleton h={300} r={12} />
      ) : (
        <ul className="adm-mod-list">
          {MODULES.map((m) => {
            const on = modules[m.key] !== false;
            return (
              <li key={m.key} className={`adm-mod ${on ? '' : 'off'}`}>
                <span className="adm-mod-icon"><Icon name={m.icon} size={18} /></span>
                <div className="adm-mod-text">
                  <strong>{m.label}</strong>
                  <code>{m.path}</code>
                  <p>{m.desc}</p>
                </div>
                <button
                  className="adm-switch"
                  role="switch"
                  aria-checked={on}
                  aria-label={`${m.label} page`}
                  disabled={busy === m.key}
                  onClick={() => toggle(m)}
                />
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

export function Settings() {
  const { me } = useOutletContext();
  const { notify } = useStore();
  const [themeColor, setThemeColor] = useState(() => getThemeColor());
  const themes = [
    { name: 'Classic Gold', color: '#b7a771' },
    { name: 'Forest', color: '#5f8163' },
    { name: 'Ocean', color: '#6686a6' },
    { name: 'Rose', color: '#a66f70' },
    { name: 'Violet', color: '#756a9a' },
  ];

  const chooseTheme = (color) => {
    setThemeColor(saveThemeColor(color));
  };

  const resetTheme = () => {
    setThemeColor(saveThemeColor(DEFAULT_THEME_COLOR));
    notify('Theme reset to Classic Gold');
  };

  return (
    <>
      <PageHead title="Settings" subtitle="Admin account and store pages" />
      <ModuleAccess />
      <Panel icon="settings" title="Theme Color">
        <p className="adm-text muted">Choose the accent color used across this frontend. This setting is saved only in this browser.</p>
        <div className="adm-theme-options" role="radiogroup" aria-label="Theme color">
          {themes.map((theme) => (
            <button
              key={theme.color}
              className={`adm-theme-option ${themeColor.toLowerCase() === theme.color ? 'active' : ''}`}
              role="radio"
              aria-checked={themeColor.toLowerCase() === theme.color}
              aria-label={theme.name}
              onClick={() => chooseTheme(theme.color)}
            >
              <span style={{ backgroundColor: theme.color }} />
              <strong>{theme.name}</strong>
            </button>
          ))}
          <label className="adm-theme-option custom">
            <input
              type="color"
              value={themeColor}
              aria-label="Custom theme color"
              onChange={(e) => chooseTheme(e.target.value)}
            />
            <strong>Custom</strong>
          </label>
        </div>
        <button className="btn btn-outline-dark btn-sm" onClick={resetTheme}>Reset to default</button>
      </Panel>
      <Panel icon="settings" title="Profile">
        <dl className="adm-kv">
          <div><dt>Name</dt><dd>{me?.name}</dd></div>
          <div><dt>Email</dt><dd>{me?.email}</dd></div>
          <div><dt>Role</dt><dd>{me?.role}</dd></div>
        </dl>
        <p className="adm-text muted">
          Admin credentials are set on the server with the <code>ADMIN_NAME</code>, <code>ADMIN_EMAIL</code> and <code>ADMIN_PASSWORD</code> environment variables.
        </p>
      </Panel>
    </>
  );
}

export function ComingSoon({ title, icon }) {
  return (
    <>
      <PageHead title={title} />
      <Panel>
        <div className="adm-soon">
          <span className="empty-icon"><Icon name={icon} size={28} /></span>
          <h3>{title} is coming soon</h3>
          <p className="muted">This section isn't connected to the backend yet.</p>
        </div>
      </Panel>
    </>
  );
}
