import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import Mosque from './Mosque';
import { useStore } from '../context/StoreContext';
import { MOSQUE } from '../data/mosque';

// Footer link columns — edit labels / links here. page('x') links open a "coming soon" page.
const page = (slug) => `/page/${slug}`;
const LINKS = [
  [
    { label: 'Home', to: '/' },
    { label: 'Affiliates', to: page('affiliates') },
    { label: 'Get Involved', to: '/events' },
    { label: 'Donate', to: '/donate' },
    { label: 'Purpose', to: '/about' },
    { label: 'Leadership', to: '/scholars' },
    { label: 'Reviews', to: page('reviews') },
  ],
  [
    { label: 'Initiatives', to: page('initiatives') },
    { label: 'Shop', to: '/shop' },
    { label: 'Insights', to: page('insights') },
    { label: 'Faqs', to: page('faqs') },
    { label: 'Sitemap', to: page('sitemap') },
    { label: 'Reporting', to: page('reporting') },
    { label: 'Contact', to: '/contact' },
  ],
];

const LEGAL = [
  { label: 'About', to: '/about' },
  { label: 'Terms', to: page('terms') },
  { label: 'Privacy Policy', to: page('privacy-policy') },
];

export default function Footer() {
  const { notify } = useStore();
  const [email, setEmail] = useState('');

  const subscribe = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      notify('Please enter a valid email address', 'warning');
      return;
    }
    // No newsletter service is connected yet, so nothing is saved.
    notify('Newsletter sign-up is coming soon, in shaa Allah.', { type: 'info', title: 'Thank you for your interest!' });
    setEmail('');
  };

  return (
    <footer className="ft">
      {/* Top strip: logo · Join in socials · Join Community */}
      <div className="ft-top">
        <div className="container ft-top-inner">
          <Link to="/" className="nav-brand ft-brand" aria-label="Central Mosque home">
            <span className="nav-brand-mark" lang="ar" aria-hidden="true">مسجد</span>
            <span className="nav-brand-text">
              <b><span>Central</span> <em>Mosque</em></b>
              <small>Masjid &amp; Islamic Shop</small>
            </span>
          </Link>

          <div className="ft-join">
            <span>Join in:</span>
            <div className="ft-social">
              {MOSQUE.footerSocial.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                  <Icon name={s.name} size={14} fill={s.stroke ? 'none' : 'currentColor'} strokeWidth={s.stroke ? 2 : 0} />
                </a>
              ))}
            </div>
          </div>

          <Link to="/events" className="rm-btn-solid ft-cta">Join Community</Link>
        </div>
      </div>

      {/* Main area */}
      <div className="ft-main">
        <Mosque className="ft-mosque" color="#e6e6e6" windowColor="#eeeeee" />
        <div className="container ft-grid">
          <div className="ft-about">
            <h2>Central Mosque Islamic <em>Charitable Foundation</em></h2>
            <p className="ft-news-label">{/* Font Awesome 6 "paper-plane" (solid) — FA Free, CC BY 4.0 */}
              <svg className="ft-plane" viewBox="0 0 512 512" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path d="M498.1 5.6c10.1 7 15.4 19.1 13.5 31.2l-64 416c-1.5 9.7-7.4 18.2-16 23s-18.9 5.4-28 1.6L284 427.7l-68.5 74.1c-8.9 9.7-22.9 12.9-35.2 8.1S160 493.2 160 480V396.4c0-4 1.5-7.8 4.2-10.7L331.8 202.8c5.8-6.3 5.6-16-.4-22s-15.7-6.4-22-.7L106 360.8 17.7 316.6C7.1 311.3 .3 300.7 0 288.9s5.9-22.8 16.1-28.7l448-256c10.7-6.1 23.9-5.5 34 1.4z" />
              </svg> Stay up to date with our latest news and products.</p>
            <form className="ft-news" onSubmit={subscribe} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                aria-label="Email address"
              />
              <button type="submit" className="rm-btn-solid">Subscribe</button>
            </form>
          </div>

          <nav className="ft-links" aria-label="Footer">
            {LINKS.map((col, i) => (
              <ul key={i}>
                {col.map((l) => <li key={l.label}><Link to={l.to}>{l.label}</Link></li>)}
              </ul>
            ))}
          </nav>

          <address className="ft-contact">
            <p>{MOSQUE.address.map((line) => <span key={line}>{line}</span>)}</p>
            <div>
              <b>Email Address:</b>
              <a href={`mailto:${MOSQUE.email}`}>{MOSQUE.email}</a>
            </div>
            <div>
              <b>Phone No:</b>
              <a href={`tel:${MOSQUE.phone.replace(/\s/g, '')}`}>{MOSQUE.phone}</a>
            </div>
          </address>
        </div>

        <div className="container ft-bottom">
          <span>Copyright © <b>Central Mosque {new Date().getFullYear()}</b>. All Rights Reserved.</span>
          <span className="ft-bottom-line" aria-hidden="true" />
          <nav aria-label="Legal">
            {LEGAL.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
