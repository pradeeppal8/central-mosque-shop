import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useStore } from '../context/StoreContext';
import { JUMUAH, MOSQUE, PRAYERS } from '../data/mosque';

const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const to12h = (t) => {
  const [h, m] = t.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};

function nextPrayerName() {
  const d = new Date();
  const now = d.getHours() * 60 + d.getMinutes();
  return (PRAYERS.find((p) => toMinutes(p.jamaat) >= now) || PRAYERS[0]).name;
}

function PrayerTimes() {
  const [next, setNext] = useState(nextPrayerName);
  useEffect(() => {
    const id = setInterval(() => setNext(nextPrayerName()), 60000);
    return () => clearInterval(id);
  }, []);
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  return (
    <div className="rm-col rm-left" id="prayer-times">
      <div className="rm-prayer">
        <div className="rm-prayer-head">
          <span>Namaz Timing</span>
          <small>{today}</small>
        </div>
        <div className="rm-row rm-row-label" aria-hidden="true">
          <span>Prayer</span><span>Begins</span><span>Jamaat</span><span />
        </div>
        <ul>
          {PRAYERS.map((p) => (
            <li key={p.name} className={`rm-row ${p.name === next ? 'is-next' : ''}`}>
              <strong>{p.name}:</strong>
              <span>{to12h(p.begins)}</span>
              <span>{to12h(p.jamaat)}</span>
              <Icon name={p.icon} size={16} />
            </li>
          ))}
        </ul>
      </div>

      {JUMUAH.map((j) => (
        <div className="rm-row rm-jumuah" key={j.name}>
          <strong>{j.name}:</strong>
          <span>{to12h(j.begins)}</span>
          <span>{to12h(j.jamaat)}</span>
          <span />
        </div>
      ))}

      <a href={MOSQUE.timetableUrl} className="rm-btn-outline" download>
        {new Date().toLocaleDateString('en-GB', { month: 'long' })} Salah Timetable
      </a>
    </div>
  );
}

// Small accepted-card marks drawn in SVG (no external images).
function CardMarks() {
  return (
    <span className="rm-cards" aria-label="Visa, Mastercard, Maestro, American Express">
      <svg viewBox="0 0 40 26" aria-hidden="true">
        <rect width="40" height="26" rx="3" fill="#fff" stroke="#d6d6d6" />
        <text x="20" y="17.5" textAnchor="middle" fontSize="11" fontWeight="800" fontStyle="italic" fill="#1a1f71" fontFamily="Arial, sans-serif">VISA</text>
      </svg>
      <svg viewBox="0 0 40 26" aria-hidden="true">
        <rect width="40" height="26" rx="3" fill="#1d1d1d" />
        <circle cx="16" cy="12" r="7" fill="#eb001b" />
        <circle cx="24" cy="12" r="7" fill="#f79e1b" fillOpacity="0.9" />
        <text x="20" y="23.5" textAnchor="middle" fontSize="4.2" fontStyle="italic" fill="#fff" fontFamily="Arial, sans-serif">MasterCard</text>
      </svg>
      <svg viewBox="0 0 40 26" aria-hidden="true">
        <rect width="40" height="26" rx="3" fill="#1d1d1d" />
        <circle cx="16" cy="12" r="7" fill="#0099df" />
        <circle cx="24" cy="12" r="7" fill="#eb001b" fillOpacity="0.9" />
        <text x="20" y="23.5" textAnchor="middle" fontSize="4.2" fontStyle="italic" fill="#fff" fontFamily="Arial, sans-serif">Maestro</text>
      </svg>
      <svg viewBox="0 0 40 26" aria-hidden="true">
        <rect width="40" height="26" rx="3" fill="#2e77bc" />
        <text x="20" y="16.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff" fontFamily="Arial, sans-serif">AMEX</text>
      </svg>
    </span>
  );
}

