import { useState } from 'react';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import { useStore } from '../context/StoreContext';
import { request } from '../api';
import { MOSQUE } from '../data/mosque';

const EMPTY = { name: '', email: '', phone: '', message: '' };

function ContactForm() {
  const { notify } = useStore();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email';
    if (form.message.trim().length < 5) errs.message = 'Please write your message';
    setErrors(errs);
    if (Object.keys(errs).length) {
      notify('Please fill in all required fields.', { type: 'warning', title: 'Some details are missing' });
      return;
    }
    setBusy(true);
    try {
      // Saved with the home-page enquiries (admin gets a notification).
      await request('/enquiries', { method: 'POST', body: { ...form, type: 'General question' } });
      notify('Thank you! Your message has been received. Our team will contact you shortly.', {
        type: 'success',
        title: 'Message sent successfully!',
      });
      setForm(EMPTY);
    } catch (err) {
      notify(err.message || 'Something went wrong. Please try again.', { type: 'error', title: 'Message not sent' });
    } finally {
      setBusy(false);
    }
  };

  const input = (k, placeholder, type = 'text', ac) => (
    <label className={`ct-field ${errors[k] ? 'has-error' : ''}`}>
      <span className="sr-only">{placeholder}</span>
      <input type={type} placeholder={placeholder} value={form[k]} onChange={set(k)} autoComplete={ac} aria-invalid={!!errors[k]} />
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  );

  return (
    <form className="ct-form" onSubmit={submit} noValidate>
      <div className="ct-row">
        {input('name', 'Name', 'text', 'name')}
        {input('email', 'Email', 'email', 'email')}
      </div>
      {input('phone', 'Phone', 'tel', 'tel')}
      <label className={`ct-field ${errors.message ? 'has-error' : ''}`}>
        <span className="sr-only">Message</span>
        <textarea rows={5} placeholder="Message" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
        {errors.message && <em>{errors.message}</em>}
      </label>
      <button type="submit" className="ct-submit" disabled={busy}>{busy ? 'Sending…' : 'Submit Now'}</button>
    </form>
  );
}

const tel = (p) => `tel:${p.replace(/[^\d+]/g, '')}`;

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(MOSQUE.mapQuery)}&output=embed`;

  return (
    <>
      <PageHero title="Contact Us" crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <section className="container ct-section">
        <header className="ct-head">
          <span>Have any Questions…!</span>
          <h2>Get In Touch</h2>
          <img src="/images/ph-ornament.png" alt="" width="128" height="9" aria-hidden="true" />
        </header>

        <div className="ct-top">
          <ContactForm />
          <div className="ct-map">
            <iframe
              title={`Map showing ${MOSQUE.mapQuery}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <div className="ct-info">
          <div className="ct-info-text">
            <span className="ct-eyebrow">Contact Details</span>
            <h2>Get Information</h2>
            <div className="ct-items">
              <div className="ct-item">
                <Icon name="mail" size={22} strokeWidth={2} />
                <div>
                  <b>Email</b>
                  <a href={`mailto:${MOSQUE.email}`}>{MOSQUE.email}</a>
                  <a href={`mailto:${MOSQUE.email2}`}>{MOSQUE.email2}</a>
                </div>
              </div>
              <div className="ct-item">
                <Icon name="phone" size={22} strokeWidth={2} />
                <div>
                  <b>Phone</b>
                  <a href={tel(MOSQUE.phone)}>{MOSQUE.phone}</a>
                  <a href={tel(MOSQUE.phone2)}>{MOSQUE.phone2}</a>
                </div>
              </div>
              <div className="ct-item">
                <Icon name="mapPin" size={22} strokeWidth={2} />
                <div>
                  <b>Address</b>
                  {MOSQUE.address.map((l) => <span key={l}>{l}</span>)}
                </div>
              </div>
              <div className="ct-item">
                <Icon name="clock" size={22} strokeWidth={2} />
                <div>
                  <b>Office Hours</b>
                  {MOSQUE.officeHours.map((l) => <span key={l}>{l}</span>)}
                </div>
              </div>
            </div>
          </div>
          <div className="ct-photo">
            <img src="/images/event-study-circle.png" alt="" loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
