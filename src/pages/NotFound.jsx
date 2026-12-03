import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

export default function NotFound() {
  return (
    <div className="container empty" style={{ padding: '96px 16px' }}>
      <span className="empty-icon"><Icon name="mapPin" size={28} /></span>
      <h3>Page not found</h3>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-gold">Go Home</Link>
    </div>
  );
}
