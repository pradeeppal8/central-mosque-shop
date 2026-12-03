import { Link } from 'react-router-dom';

// Dark photo banner for inner pages (sits under the transparent header).
// crumbs: [{ label, to? }] — the last one is the current page (shown in orange).
// dim: how much to darken the photo (0 – 1) so the white text stays readable on bright photos.
export default function PageHero({ title, crumbs = [], image = '/images/page-hero-mosque-night.png', dim = 0 }) {
  return (
    <section className="ph" style={{ '--ph-dim': dim }}>
      <img className="ph-bg" src={image} alt="" aria-hidden="true" />
      <div className="container ph-inner">
        <h1>{title}</h1>
        <img className="ph-ornament" src="/images/ph-ornament.png" alt="" width="128" height="9" aria-hidden="true" />
        {crumbs.length > 0 && (
          <nav className="ph-crumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((c, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <li key={c.label}>
                    {last || !c.to ? <span aria-current={last ? 'page' : undefined}>{c.label}</span> : <Link to={c.to}>{c.label}</Link>}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
      </div>
    </section>
  );
}
