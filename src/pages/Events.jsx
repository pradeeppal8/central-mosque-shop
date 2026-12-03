import { Link, useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import EventsSlider from '../components/EventsSlider';
import Icon from '../components/Icon';
import { EVENTS } from '../data/events';

// Events page: dark banner + the same "upcoming events" poster slider used on the home page.
// With ?q=… (sidebar search on an event page) it lists the matching events instead.
export default function Events() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim().toLowerCase();
  const found = q ? EVENTS.filter((e) => `${e.title} ${e.text} ${e.location}`.toLowerCase().includes(q)) : [];

  return (
    <>
      <PageHero
        title="Upcoming Events"
        image="/images/page-hero-mosque-night.png"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Upcoming Events' }]}
      />
      {q ? (
        <section className="container cg-section">
          <p className="cg-search-note">
            {found.length} event{found.length === 1 ? '' : 's'} found for “{q}” · <Link to="/events">Show all</Link>
          </p>
          <div className="cg-grid">
            {found.map((e) => (
              <article className="cg-card" key={e.slug}>
                <Link to={e.to} className="cg-img" tabIndex={-1} aria-hidden="true"><img src={e.image} alt="" loading="lazy" /></Link>
                <div className="cg-body">
                  <h3><Link to={e.to}>{e.title}</Link></h3>
                  <div className="cg-meta">
                    <span><Icon name="calendar" size={13} strokeWidth={2} /> {e.dates}</span>
                    <span><Icon name="mapPin" size={13} strokeWidth={2} /> {e.location}</span>
                  </div>
                  <p>{e.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <div className="evp-wrap">
          <EventsSlider />
        </div>
      )}
    </>
  );
}
