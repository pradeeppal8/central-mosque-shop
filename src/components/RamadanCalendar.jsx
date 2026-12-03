import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { MOSQUE } from '../data/mosque';

// ---- Ramadan timetable (edit here) ----------------------------------------------
// Times below are ESTIMATES that move evenly from the first to the last day.
// For the real timetable, replace DAYS with your masjid's official Sehri / Iftar list,
// e.g. [{ sehri: '05:43', iftar: '17:08' }, ...] — one entry per day, 24-hour "HH:MM".
const DAYS_IN_RAMADAN = 30;
const FIRST = { sehri: '05:43', iftar: '17:08' };
const LAST = { sehri: '04:47', iftar: '18:02' };

const toMin = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};
const to12 = (mins) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};

const DAYS = Array.from({ length: DAYS_IN_RAMADAN }, (_, i) => {
  const f = DAYS_IN_RAMADAN === 1 ? 0 : i / (DAYS_IN_RAMADAN - 1);
  const lerp = (a, b) => Math.round(toMin(a) + (toMin(b) - toMin(a)) * f);
  const date = new Date(MOSQUE.ramadanStart);
  date.setDate(date.getDate() + i);
  return { day: i + 1, date, sehri: to12(lerp(FIRST.sehri, LAST.sehri)), iftar: to12(lerp(FIRST.iftar, LAST.iftar)) };
});

const fmtDate = (d) =>
  `${d.toLocaleDateString('en-US', { weekday: 'short' })} - ${d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;

const sameDay = (a, b) => a.toDateString() === b.toDateString();

// How many cards are visible — must match the --per values in styles.css.
function usePerView() {
  const get = () => {
    const w = window.innerWidth;
    if (w <= 520) return 1;
    if (w <= 760) return 2;
    if (w <= 1000) return 3;
    if (w <= 1200) return 4;
    return 5;
  };
  const [per, setPer] = useState(get);
  useEffect(() => {
    const onResize = () => setPer(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return per;
}

export default function RamadanCalendar() {
  const per = usePerView();
  const todayIdx = DAYS.findIndex((d) => sameDay(d.date, new Date()));
  const maxIdx = Math.max(0, DAYS.length - per);
  // During Ramadan, open on today's card; otherwise start at day 1.
  const [idx, setIdx] = useState(() => Math.max(0, Math.min(todayIdx, DAYS.length - 1)));
  const clamped = Math.min(idx, maxIdx);

  const go = (dir) => setIdx(Math.max(0, Math.min(maxIdx, clamped + dir)));

  const touch = useRef(null);

  return (
    <section className="container rc-section" id="ramadan-timetable" aria-label={`Ramadan ${MOSQUE.ramadanYear} Sehri and Iftar timetable`}>
      <div className="rc-slider">
        <button type="button" className="rc-nav rc-prev" onClick={() => go(-1)} disabled={clamped === 0} aria-label="Previous days">
          <Icon name="chevronsRight" size={18} strokeWidth={2.6} style={{ transform: 'scaleX(-1)' }} />
        </button>

        <div
          className="rc-viewport"
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }}
        >
          <ol className="rc-track" style={{ '--i': clamped }}>
            {DAYS.map((d, i) => {
              const visible = i >= clamped && i < clamped + per;
              return (
                <li key={d.day} className={`rc-card ${i === todayIdx ? 'today' : ''}`} aria-hidden={!visible || undefined}>
                  <h3>Ramzan {d.day}.</h3>
                  <span className="rc-date">{fmtDate(d.date)}</span>
                  <div className="rc-row rc-sehri"><span>Sehri:</span><b>{d.sehri}</b></div>
                  <div className="rc-row rc-iftar"><span>Iftar:</span><b>{d.iftar}</b></div>
                </li>
              );
            })}
          </ol>
        </div>

        <button type="button" className="rc-nav rc-next" onClick={() => go(1)} disabled={clamped >= maxIdx} aria-label="Next days">
          <Icon name="chevronsRight" size={18} strokeWidth={2.6} />
        </button>
      </div>
    </section>
  );
}
