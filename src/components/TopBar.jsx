import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from './Icon';
import { MOSQUE } from '../data/mosque';
import { isHeroPage } from './Navbar';

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const ms = Math.max(0, new Date(target).getTime() - now);
  const secs = Math.floor(ms / 1000);
  return {
    done: ms === 0,
    days: Math.floor(secs / 86400),
    hours: Math.floor((secs % 86400) / 3600),
    minutes: Math.floor((secs % 3600) / 60),
    seconds: secs % 60,
  };
}

export default function TopBar() {
  const { pathname } = useLocation();
  const left = useCountdown(MOSQUE.ramadanStart);

  return (
    <div className={`topbar ${isHeroPage(pathname) ? 'on-hero' : ''}`}>
      <div className="container topbar-inner">
        <div className="tb-countdown">
          <Icon name="moonStar" size={22} strokeWidth={1.5} />
          {left.done ? (
            <span className="tb-chip">Ramadan Mubarak</span>
          ) : (
            <>
              <span className="tb-label">Ramadan Starts:</span>
              <span className="tb-chip">
                {left.days} Days <i>-</i> {left.hours} Hours <i>-</i> {left.minutes} Min <i>-</i> {left.seconds} Sec
              </span>
            </>
          )}
        </div>

        <div className="tb-right">
          <a href={`tel:${MOSQUE.phone.replace(/\s/g, '')}`} className="tb-phone" aria-label={`Call ${MOSQUE.phone}`}>
            <Icon name="mobile" size={24} strokeWidth={1.5} />
            <span className="tb-phone-label">Phone No:</span>
            <span className="tb-phone-num">{MOSQUE.phone}</span>
          </a>
          <div className="tb-social">
            {MOSQUE.social.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                <Icon name={s.name} size={s.name === 'youtubeFill' ? 19 : 16} fill="currentColor" strokeWidth={0} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
