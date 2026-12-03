import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';

// ---- Content (edit here) ---------------------------------------------------
// NOTE: the figures below are sample numbers — replace them with your masjid's real figures.
const CONTENT = {
  eyebrow: "We'd love for you to be a part of our community",
  title: 'Aims to bring people together to provide services and projects inspired by ',
  highlight: 'faith to local communities',
  paragraphs: [
    'The Fourth Pillar of Islam is Sawm, or fasting. Fasting takes place during the month of Ramadan, which is a holy month in the Islamic calendar (lunar calendar).',
    'Muslims abstain from sinful speech and behaviour during Ramadan, fasting from dawn until sunset.',
  ],
  stats: [
    { value: 12, suffix: ' Million', label: 'Meals Provided', text: 'Last year in Ramadan we donated a total of 12 million meals internationally.' },
    { value: 34800, suffix: '+', label: 'Children Sponsored', text: 'Every year we sponsor 34,800 children internationally.' },
  ],
  // Images: big circle + three small circles along the yellow arc (top, middle, bottom).
  // Replace with your own photos in /public/images/ whenever you like.
  bigImage: '/images/community-main.png',
  small: [
    { type: 'image', src: '/images/community-1.png', pos: 'center' },
    { type: 'image', src: '/images/community-2.png', pos: 'center' },
    { type: 'image', src: '/images/community-3.png', pos: 'center' },
  ],
};

// Counts up from 0 the first time the number scrolls into view.
export function CountUp({ value, suffix = '', className = 'cm-num' }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(value);
      return undefined;
    }
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - start) / 1600);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return <strong ref={ref} className={className}>{n.toLocaleString('en-US')}{suffix}</strong>;
}

export default function CommunitySection() {
  const c = CONTENT;
  const [zoom, setZoom] = useState(null); // src of the image shown in the lightbox
  return (
    <section className="container cm-section">
      <header className="cm-head">
        <span className="cm-eyebrow">{c.eyebrow}</span>
        <h2>
          {c.title}
          <em>{c.highlight}</em>
        </h2>
      </header>

      <div className="cm-grid">
        <div className="cm-text">
          {c.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          {c.stats.map((s) => (
            <div className="cm-stat" key={s.label}>
              <CountUp value={s.value} suffix={s.suffix} />
              <p><b>{s.label} -</b> {s.text}</p>
            </div>
          ))}
        </div>

        <div className="cm-art">
          {/* Layout measured from the reference (725 × 530); circles are positioned in % of this box */}
          <svg className="cm-arc" viewBox="135 32 143.4 450" preserveAspectRatio="none" aria-hidden="true">
            <path d="M274.4 36 A248 248 0 0 0 274.4 478" />
          </svg>
          <button type="button" className="cm-big cm-zoomable" onClick={() => setZoom(c.bigImage)} aria-label="View larger image">
            <img src={c.bigImage} alt="" loading="lazy" />
            <span className="cm-zoom" aria-hidden="true"><Icon name="search" size={22} strokeWidth={2.4} /></span>
          </button>
          {c.small.map((s, i) =>
            s.type === 'arabic' ? (
              <div className={`cm-small cm-small-${i + 1}`} key={i} style={{ background: s.bg }} aria-hidden="true">
                <span lang="ar">{s.text}</span>
              </div>
            ) : (
              <button
                type="button"
                className={`cm-small cm-small-${i + 1} cm-zoomable`}
                key={i}
                style={{ background: s.bg }}
                onClick={() => setZoom(s.src)}
                aria-label="View larger image"
              >
                <img src={s.src} alt="" loading="lazy" style={{ objectPosition: s.pos, objectFit: s.contain ? 'contain' : 'cover' }} />
                <span className="cm-zoom" aria-hidden="true"><Icon name="search" size={18} strokeWidth={2.4} /></span>
              </button>
            )
          )}
        </div>
      </div>

      {zoom && <Lightbox src={zoom} onClose={() => setZoom(null)} />}
    </section>
  );
}

// Full-screen image viewer opened from the zoom icon. Closes on click, × or Escape.
function Lightbox({ src, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);
  return createPortal(
    <div className="cm-lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={onClose}>
      <button type="button" className="cm-lightbox-close" aria-label="Close" autoFocus>
        <Icon name="x" size={20} strokeWidth={2.4} />
      </button>
      <img src={src} alt="" onClick={(e) => e.stopPropagation()} />
    </div>,
    document.body
  );
}
