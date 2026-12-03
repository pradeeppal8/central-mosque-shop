import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../components/Icon';
import { useStore } from '../context/StoreContext';
import { request } from '../api';
import { MOSQUE, PRAYERS, JUMUAH } from '../data/mosque';
import { CAMPAIGNS } from '../data/campaigns';
import { EVENTS } from '../data/events';

// "Home - Video" style home page (orange theme). Content is edited in the constants below
// and in src/data (mosque.js, campaigns.js, events.js).

// Optional background video: drop an .mp4 into /public/video/ and set its path here.
// Until then the poster photo is shown.
const HERO = {
  video: '',
  poster: '/images/trust-mosque.png',
  title: 'Discover Islamic Beliefs With Ulamah Here',
  audio: { title: 'Surah Fatiha', subtitle: '(Tilawat & Translation)', src: '/audio/surah-fatiha.mp3' },
};

const SERVICES = [
  { title: 'Community Service', image: '/images/campaign-donation-boxes.png', to: '/campaigns' },
  { title: 'Special Child Care', image: '/images/campaign-education.png', to: '/campaigns/eid-gifts-orphans' },
  { title: 'Quran Classes', image: '/images/campaign-quran-reading-wide.png', to: '/campaigns/childrens-quran-classes' },
  { title: 'Building Upgrades', image: '/images/event-ramadan.png', to: '/campaigns/masjid-roof-repair' },
];

const PILLARS = [
  { name: 'Shahadah', sub: 'Faith', icon: 'checkCircle' },
  { name: 'Salah', sub: 'Prayer', icon: 'prayer' },
  { name: 'Sawm', sub: 'Fasting', icon: 'moonStar' },
  { name: 'Zakat', sub: 'Almsgiving', icon: 'handHeart' },
  { name: 'Hajj', sub: 'Pilgrimage', icon: 'kaaba' },
];

const money = (n) => `${MOSQUE.donation.currency}${Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
const to12h = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
const toMin = (t) => t.split(':').map(Number).reduce((h, m) => h * 60 + m);
const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function Heading({ eyebrow, title, light }) {
  return (
    <header className={`hv-head ${light ? 'light' : ''}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <img src="/images/ph-ornament.png" alt="" width="128" height="9" aria-hidden="true" />
    </header>
  );
}

/* ---------------- Hero + audio bar ---------------- */

function AudioBar() {
  const { notify } = useStore();
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState({ cur: 0, dur: 0 });
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  const play = async () => {
    try {
      await ref.current.play();
    } catch {
      notify('Recitation audio is not available right now.', 'warning');
    }
  };
  const seek = (d) => { if (ref.current) ref.current.currentTime = Math.max(0, ref.current.currentTime + d); };
  const stop = () => { if (ref.current) { ref.current.pause(); ref.current.currentTime = 0; } };

  return (
    <div className="hv-audio">
      <audio
        ref={ref}
        src={HERO.audio.src}
        preload="none"
        muted={muted}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setT({ cur: e.currentTarget.currentTime, dur: e.currentTarget.duration || 0 })}
        onLoadedMetadata={(e) => setT({ cur: 0, dur: e.currentTarget.duration || 0 })}
      />
      <span className="hv-audio-logo" lang="ar" aria-hidden="true">مسجد</span>
      <div className="hv-audio-title"><b>{HERO.audio.title}</b> <small>{HERO.audio.subtitle}</small></div>
      <div className="hv-audio-ctrls">
        <button type="button" onClick={() => seek(-10)} aria-label="Back 10 seconds"><Icon name="rewind" size={12} fill="currentColor" strokeWidth={0} /></button>
        <button type="button" onClick={play} aria-label="Play" className={playing ? 'on' : ''}><Icon name="play" size={12} fill="currentColor" strokeWidth={0} /></button>
        <button type="button" onClick={() => ref.current?.pause()} aria-label="Pause"><Icon name="pause" size={12} fill="currentColor" strokeWidth={0} /></button>
        <button type="button" onClick={() => seek(10)} aria-label="Forward 10 seconds"><Icon name="forward" size={12} fill="currentColor" strokeWidth={0} /></button>
        <button type="button" onClick={stop} aria-label="Stop"><Icon name="stop" size={11} fill="currentColor" strokeWidth={0} /></button>
      </div>
      <div className="hv-audio-progress">
        <span className="hv-bar"><i style={{ width: t.dur ? `${(t.cur / t.dur) * 100}%` : 0 }} /></span>
        <span className="hv-times"><span>{fmt(t.cur)}</span><span>{fmt(t.dur)}</span></span>
      </div>
      <button type="button" className="hv-audio-vol" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
        <Icon name={muted ? 'volumeX' : 'volume'} size={20} strokeWidth={2} />
      </button>
    </div>
  );
}

