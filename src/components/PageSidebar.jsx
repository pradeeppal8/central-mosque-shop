import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import { CAMPAIGNS } from '../data/campaigns';

// Sidebar "Quick Links" — edit freely.
const QUICK_LINKS = [
  { label: 'Prayer Timetable', to: '/#prayer-times' },
  { label: 'Hajj & Umrah Packages', to: '/pilgrimage' },
  { label: 'Donate Zakat', to: '/donate' },
  { label: 'Upcoming Events', to: '/events' },
  { label: 'Islamic Teachings', to: '/page/islamic-teachings' },
];

/**
 * Shared sidebar for detail pages (campaigns, events).
 * - recent: [{ key, title, to, image, meta }] for the "Recent Posts" list
 * - searchPath: page the keyword search opens (with ?q=…)
 * - excludeCampaign: slug to leave out of "Latest Campaigns"
 */
export default function PageSidebar({ recent = [], searchPath = '/campaigns', searchLabel = 'Search', excludeCampaign }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const others = CAMPAIGNS.filter((c) => c.slug !== excludeCampaign);
  const [i, setI] = useState(0);
  const latest = others[i % others.length];

  return (
    <aside className="cd-side">
      <form
        className="cd-search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          navigate(q.trim() ? `${searchPath}?q=${encodeURIComponent(q.trim())}` : searchPath);
        }}
      >
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Enter Your Keywords..." aria-label={searchLabel} />
        <button type="submit" aria-label="Search"><Icon name="search" size={15} strokeWidth={2.2} /></button>
      </form>

      <section className="cd-widget">
        <h3>About Us</h3>
        <p>
          Central Mosque serves our community with daily prayers, classes, charity and support for families in need.
          Every programme is run by our own volunteers.
        </p>
        <span className="cd-about-mark" lang="ar" aria-hidden="true">مسجد</span>
      </section>

      {recent.length > 0 && (
        <section className="cd-widget">
          <h3>Recent Posts</h3>
          <ul className="cd-posts">
            {recent.map((r) => (
              <li key={r.key}>
                <Link to={r.to} aria-hidden="true" tabIndex={-1}><img src={r.image} alt="" loading="lazy" /></Link>
                <div>
                  <Link to={r.to}>{r.title}</Link>
                  <span><Icon name="calendar" size={12} strokeWidth={2} /> {r.meta}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="cd-widget">
        <h3>Quick Links</h3>
        <ul className="cd-links">
          {QUICK_LINKS.map((l) => (
            <li key={l.label}><Link to={l.to}><Icon name="bookmark" size={13} strokeWidth={2} /> {l.label}</Link></li>
          ))}
        </ul>
      </section>

      {latest && (
        <section className="cd-widget">
          <h3>Latest Campaigns</h3>
          <div className="cd-latest">
            {/* All photos are stacked; the active one fades in */}
            <Link to={`/campaigns/${latest.slug}`} className="cd-latest-img">
              {others.map((o) => (
                <img key={o.slug} src={o.image} alt="" loading="lazy" className={o.slug === latest.slug ? 'active' : ''} />
              ))}
            </Link>
            <button type="button" className="cd-latest-nav left" onClick={() => setI((x) => x + 1)} aria-label="Next campaign">
              <Icon name="chevronRight" size={15} strokeWidth={2.8} />
            </button>
            <button type="button" className="cd-latest-nav right" onClick={() => setI((x) => (x - 1 + others.length) % others.length)} aria-label="Previous campaign">
              <Icon name="chevronRight" size={15} strokeWidth={2.8} style={{ transform: 'scaleX(-1)' }} />
            </button>
            <Link to={`/campaigns/${latest.slug}`} className="cd-latest-title">{latest.title}</Link>
          </div>
        </section>
      )}
    </aside>
  );
}
