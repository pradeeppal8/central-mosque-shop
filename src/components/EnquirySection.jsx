import { useEffect, useState } from 'react';
import Icon from './Icon';
import { useStore } from '../context/StoreContext';
import { request } from '../api';

// Must match ENQUIRY_TYPES in server/index.js
const ENQUIRY_TYPES = ['General question', 'Hajj & Umrah', 'Zakat & donations', 'Classes & events', 'Nikah & services', 'Shop & orders'];

// ---- Reviews (edit here) -----------------------------------------------------------
// IMPORTANT: only publish GENUINE reviews from real people, with their permission.
// ⚠ The rating and review below are DEMO content from the design reference — replace them with
//   your real rating and real reviews (or set rating to null) before the site goes live.
// Add more items to turn on the slider (dots appear when there is more than one review).
// `photo` is optional — without it the reviewer's initials are shown.
const REVIEWS = {
  rating: 4.6,
  ratingLabel: 'Highly Recommended Travel Agents',
  // ⚠ DEMO reviews from the design reference — replace with genuine reviews before going live.
  items: [
    {
      quote: 'I booked my family Umrah package with Central Mosque. I got my tickets, hotel vouchers and visas on time. Apart from waiting at Madinah airport for transport, everything went on time. Special thanks to the admin team for organising the trip.',
      name: 'Mufti Rehman Ali',
      role: 'Islamic Scholar',
      photo: '/images/review-avatar-1.png',
    },
    {
      quote: 'I had a wonderful experience with their services. The team was responsive, and all arrangements were smooth. JazakAllah Khair.',
      name: 'Imam Ahmed',
      role: 'Religious Guide',
      photo: '/images/review-avatar-2.png',
    },
  ],
};

const EMPTY = { name: '', email: '', phone: '', type: '', message: '', joinContactList: false };

function EnquiryForm() {
  const { notify } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email';
    if (form.message.trim().length < 5) errs.message = 'Please write your question';
    setErrors(errs);
    if (Object.keys(errs).length) {
      notify('Please fill in all required fields.', { type: 'warning', title: 'Some details are missing' });
      return;
    }
    setBusy(true);
    notify('Your enquiry is being processed.', { type: 'info', title: 'Sending…', duration: 8000 });
    try {
      await request('/enquiries', { method: 'POST', body: { ...form, type: form.type || 'General question' } });
      notify('Thank you! Your enquiry has been received. Our team will contact you shortly.', {
        type: 'success',
        title: 'Enquiry submitted successfully!',
      });
      setForm(EMPTY);
    } catch (err) {
      notify(err.message || 'Something went wrong. Please try again.', { type: 'error', title: 'Enquiry not sent' });
    } finally {
      setBusy(false);
    }
  };

  const field = (k, placeholder, type = 'text', autoComplete) => (
    <label className={`eq-field ${errors[k] ? 'has-error' : ''}`}>
      <span className="sr-only">{placeholder}</span>
      <input type={type} value={form[k]} onChange={set(k)} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={!!errors[k]} />
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  );

  return (
    <form className="eq-card" onSubmit={submit} noValidate>
      <span className="cm-eyebrow">Prayers and Islamic reviews</span>
      <h2>Questions &amp; Enquiries</h2>

      <div className="eq-grid">
        {field('name', 'Complete Name', 'text', 'name')}
        {field('email', 'Email Address', 'email', 'email')}
        <div className="eq-span">{field('phone', 'Phone No', 'tel', 'tel')}</div>
        <label className="eq-field eq-span eq-select">
          <span className="sr-only">Enquiry type</span>
          <select value={form.type} onChange={set('type')}>
            <option value="">Enquiry type</option>
            {ENQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <Icon name="chevronDown" size={16} strokeWidth={2.2} />
        </label>
        <label className={`eq-field eq-span ${errors.message ? 'has-error' : ''}`}>
          <span className="sr-only">Your question</span>
          <textarea rows={4} value={form.message} onChange={set('message')} placeholder="Write your comment" aria-invalid={!!errors.message} />
          {errors.message && <em>{errors.message}</em>}
        </label>
      </div>

      <label className="eq-check">
        <input type="checkbox" checked={form.joinContactList} onChange={set('joinContactList')} />
        Would you like us to add your information to our contact list?
      </label>

      {errors.form && <p className="eq-error" role="alert">{errors.form}</p>}

      <button type="submit" className="rm-btn-solid eq-submit" disabled={busy}>
        {busy ? 'Sending…' : 'Submit Now'}
      </button>
    </form>
  );
}