function Hero() {
  return (
    <section className="hv-hero">
      {HERO.video ? (
        <video className="hv-hero-bg" src={HERO.video} poster={HERO.poster} autoPlay muted loop playsInline aria-hidden="true" />
      ) : (
        <img className="hv-hero-bg" src={HERO.poster} alt="" aria-hidden="true" />
      )}
      <div className="container hv-hero-inner">
        <p className="hv-bismillah" lang="ar">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <h1>{HERO.title}</h1>
        <Link to="/about" className="hv-btn-ghost">Learn More</Link>
      </div>
      <div className="container hv-audio-wrap"><AudioBar /></div>
    </section>
  );
}

/* ---------------- About ---------------- */

function About() {
  return (
    <section className="container hv-about">
      <div className="hv-about-img"><img src="/images/trust-mosque.png" alt="Central Mosque" loading="lazy" /></div>
      <div className="hv-about-text">
        <span className="hv-eyebrow">Our History</span>
        <h2>About Islamic Center</h2>
        <img src="/images/ph-ornament.png" alt="" width="128" height="9" aria-hidden="true" />
        <p>
          Central Mosque has served our community for many years as a place of prayer, learning and support. Our doors are
          open to everyone — for the five daily prayers, Jumu’ah, classes for children and adults, and help for families in need.
        </p>
        <p>Visit our premises, join a class or volunteer with one of our teams — there is a place for everyone here.</p>
        <Link to="/about" className="hv-btn">Read More</Link>
      </div>
    </section>
  );
}

/* ---------------- Namaz timings + donation ---------------- */

function NamazTimings() {
  const d = new Date();
  const now = d.getHours() * 60 + d.getMinutes();
  const isFriday = d.getDay() === 5;
  const next = (PRAYERS.find((p) => toMin(p.jamaat) >= now) || PRAYERS[0]).name;
  const cols = [...PRAYERS.map((p) => ({ ...p, jumuah: false })), { name: 'Jumuah', begins: JUMUAH[0].begins, jamaat: JUMUAH[0].jamaat, jumuah: true, icon: 'sun' }];

  return (
    <div className="hv-namaz" id="namaz-timings">
      {cols.map((p) => {
        const active = p.jumuah ? isFriday : p.name === next && !isFriday;
        return (
          <div key={p.name} className={`hv-namaz-col ${p.jumuah ? 'jumuah' : ''} ${active ? 'next' : ''}`}>
            <Icon name={p.icon} size={40} strokeWidth={1.5} className="hv-namaz-icon" />
            <h3>{p.name}</h3>
            <p>Begins: <b>{to12h(p.begins)}</b></p>
            <p>Iqamah: <b>{to12h(p.jamaat)}</b></p>
          </div>
        );
      })}
    </div>
  );
}

function Donation() {
  const open = CAMPAIGNS.filter((c) => new Date(`${c.ends}T23:59:59`) > new Date());
  const [i, setI] = useState(0);
  const [totals, setTotals] = useState({});
  useEffect(() => {
    request('/campaign-totals').then(setTotals).catch(() => setTotals({}));
  }, []);
  const c = open[i % open.length];
  if (!c) return null;
  const raised = totals[c.title] || 0;
  const pct = Math.min(100, Math.round((raised / c.goal) * 100));

  return (
    <div className="hv-donate">
      <div className="hv-donate-img">
        {open.map((o) => <img key={o.slug} src={o.heroImage || o.image} alt="" className={o.slug === c.slug ? 'active' : ''} loading="lazy" />)}
        <button type="button" className="hv-arrow left" onClick={() => setI((x) => x + 1)} aria-label="Next campaign"><Icon name="chevronRight" size={15} strokeWidth={2.8} /></button>
        <button type="button" className="hv-arrow right" onClick={() => setI((x) => (x - 1 + open.length) % open.length)} aria-label="Previous campaign"><Icon name="chevronRight" size={15} strokeWidth={2.8} style={{ transform: 'scaleX(-1)' }} /></button>
      </div>
      <div className="hv-donate-text">
        <span className="hv-eyebrow">Help Our Cause</span>
        <h2>Make Your Donation</h2>
        <img src="/images/ph-ornament.png" alt="" width="128" height="9" aria-hidden="true" />
        <div className="hv-amounts">
          {[50, 100, 150, 200].map((a) => <Link key={a} to={`/donate?campaign=${c.slug}`}>{money(a)}</Link>)}
        </div>
        <ul className="hv-causes">
          {open.slice(0, 4).map((o) => <li key={o.slug}><Link to={`/campaigns/${o.slug}`}>{o.title}</Link></li>)}
        </ul>
        <h3><Link to={`/campaigns/${c.slug}`}>{c.title}</Link></h3>
        <div className="cg-progress hv-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${pct}% of goal`}>
          <i style={{ width: `${pct}%` }} />
          <b style={{ left: `clamp(17px, ${pct}%, calc(100% - 17px))` }}>{pct}%</b>
        </div>
        <div className="hv-amounts-row"><span>Pledged: <b>{money(raised)}</b></span><span>Goal: <b>{money(c.goal)}</b></span></div>
        <Link to={`/donate?campaign=${c.slug}`} className="hv-btn">Donate Now</Link>
      </div>
    </div>
  );
}

