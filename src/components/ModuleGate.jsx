import { Link } from 'react-router-dom';
import Icon from './Icon';
import { useStore } from '../context/StoreContext';

function Unavailable() {
  const { isOn } = useStore();
  return (
    <div className="container empty" style={{ padding: '96px 16px' }}>
      <span className="empty-icon"><Icon name="lock" size={28} /></span>
      <h3>Page unavailable</h3>
      <p>This page is switched off for now. Please check back later.</p>
      {isOn('home') && <Link to="/" className="btn btn-gold">Go Home</Link>}
    </div>
  );
}

// Renders the page only while the admin has its module switched on.
export default function ModuleGate({ name, fallback, children }) {
  const { modules } = useStore();
  if (!modules) return null;
  if (modules[name] !== false) return children;
  return fallback ?? <Unavailable />;
}
