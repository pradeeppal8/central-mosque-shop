import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import PageSidebar from '../components/PageSidebar';
import AuthModal from '../components/AuthModal';
import Icon from '../components/Icon';
import { useStore } from '../context/StoreContext';
import { request } from '../api';
import { MOSQUE } from '../data/mosque';
import { EVENTS, eventBySlug } from '../data/events';
import NotFound from './NotFound';

const pad = (v) => String(v).padStart(2, '0');
const money = (n) => (n > 0 ? `${MOSQUE.donation.currency}${Number(n).toFixed(2)}` : 'Free');

function useNow(ms = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

/* ---------------- Countdown strip on the photo ---------------- */

function Countdown({ to }) {
  const now = useNow();
  const secs = Math.floor(Math.max(0, new Date(to).getTime() - now) / 1000);
  if (secs === 0) return <div className="ed-count ended">Event started</div>;
  const parts = [
    [Math.floor(secs / 86400), 'Days'],
    [pad(Math.floor((secs % 86400) / 3600)), 'Hours'],
    [pad(Math.floor((secs % 3600) / 60)), 'Minutes'],
    [pad(secs % 60), 'Seconds'],
  ];
  return (
    <div className="ed-count" aria-hidden="true">
      {parts.map(([v, l]) => <span key={l}><b>{v}</b>{l}</span>)}
    </div>
  );
}

/* ---------------- Booking form ---------------- */

const EMPTY = { name: '', phone: '', email: '', comment: '', spaces: 1, consent: false };

function BookingForm({ ev }) {
  const { account, notify } = useStore();
  const [authOpen, setAuthOpen] = useState(false);
  const closeAuth = useCallback(() => setAuthOpen(false), []);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  // Use saved account details (also right after logging in from this form).
  useEffect(() => {
    if (!account) return;
    setForm((f) => ({ ...f, name: f.name || account.name || '', email: f.email || account.email || '' }));
  }, [account]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!form.consent) errs.consent = 'Please tick this box to continue';
    setErrors(errs);
    if (Object.keys(errs).length) {
      notify('Please fill in all required fields.', { type: 'warning', title: 'Some details are missing' });
      return;
    }
    setBusy(true);
    try {
      await request(`/events/${ev.slug}/bookings`, { method: 'POST', body: { ...form, spaces: Number(form.spaces) } });
      notify(`We have received your booking for ${form.spaces} space${form.spaces > 1 ? 's' : ''}. We will confirm by email shortly.`, {
        type: 'success',
        title: 'Booking request sent!',
        duration: 7000,
      });
      setForm({ ...EMPTY, name: account?.name || '', email: account?.email || '' });
    } catch (err) {
      notify(err.message || 'Something went wrong. Please try again.', { type: 'error', title: 'Booking not sent' });
    } finally {
      setBusy(false);
    }
  };

  const total = ev.price * Number(form.spaces);

  return (
    <form className="eb" onSubmit={submit} noValidate>
      <h2>Event Booking Form</h2>
      <p className="eb-intro">Book your place so our volunteers can plan seating and refreshments.</p>

      <div className="eb-table">
        <div><span>Price</span><b>{money(ev.price)}</b></div>
        <div>
          <label htmlFor="eb-spaces">Spaces</label>
          <select id="eb-spaces" value={form.spaces} onChange={set('spaces')}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        {ev.price > 0 && <div><span>Total</span><b>{money(total)}</b></div>}
      </div>

      {[
        ['name', 'Name', 'text', 'name', true],
        ['phone', 'Phone', 'tel', 'tel', false],
        ['email', 'E-mail', 'email', 'email', true],
      ].map(([k, label, type, ac, req]) => (
        <label className="eb-field" key={k}>
          <span>{label}{req && <abbr title="required"> *</abbr>}</span>
          <input type={type} value={form[k]} onChange={set(k)} autoComplete={ac} aria-invalid={!!errors[k]} />
          {errors[k] && <em>{errors[k]}</em>}
        </label>
      ))}
      <label className="eb-field">
        <span>Comment</span>
        <textarea rows={3} value={form.comment} onChange={set('comment')} />
      </label>

      <label className="eb-consent">
        <input type="checkbox" checked={form.consent} onChange={set('consent')} aria-invalid={!!errors.consent} />
        I consent to my submitted data being collected and stored as outlined by the site.
      </label>
      {errors.consent && <em className="eb-err">{errors.consent}</em>}

      <button type="submit" className="eb-submit" disabled={busy}>{busy ? 'Sending…' : 'Send your booking'}</button>

      {!account && (
        <div className="eb-login">
          <span>Do you already have an account with us?</span>
          <button type="button" onClick={() => setAuthOpen(true)}>Sign In</button>
        </div>
      )}
      {authOpen && <AuthModal onClose={closeAuth} />}
    </form>
  );
}

/* ---------------- Page ---------------- */

export default function EventDetail() {
  const { slug } = useParams();
  const ev = eventBySlug(slug);
  if (!ev) return <NotFound />;

  const start = new Date(ev.start);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(ev.mapQuery || MOSQUE.mapQuery)}&output=embed`;
  const others = EVENTS.filter((e) => e.slug !== ev.slug);

  return (
    <>
      <PageHero
        title={ev.title}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Events', to: '/events' }, { label: ev.title }]}
      />

      <div className="container cd-layout">
        <article className="cd-main">
          <div className="ed-hero">
            <img src={ev.image} alt="" />
            <span className="ed-date">
              <b>{start.getDate()}</b>
              {start.toLocaleDateString('en-US', { month: 'short' })}
            </span>
            <Countdown to={ev.start} />
          </div>

          <div className="ed-meta">
            <span><Icon name="mapPin" size={14} strokeWidth={2} /> {ev.location}</span>
            <span><Icon name="clock" size={14} strokeWidth={2} /> {ev.time}</span>
            <span><Icon name="calendar" size={14} strokeWidth={2} /> {ev.dates}</span>
          </div>

          <div className="cd-content">
            {ev.about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}

            <h2>Event Content</h2>
            <ul className="cd-needs">
              {ev.points.map((p) => <li key={p}>{p}</li>)}
            </ul>

            {ev.speakers?.length > 0 && (
              <>
                <h2>Speakers</h2>
                <div className="ed-speakers">
                  {ev.speakers.map((s) => (
                    <div className="ed-speaker" key={s.name}>
                      <img src={s.photo} alt="" loading="lazy" />
                      <div className="ed-speaker-card">
                        <div className="ed-speaker-social" aria-hidden="true">
                          <Icon name="xLogo" size={11} fill="currentColor" strokeWidth={0} />
                          <Icon name="facebook" size={11} fill="currentColor" strokeWidth={0} />
                          <Icon name="linkedin" size={11} fill="currentColor" strokeWidth={0} />
                          <Icon name="youtubeFill" size={13} fill="currentColor" strokeWidth={0} />
                        </div>
                        <b>{s.name}</b>
                        <span>{s.role}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h2>Location</h2>
            <div className="ed-map">
              <iframe title={`Map: ${ev.location}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
          </div>

          <BookingForm ev={ev} />
        </article>

        <PageSidebar
          searchPath="/events"
          searchLabel="Search events"
          recent={others.slice(0, 3).map((e) => ({ key: e.slug, title: e.title, to: e.to, image: e.image, meta: e.dates }))}
        />
      </div>
    </>
  );
}
