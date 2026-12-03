import { Link } from 'react-router-dom';
import Icon from './Icon';
import { MOSQUE } from '../data/mosque';

// Top strips used by the "Home - Video" style (orange theme).
// The orange menu bar itself is the normal <Navbar> with the `nav-orange` look.
export const ORANGE_PAGES = ['/home-video'];

export default function OrangeHeader() {
  return (
    <>
      {/* Brown info strip */}
      <div className="oh-top">
        <div className="container oh-top-inner">
          <span><Icon name="mapPin" size={14} strokeWidth={2} /> {MOSQUE.address.slice(0, 2).join(', ')}</span>
          <span className="oh-sep" aria-hidden="true" />
          <span><Icon name="clock" size={14} strokeWidth={2} /> {MOSQUE.officeHours[0]}</span>
          <span className="oh-spacer" />
          <Link to="/home-video#namaz-timings" className="oh-link"><Icon name="moonStar" size={14} strokeWidth={1.8} /> Namaz Timings</Link>
          <span className="oh-follow">
            Follow Us:
            {MOSQUE.social.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                <Icon name={s.name} size={s.name === 'youtubeFill' ? 15 : 12} fill="currentColor" strokeWidth={0} />
              </a>
            ))}
          </span>
        </div>
      </div>

      {/* White strip: logo + quick info + donate */}
      <div className="oh-mid">
        <div className="container oh-mid-inner">
          <Link to="/" className="nav-brand ft-brand" aria-label="Central Mosque home">
            <span className="nav-brand-mark" lang="ar" aria-hidden="true">مسجد</span>
            <span className="nav-brand-text">
              <b><span>Central</span> <em>Mosque</em></b>
              <small>Masjid &amp; Islamic Shop</small>
            </span>
          </Link>
          <div className="oh-info">
            <span><i><Icon name="calendar" size={15} strokeWidth={2} /></i> Info: <b>Ramadan starts 8th Feb</b></span>
            <a href={`tel:${MOSQUE.phone.replace(/\s/g, '')}`}><i><Icon name="phone" size={15} strokeWidth={2} /></i> Call Us: <b>{MOSQUE.phone}</b></a>
            <a href={`mailto:${MOSQUE.email}`}><i><Icon name="mail" size={15} strokeWidth={2} /></i> Email: <b>{MOSQUE.email}</b></a>
          </div>
          <Link to="/donate" className="oh-donate">Make Donation</Link>
        </div>
      </div>
    </>
  );
}
