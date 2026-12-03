import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../components/Icon';
import Mosque from '../components/Mosque';
import { Repeat, Skeleton, TextBlockSkeleton } from '../components/Skeleton';
import useAsync from '../hooks/useAsync';
import { delay } from '../api';
import { useStore } from '../context/StoreContext';

const VALUES = [
  { icon: 'moon', title: 'Faith', text: 'A welcoming home for the five daily prayers, Jumu’ah and Taraweeh.' },
  { icon: 'handHeart', title: 'Charity', text: 'Zakat distribution, a weekly food bank and support for families in need.' },
  { icon: 'users', title: 'Community', text: 'Weekend classes, youth circles and open days for our neighbours.' },
];

const STATS = [
  { n: '1,200+', l: 'Weekly worshippers' },
  { n: '350', l: 'Meals served weekly' },
  { n: '40+', l: 'Years serving London' },
];

export default function About() {
  const { hash } = useLocation();
  const { notify } = useStore();
  const { loading } = useAsync(() => delay(true, 700), []);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!loading && hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  }, [loading, hash]);

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    await delay(null, 700);
    setSending(false);
    setForm({ name: '', email: '', message: '' });
    notify('Message sent — we will reply soon, insha’Allah');
  };

  return (
    <>
      <section className="hero about-hero">
        <div className="hero-sky" />
        <Mosque className="hero-mosque center" color="#26221d" windowColor="#e9cf86" />
        <div className="container hero-content center">
          <span className="eyebrow">Since 1984</span>
          <h1>About Central Mosque</h1>
          <p>
            Central Mosque is a place of peace, prayer and community.
            <br />
            Together, we build a better tomorrow.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className="values">
          {loading ? (
            <Repeat n={3}>
              {(i) => (
                <div className="value" key={i}>
                  <Skeleton w={64} h={64} r={999} style={{ margin: '0 auto 16px' }} />
                  <Skeleton w="40%" h={20} style={{ margin: '0 auto 12px' }} />
                  <TextBlockSkeleton lines={2} />
                </div>
              )}
            </Repeat>
          ) : (
            VALUES.map((v) => (
              <div className="value" key={v.title}>
                <span className="value-icon"><Icon name={v.icon} size={28} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="container section pt-0 story">
        <div className="story-art">
          <div className="hero-sky" />
          <Mosque className="story-mosque" color="#26221d" windowColor="#e9cf86" />
        </div>
        <div>
          <span className="eyebrow dark">Our Story</span>
          <h2>A shop with a purpose</h2>
          {loading ? (
            <TextBlockSkeleton lines={5} />
          ) : (
            <>
              <p>
                The Central Mosque Shop began as a small table by the entrance after Jumu’ah. Today it offers carefully
                chosen prayer mats, books, tasbeeh and gifts — and every rupee of profit goes back into the masjid.
              </p>
              <p>
                Your purchases help maintain the prayer hall, fund our community kitchen and keep weekend classes free for
                every child.
              </p>
            </>
          )}
          <div className="stats">
            {STATS.map((s) => (
              <div className="stat" key={s.l}>
                <strong>{s.n}</strong>
                <span>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="container section pt-0">
        <div className="contact">
          <div className="contact-info pattern-dark">
            <h2>Contact Us</h2>
            <p>We would love to hear from you — visit, call or send us a message.</p>
            <ul className="contact-list">
              <li><Icon name="phone" size={18} /> +44 20 1234 5678</li>
              <li><Icon name="mail" size={18} /> info@centralmosque.org</li>
              <li><Icon name="mapPin" size={18} /> 123 Mosque Street, London, UK</li>
              <li><Icon name="clock" size={18} /> Shop open daily, 10am – after Isha</li>
            </ul>
            <Mosque className="contact-mosque" color="#B7A771" windowColor="#1E1E1E" />
          </div>
          <form className="card form-grid" onSubmit={submit}>
            <h3 className="full">Send a Message</h3>
            <label className="field">
              Name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="field">
              Email
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className="field full">
              Message
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </label>
            <div className="full">
              <button className="btn btn-gold" disabled={sending}>
                {sending ? <><span className="spinner" /> Sending…</> : <>Send Message <Icon name="arrowRight" size={16} /></>}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
