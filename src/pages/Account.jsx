import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import PageBanner from '../components/PageBanner';
import ProductCard from '../components/ProductCard';
import { ProfileSkeleton, Repeat, Skeleton, TextBlockSkeleton } from '../components/Skeleton';
import useAsync from '../hooks/useAsync';
import { fetchUser } from '../api';
import { defaultAddresses, productById } from '../data/products';
import { useStore } from '../context/StoreContext';

const MENU = [
  { id: 'orders', icon: 'box', label: 'My Orders', to: '/orders' },
  { id: 'address', icon: 'mapPin', label: 'My Address' },
  { id: 'wishlist', icon: 'heart', label: 'Wishlist' },
  { id: 'payment', icon: 'card', label: 'Payment Methods' },
  { id: 'notifications', icon: 'bell', label: 'Notifications' },
  { id: 'help', icon: 'help', label: 'Help & Support' },
  { id: 'logout', icon: 'logout', label: 'Logout' },
];

function Toggle({ label, defaultOn }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <label className="toggle-row">
      <span>{label}</span>
      <button type="button" role="switch" aria-checked={on} className={`switch ${on ? 'on' : ''}`} onClick={() => setOn(!on)} />
    </label>
  );
}

export default function Account() {
  const { wishlist, orders, notify, account, signOut } = useStore();
  const navigate = useNavigate();
  const userReq = useAsync(fetchUser, []);
  const [section, setSection] = useState('wishlist');
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (userReq.data) setProfile({ ...userReq.data, ...account });
  }, [userReq.data, account]);

  const logout = () => {
    signOut();
    notify('Logged out');
    navigate('/');
  };

  const initials = profile?.name.split(' ').map((n) => n[0]).join('').slice(0, 2);

  const saveProfile = (e) => {
    e.preventDefault();
    setEditing(false);
    notify('Profile updated');
  };

  const panel = {
    address: (
      <>
        <h3>My Address</h3>
        {defaultAddresses.map((a) => (
          <div className="review-box" key={a.line}>
            <span className="tag">Default</span>
            <strong>{a.name}</strong>
            <p className="muted">{a.line}, {a.city}<br />{a.phone}</p>
          </div>
        ))}
      </>
    ),
    wishlist: (
      <>
        <h3>Wishlist <small className="muted">({wishlist.length})</small></h3>
        {wishlist.length ? (
          <div className="product-grid cols-3">
            {wishlist.map((id) => productById[id] && <ProductCard key={id} p={productById[id]} />)}
          </div>
        ) : (
          <p className="muted">No saved items yet. Tap the heart on any product to save it.</p>
        )}
      </>
    ),
    payment: (
      <>
        <h3>Payment Methods</h3>
        <div className="saved-card">
          <span className="logo-chip visa">VISA</span>
          <span className="grow">•••• •••• •••• 4242<small className="muted">Expires 08/28</small></span>
          <span className="tag">Default</span>
        </div>
        <div className="saved-card">
          <span className="logo-chip paypal">PayPal</span>
          <span className="grow">{profile?.email}</span>
        </div>
      </>
    ),
    notifications: (
      <>
        <h3>Notifications</h3>
        <Toggle label="Order updates" defaultOn />
        <Toggle label="New arrivals & offers" defaultOn />
        <Toggle label="Masjid events & announcements" defaultOn={false} />
      </>
    ),
    help: (
      <>
        <h3>Help & Support</h3>
        <p className="muted">Have a question about an order? Our volunteers usually reply within a day.</p>
        <ul className="contact-list">
          <li><Icon name="phone" size={18} /> +44 20 1234 5678</li>
          <li><Icon name="mail" size={18} /> info@centralmosque.org</li>
        </ul>
        <Link to="/contact" className="btn btn-gold btn-sm">Send a Message</Link>
      </>
    ),
    logout: (
      <>
        <h3>Logout</h3>
        <p className="muted">Are you sure you want to log out of your account?</p>
        <div className="row-gap">
          <button className="btn btn-dark btn-sm" onClick={logout}>Yes, Logout</button>
          <button className="btn btn-outline-dark btn-sm" onClick={() => setSection('wishlist')}>Cancel</button>
        </div>
      </>
    ),
  };

  return (
    <>
      <PageBanner title="My Account" subtitle="Manage your account details" compact />

      <div className="container account-layout">
        <div className="card account-side">
          {userReq.loading || !profile ? (
            <ProfileSkeleton />
          ) : editing ? (
            <form className="form-grid one" onSubmit={saveProfile}>
              <label className="field">Name<input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></label>
              <label className="field">Email<input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></label>
              <div className="row-gap">
                <button className="btn btn-gold btn-sm" type="submit">Save</button>
                <button className="btn btn-outline-dark btn-sm" type="button" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </form>
          ) : (
            <div className="profile-card">
              <span className="avatar">{initials}</span>
              <div className="grow">
                <strong>{profile.name}</strong>
                <small className="muted">{profile.email}</small>
              </div>
              <button className="btn btn-outline-dark btn-xs" onClick={() => setEditing(true)}>
                <Icon name="edit" size={13} /> Edit
              </button>
            </div>
          )}

          <div className="stats-mini">
            {userReq.loading ? (
              <Repeat n={2}>{(i) => <Skeleton key={i} h={48} r={10} />}</Repeat>
            ) : (
              <>
                <div><strong>{orders.length}</strong><small>Orders</small></div>
                <div><strong>{wishlist.length}</strong><small>Wishlist</small></div>
              </>
            )}
          </div>

          <nav className="menu-list">
            {MENU.map((m) =>
              m.to ? (
                <Link key={m.id} to={m.to}>
                  <Icon name={m.icon} size={19} /> {m.label} <Icon name="chevronRight" size={16} className="chev" />
                </Link>
              ) : (
                <button key={m.id} className={section === m.id ? 'active' : ''} onClick={() => setSection(m.id)}>
                  <Icon name={m.icon} size={19} fill={m.id === 'wishlist' && section === m.id ? 'currentColor' : 'none'} /> {m.label}
                  <Icon name="chevronRight" size={16} className="chev" />
                </button>
              )
            )}
          </nav>
        </div>

        <div className="card account-panel">
          {userReq.loading ? <TextBlockSkeleton lines={5} /> : panel[section]}
        </div>
      </div>
    </>
  );
}