export function ZakatCard() {
  const { notify } = useStore();
  const d = MOSQUE.donation;
  const money = (n) => `${d.currency}${n}`;
  const [amount, setAmount] = useState(d.defaultAmount ?? d.amounts[0]);
  const copyPayTo = async () => {
    try {
      await navigator.clipboard.writeText(d.payTo);
      notify(`${d.payTo} copied`);
    } catch {
      notify(d.payTo, 'info');
    }
  };

  return (
    <div className="rm-donate">
      <div className="rm-zakat" id="donate">
        <h3>{d.title}</h3>
        <p>{d.text}</p>
        <div className="rm-amounts" role="radiogroup" aria-label="Donation amount">
          {d.amounts.map((a) => (
            <button
              key={a}
              type="button"
              role="radio"
              aria-checked={amount === a}
              className={amount === a ? 'active' : ''}
              onClick={() => setAmount(a)}
            >
              {money(a)}
            </button>
          ))}
        </div>
        <p className="rm-cause">{d.cause}</p>
        <button
          type="button"
          className="rm-donate-btn"
          onClick={() => notify(`JazakAllah khair! Send ${money(amount)} via ${d.wordmark} to ${d.payTo}`)}
        >
          Donate Now
        </button>
      </div>

      <div className="rm-pay">
        <span className="rm-wordmark">{d.wordmark}<sup>®</sup></span>
        <button type="button" className="rm-payto" onClick={copyPayTo} title="Copy">
          {d.payTo}
        </button>
        <div className="rm-badge">
          <span className="rm-badge-title">
            {d.badge === 'PayPal' ? <><i>P</i> <b>Pay</b><em>Pal</em></> : <b>{d.badge}</b>}
          </span>
          <CardMarks />
        </div>
      </div>
    </div>
  );
}

function Recitation() {
  const { notify } = useStore();
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const { title, subtitle, src } = MOSQUE.recitation;

  const toggle = async () => {
    const el = audio.current;
    if (!el) return;
    if (playing) {
      el.pause();
      return;
    }
    try {
      await el.play();
    } catch {
      notify('Recitation audio is not available right now', 'warning');
    }
  };

  return (
    <div className="rm-audio">
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const { currentTime, duration } = e.currentTarget;
          setProgress(duration ? (currentTime / duration) * 100 : 0);
        }}
      />
      <button type="button" className="rm-play" onClick={toggle} aria-label={playing ? 'Pause recitation' : 'Play recitation'}>
        <Icon name={playing ? 'pause' : 'play'} size={16} fill="currentColor" strokeWidth={0} />
      </button>
      <div className="rm-audio-info">
        <strong>{title}</strong>
        <span>
          {subtitle} <em className="rm-live">LIVE</em>
        </span>
      </div>
      <Icon name="volume" size={16} className="rm-vol" />
      <div className="rm-progress" aria-hidden="true"><i style={{ width: `${progress}%` }} /></div>
    </div>
  );
}

export default function RamadanHero() {
  return (
    <section className="rm-hero">
      <div className="rm-bg" aria-hidden="true">
        <img src="/images/ramadan-hero.png" alt="" className="rm-bg-img" />
        <div className="rm-glow" />
      </div>

      <div className="container rm-grid">
        <PrayerTimes />

        <div className="rm-col rm-center fade-up">
          <img src="/images/ramadan-calligraphy.png" alt="Ramadan Kareem" className="rm-callig" width="405" height="337" />
          <h1>Ramadan Timetable {MOSQUE.ramadanYear}</h1>
          <p>
            Ramadan is a holy month in Islam when eligible Muslims fast from sunrise to sunset.
            It is one of the Five Pillars of Islam.
          </p>
          <a href={MOSQUE.calendarUrl} className="rm-btn-solid lg" download>
            <Icon name="calendarDown" size={20} /> Download Calendar {MOSQUE.ramadanYear}
          </a>
        </div>

        <div className="rm-col rm-right">
          <ZakatCard />
          <Recitation />
        </div>
      </div>
    </section>
  );
}
