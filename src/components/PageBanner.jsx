import { Link } from 'react-router-dom';
import Icon from './Icon';
import Mosque from './Mosque';

// Dark banner with mosque silhouette + breadcrumbs, used on inner pages.
export default function PageBanner({ title, subtitle, crumbs = [], children, compact = false }) {
  return (
    <section className={`page-banner ${compact ? 'compact' : ''}`}>
      <div className="banner-sky" />
      <Mosque className="banner-mosque" color="#27231e" windowColor="#e3c77d" />
      <div className="container banner-content">
        <h1>{title}</h1>
        {subtitle && <p className="banner-sub">{subtitle}</p>}
        {crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="crumb">
                <Icon name="chevronRight" size={12} />
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {children}
      </div>
    </section>
  );
}
