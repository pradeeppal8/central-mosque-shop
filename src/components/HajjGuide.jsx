import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

// ---- Content (edit here) ------------------------------------------------------
const GUIDE = [
  {
    q: 'What Are The 5 Steps Of Wudu (Ablution)?',
    steps: ['Make the intention and say Bismillah.', 'Wash both hands three times.', 'Rinse the mouth and nose.', 'Wash the face and both arms to the elbows.', 'Wipe the head and wash both feet.'],
  },
  {
    q: 'What Are The 5 Steps Of Salah (Prayer)?',
    steps: ['Intention and Takbir.', 'Recite Al-Fatiha and a Surah.', 'Perform Ruku and Sujood.', 'Sit for Tashahhud.', 'End with Tasleem.'],
  },
  {
    q: 'What Are The 5 Steps Of Ghusl (Purification)?',
    steps: ['Make the intention.', 'Wash the hands and private parts.', 'Perform wudu.', 'Pour water over the head three times.', 'Wash the whole body, starting with the right side.'],
  },
  {
    q: 'What Are The 5 Steps Of Tawaf (Kaaba Circling)?',
    steps: ['Be in a state of wudu (and ihram for Hajj/Umrah).', 'Begin at the Black Stone (Hajar al-Aswad).', 'Circle the Kaaba anticlockwise seven times.', 'Pray two rak‘ahs behind Maqam Ibrahim.', 'Drink Zamzam water.'],
  },
];

// Right-hand "Islamic Webinars" slider — replace images/titles with your real posters.
const WEBINARS = [
  { date: 'Jan 16, 2027', image: '/images/poster-happy-ramadan.png', title: 'Preparing your heart for Ramadan', author: 'Imam Abdullah' },
  { date: 'Jan 30, 2027', image: '/images/poster-islamic-fair.png', title: 'Holding the 9th session of our Weekly Webinar', author: 'Ustadha Maryam' },
  { date: 'Feb 13, 2027', image: '/images/poster-islamic-fair-2.png', title: 'Islamic Fair: expos, talks and family activities', author: 'Shaykh Yusuf' },
];

// Right-hand green "Islamic Guide" slider — replace with your real posters / links.
const GUIDES = [
  { image: '/images/poster-hajj-umrah-dark.png', text: 'Experience Hajj from London with our trusted, scholar-led Hajj package', to: '/pilgrimage' },
  { image: '/images/poster-hajj-umrah-light.png', text: 'Umrah in Ramadan: three group departures across the blessed month', to: '/pilgrimage' },
  { image: '/images/poster-ramadhan-promo.png', text: 'Ramadan special offers in our shop — every order supports the masjid', to: '/shop' },
];

const AUTO_MS = 3500;

const SLIDE_MS = 900; // must match the .hg-poster-track transition time in styles.css

// Endless forward loop: moves one slide every `ms` and never rewinds. After the copy of the first
// slide (added at the end of each track) slides in, it silently snaps back to the real first slide.
// Keeps running on mouse hover; only pauses while a keyboard user is focused inside, and is off
// for reduced-motion users.
function useLoopSlide(n, ms) {
  const [idx, setIdx] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setIdx((i) => i + 1), ms);
    return () => clearInterval(id);
  }, [paused, ms]);

  useEffect(() => {
    if (idx < n) return undefined;
    const t = setTimeout(() => {
      setAnimate(false);
      setIdx(0);
    }, SLIDE_MS + 50);
    return () => clearTimeout(t);
  }, [idx, n]);

  useEffect(() => {
    if (animate) return undefined;
    const t = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(t);
  }, [animate]);

  const go = (i) => {
    setAnimate(true);
    setIdx(i);
  };
  const focusPause = { onFocus: () => setPaused(true), onBlur: () => setPaused(false) };
  return { idx, animate, go, focusPause };
}

