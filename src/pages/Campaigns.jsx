import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import { request } from '../api';
import { MOSQUE } from '../data/mosque';
import { CAMPAIGNS } from '../data/campaigns';

const PER_PAGE = 6;
const money = (n) => `${MOSQUE.donation.currency}${Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

function daysLeft(ends) {
  const end = new Date(`${ends}T23:59:59`);
  return Math.ceil((end - Date.now()) / 86400000);
}

function CampaignCard({ c, raised }) {
  const left = daysLeft(c.ends);
  const ended = left <= 0;
  const pct = Math.min(100, Math.round((raised / c.goal) * 100));
  return (
    <article className={`cg-card ${ended ? 'ended' : ''}`}>
      <Link to={`/campaigns/${c.slug}`} className="cg-img" tabIndex={-1} aria-hidden="true">
        <img src={c.image} alt="" loading="lazy" />
      </Link>
      <div className="cg-body">
        <h3><Link to={`/campaigns/${c.slug}`}>{c.title}</Link></h3>
        <div className="cg-meta">
          <span><Icon name="calendar" size={13} strokeWidth={2} /> {ended ? 'Campaign has ended' : `${left} Days Left`}</span>
          <span><Icon name="user" size={13} strokeWidth={2} /> {c.organiser}</span>
        </div>
        <p>{c.text}</p>
        <div className="cg-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% of goal`}>
          <i style={{ width: `${pct}%` }} />
          <b style={{ left: `clamp(17px, ${pct}%, calc(100% - 17px))` }}>{pct}%</b>
        </div>
        <div className="cg-amounts">
          <span>Pledged: <strong>{money(raised)}</strong></span>
          <span>Goal: <strong>{money(c.goal)}</strong></span>
        </div>
      </div>
    </article>
  );
}

export default function Campaigns() {
  const [params, setParams] = useSearchParams();
  // Optional search from the sidebar on a campaign page: /campaigns?q=food
  const q = (params.get('q') || '').trim().toLowerCase();
  const all = q ? CAMPAIGNS.filter((c) => `${c.title} ${c.text} ${c.organiser}`.toLowerCase().includes(q)) : CAMPAIGNS;
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(params.get('page')) || 1));
  const list = all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const [totals, setTotals] = useState({});

  useEffect(() => {
    request('/campaign-totals').then(setTotals).catch(() => setTotals({}));
  }, []);

  const go = (p) => {
    const next = {};
    if (q) next.q = q;
    if (p > 1) next.page = String(p);
    setParams(next);
    document.querySelector('.cg-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageHero title="Our Campaigns" image="/images/page-hero-campaigns.png" dim={0.55} crumbs={[{ label: 'Home', to: '/' }, { label: 'Campaigns' }]} />

      <section className="container cg-section">
        {q && (
          <p className="cg-search-note">
            {all.length} campaign{all.length === 1 ? '' : 's'} found for “{q}” · <Link to="/campaigns">Show all</Link>
          </p>
        )}
        <div className="cg-grid">
          {list.map((c) => <CampaignCard key={c.slug} c={c} raised={totals[c.title] || 0} />)}
        </div>

        {pages > 1 && (
          <nav className="cg-pages" aria-label="Campaign pages">
            {page > 1 && (
              <button type="button" onClick={() => go(page - 1)} aria-label="Previous page">
                <Icon name="chevronsRight" size={14} strokeWidth={2.4} style={{ transform: 'scaleX(-1)' }} />
              </button>
            )}
            {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                className={p === page ? 'active' : ''}
                onClick={() => go(p)}
                aria-current={p === page ? 'page' : undefined}
              >
                {p}
              </button>
            ))}
            {page < pages && (
              <button type="button" onClick={() => go(page + 1)} aria-label="Next page">
                <Icon name="chevronsRight" size={14} strokeWidth={2.4} />
              </button>
            )}
          </nav>
        )}
      </section>
    </>
  );
}
