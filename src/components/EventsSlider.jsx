import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { EVENTS } from '../data/events';

// Events live in src/data/events.js (re-exported here for older imports).
export { EVENTS };

const AUTO_MS = 3500; // auto-scroll: move 1 slide every 3.5 s (paused on hover / focus)
const SLIDE_MS = 600; // must match the .ev-track transition time in styles.css

function useNow(ms = 30000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

const pad = (v) => String(v).padStart(2, '0');

function Countdown({ to, now }) {
  const secs = Math.floor(Math.max(0, new Date(to).getTime() - now) / 1000);
  const parts = [
    [Math.floor(secs / 86400), 'Days'],
    [pad(Math.floor((secs % 86400) / 3600)), 'Hours'],
    [pad(Math.floor((secs % 3600) / 60)), 'Min'],
    [pad(secs % 60), 'Sec'],
  ];
  return (
    <div className="ev-count" aria-hidden="true">
      {parts.map(([v, l]) => (
        <span key={l}><b>{v}</b>{l}</span>
      ))}
    </div>
  );
}

function EventCard({ ev, showCountdown, now, hidden }) {
  return (
    <Link
      to={ev.to}
      className={`ev-card ${showCountdown ? 'has-count' : ''}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      draggable="false"
    >
      <img src={ev.image} alt="" loading="lazy" style={{ objectPosition: ev.imagePos || 'center' }} draggable="false" />
      {showCountdown && <Countdown to={ev.start} now={now} />}
      <div className="ev-body">
        <span className="ev-date">{ev.dates}</span>
        <h3>{ev.title}</h3>
        <span className="ev-line" aria-hidden="true" />
        <p>{ev.text}</p>
      </div>
    </Link>
  );
}

export default function EventsSlider() {
  const now = useNow(1000); // ticks every second for the countdowns
  const n = EVENTS.length;
  // Render the list twice so the slider can loop forever without a visible jump.
  const slides = [...EVENTS, ...EVENTS];
  const [idx, setIdx] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const lastMove = useRef(0);


  const go = useCallback((dir) => {
    const t = Date.now();
    if (t - lastMove.current < SLIDE_MS) return; // ignore clicks while a slide is moving
    lastMove.current = t;
    if (dir < 0 && idx === 0) {
      // Jump (without animation) to the copy, then slide back one.
      setAnimate(false);
      setIdx(n);
      setTimeout(() => {
        setAnimate(true);
        setIdx(n - 1);
      }, 40);
    } else {
      setAnimate(true);
      setIdx((i) => i + dir);
    }
  }, [idx, n]);

  // After sliding onto the copied half, silently snap back to the matching original slide.
  useEffect(() => {
    if (idx < n) return undefined;
    const t = setTimeout(() => {
      setAnimate(false);
      setIdx((i) => i - n);
    }, SLIDE_MS + 30);
    return () => clearTimeout(t);
  }, [idx, n]);
  // Re-enable the animation right after a silent snap.
  useEffect(() => {
    if (animate) return undefined;
    const t = setTimeout(() => setAnimate(true), 40);
    return () => clearTimeout(t);
  }, [animate]);

  // Auto-scroll one slide at a time.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => go(1), AUTO_MS);
    return () => clearInterval(id);
  }, [paused, go]);

  // Swipe on touch screens.
  const touch = useRef(null);
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; setPaused(true); };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touch.current = null;
    setPaused(false);
  };

  return (
    <section className="container ev-section" aria-roledescription="carousel" aria-label="Upcoming events">
      <div className="ev-head">
        <div>
          <span className="cm-eyebrow">Click a poster to view the event</span>
          <h2>Take a look at our <em>upcoming events</em></h2>
        </div>
        <div className="ev-nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous event">
            <Icon name="chevronsRight" size={18} strokeWidth={2.6} style={{ transform: 'scaleX(-1)' }} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next event">
            <Icon name="chevronsRight" size={18} strokeWidth={2.6} />
          </button>
        </div>
      </div>

      <div
        className="ev-viewport"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="ev-track"
          style={{ '--i': idx, transition: animate ? undefined : 'none' }}
        >
          {slides.map((ev, i) => (
            <div className="ev-slide" key={i}>
              <EventCard
                ev={ev}
                now={now}
                hidden={i >= n}
                showCountdown={new Date(ev.start).getTime() > now}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