function Dots({ count, idx, setIdx, label }) {
  return (
    <div className="hg-dots">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          className={i === idx ? 'active' : ''}
          onClick={(e) => { e.preventDefault(); setIdx(i); }}
          aria-label={`Show ${label} ${i + 1}`}
          aria-current={i === idx || undefined}
        />
      ))}
    </div>
  );
}

function Accordion() {
  const [open, setOpen] = useState(1);
  return (
    <div className="hg-acc">
      {GUIDE.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className={`hg-item ${isOpen ? 'open' : ''}`} key={item.q}>
            <button
              type="button"
              className="hg-q"
              aria-expanded={isOpen}
              aria-controls={`hg-a-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span className="hg-icon" aria-hidden="true"><Icon name="chevronsRight" size={16} strokeWidth={2.6} /></span>
              {item.q}
            </button>
            <div className="hg-a" id={`hg-a-${i}`} role="region" hidden={!isOpen}>
              <ol>
                {item.steps.map((s, n) => (
                  <li key={s}><b>Step {n + 1}</b> – {s}</li>
                ))}
              </ol>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Both cards share ONE position, so their posters slide together. Each track has a copy of its
// first poster at the end, which makes the endless loop seamless (WEBINARS and GUIDES should have
// the same number of items).
function trackStyle(pos, animate) {
  return { transform: `translateX(-${pos * 100}%)`, transition: animate ? undefined : 'none' };
}

function WebinarCard({ pos, animate, go }) {
  const n = WEBINARS.length;
  const i0 = pos % n;
  const w = WEBINARS[i0];
  const slides = [...WEBINARS, WEBINARS[0]];
  return (
    <article className="hg-card hg-webinar" aria-roledescription="carousel" aria-label="Islamic webinars">
      <span className="hg-card-label">Islamic Webinars</span>
      <div className="hg-poster-viewport">
        <div className="hg-poster-track" style={trackStyle(pos, animate)}>
          {slides.map((s, i) => (
            <div className="hg-poster" key={i} aria-hidden={i !== pos || undefined}>
              <img src={s.image} alt="" loading="lazy" />
              <span className="hg-date">{s.date}</span>
            </div>
          ))}
        </div>
      </div>
      <h3 className="hg-title" aria-live="polite">{w.title}</h3>
      <div className="hg-meta">
        <span><Icon name="user" size={16} strokeWidth={1.6} /> By {w.author}</span>
        <Dots count={n} idx={i0} setIdx={go} label="slide" />
      </div>
    </article>
  );
}

function GuideCard({ pos, animate }) {
  const i0 = pos % GUIDES.length;
  const g = GUIDES[i0];
  const slides = [...GUIDES, GUIDES[0]];
  return (
    <article className="hg-card hg-guide" aria-roledescription="carousel" aria-label="Islamic guides">
      <span className="hg-card-label">Islamic Guide</span>
      <Link to={g.to} className="hg-poster-viewport" aria-label={g.text}>
        <div className="hg-poster-track" style={trackStyle(pos, animate)}>
          {slides.map((s, i) => (
            <div className="hg-poster" key={i} aria-hidden={i !== pos || undefined}>
              <img src={s.image} alt="" loading="lazy" />
            </div>
          ))}
        </div>
      </Link>
      <Link to={g.to} className="hg-guide-text" aria-live="polite">{g.text}</Link>
    </article>
  );
}

export default function HajjGuide() {
  const { idx, animate, go, focusPause } = useLoopSlide(WEBINARS.length, AUTO_MS);

  return (
    <section className="container hg-section" aria-labelledby="hg-title">
      <div className="hg-left">
        <span className="hg-eyebrow">Hajj guide: step by step guide</span>
        <h2 id="hg-title">How to Perform Hajj</h2>
        <Accordion />
      </div>

      <div className="hg-cards" {...focusPause}>
        <WebinarCard pos={idx} animate={animate} go={go} />
        <GuideCard pos={idx} animate={animate} />
      </div>
    </section>
  );
}