const REVIEW_MS = 5000; // time each review stays
const REVIEW_SLIDE_MS = 800; // must match .eq-track transition in styles.css

function Rating({ value, label }) {
  if (value == null) return null;
  return (
    <div className="eq-rating">
      <strong>{value}</strong>
      <span>
        {label}
        <span className="eq-stars" aria-label={`${value} out of 5`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Icon key={i} name="star" size={13} fill={i <= Math.floor(value) ? 'currentColor' : 'none'} strokeWidth={1.6} />
          ))}
        </span>
      </span>
    </div>
  );
}

// One whole slide: rating + yellow line + quote + reviewer — all of it slides together.
// A review can have its own `rating` / `ratingLabel`; otherwise the shared REVIEWS values are used.
function ReviewSlide({ r, hidden }) {
  const initials = r.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div className="eq-slide" aria-hidden={hidden || undefined}>
      <Rating value={r.rating ?? REVIEWS.rating} label={r.ratingLabel ?? REVIEWS.ratingLabel} />
      <span className="eq-rule" aria-hidden="true" />
    <blockquote className="eq-quote">
      <p>“ {r.quote} ”</p>
      <footer>
        <span className="eq-avatar" aria-hidden="true">
          {r.photo ? <img src={r.photo} alt="" loading="lazy" /> : initials}
          <i><Icon name="quote" size={12} fill="currentColor" strokeWidth={0} /></i>
        </span>
        <span>
          <b>{r.name}</b>
          <small>{r.role}</small>
        </span>
      </footer>
    </blockquote>
    </div>
  );
}

// Smooth endless slider: slides left every REVIEW_MS; after the copy of the first review slides in,
// it silently snaps back to the real first one. Pauses only while a keyboard user is inside.
function Reviews() {
  const items = REVIEWS.items;
  const n = items.length;
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setPos((p) => p + 1), REVIEW_MS);
    return () => clearInterval(id);
  }, [paused, n]);

  useEffect(() => {
    if (pos < n) return undefined;
    const t = setTimeout(() => {
      setAnimate(false);
      setPos(0);
    }, REVIEW_SLIDE_MS + 50);
    return () => clearTimeout(t);
  }, [pos, n]);

  useEffect(() => {
    if (animate) return undefined;
    const t = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(t);
  }, [animate]);

  const active = pos % n;
  const slides = n > 1 ? [...items, items[0]] : items;

  return (
    <div className="eq-reviews" onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <span className="cm-eyebrow">Prayers and Islamic reviews</span>
      <h2>Satisfied Customers</h2>


      <div className="eq-viewport" aria-roledescription="carousel" aria-label="Reviews">
        <div
          className="eq-track"
          style={{ transform: `translateX(-${pos * 100}%)`, transition: animate ? undefined : 'none' }}
        >
          {slides.map((r, i) => <ReviewSlide key={i} r={r} hidden={i !== pos} />)}
        </div>
      </div>

      {n > 1 && (
        <div className="eq-dots">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === active ? 'active' : ''}
              onClick={() => { setAnimate(true); setPos(i); }}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === active || undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function EnquirySection() {
  return (
    <section className="eq-section" id="enquiry">
      <div className="eq-bg" aria-hidden="true"><img src="/images/enquiry-bg.png" alt="" loading="lazy" /></div>
      <div className="container eq-grid-main">
        <EnquiryForm />
        <Reviews />
      </div>
    </section>
  );
}