/* ---------------- Services / pillars / blog ---------------- */

function Services() {
  return (
    <section className="container hv-section">
      <Heading eyebrow="What We Offer" title="Our Services" />
      <div className="hv-services">
        {SERVICES.map((s) => (
          <Link to={s.to} className="hv-service" key={s.title}>
            <span className="hv-service-img"><img src={s.image} alt="" loading="lazy" /></span>
            <span className="hv-service-title">{s.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="hv-pillars">
      <img className="hv-pillars-bg" src="/images/page-hero-mosque-night.png" alt="" aria-hidden="true" />
      <div className="container">
        <Heading eyebrow="About Essential" title="Pillars of Islam" light />
        <ol className="hv-pillar-list">
          {PILLARS.map((p) => (
            <li key={p.name}>
              <span className="hv-pillar-icon"><Icon name={p.icon} size={44} strokeWidth={1.2} /></span>
              <b>{p.name}</b>
              <small>({p.sub})</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BlogEvents() {
  const posts = CAMPAIGNS.slice(0, 2);
  const events = EVENTS.slice(0, 3);
  return (
    <section className="hv-blog">
      <div className="container">
        <Heading eyebrow="Campaigns & Events" title="Our News & Events" />
        <div className="hv-blog-grid">
          <div className="hv-posts">
            {posts.map((p) => (
              <article className="hv-post" key={p.slug}>
                <Link to={`/campaigns/${p.slug}`} className="hv-post-img" tabIndex={-1} aria-hidden="true"><img src={p.image} alt="" loading="lazy" /></Link>
                <div>
                  <h3><Link to={`/campaigns/${p.slug}`}>{p.title}</Link></h3>
                  <p className="hv-meta">
                    <span><Icon name="calendar" size={12} strokeWidth={2} /> Ends {fmtDate(p.ends)}</span>
                    <span><Icon name="user" size={12} strokeWidth={2} /> {p.organiser}</span>
                  </p>
                  <p className="hv-post-text">{p.text}</p>
                  <Link to={`/campaigns/${p.slug}`} className="hv-more">View Details</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="hv-events">
            {events.map((e) => {
              const d = new Date(e.start);
              return (
                <article className="hv-event" key={e.slug}>
                  <img src={e.image} alt="" loading="lazy" aria-hidden="true" />
                  <div className="hv-event-date"><b>{d.getDate()}</b>{d.toLocaleDateString('en-US', { month: 'short' })}</div>
                  <div>
                    <h3><Link to={e.to}>{e.title}</Link></h3>
                    <p className="hv-meta">
                      <span><Icon name="mapPin" size={12} strokeWidth={2} /> {e.location}</span>
                      <span><Icon name="clock" size={12} strokeWidth={2} /> {e.time}</span>
                    </p>
                    <Link to={e.to} className="hv-more">Event Details</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeVideo() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <div className="hv">
      <Hero />
      <About />
      <section className="hv-section hv-namaz-section">
        <div className="container"><Heading eyebrow="Associated Mosque" title="Namaz Timings" /></div>
        <NamazTimings />
        <Donation />
      </section>
      <Services />
      <Pillars />
      <BlogEvents />
    </div>
  );
}
