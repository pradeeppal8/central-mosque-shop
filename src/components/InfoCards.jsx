import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import Mosque from './Mosque';

// Content for the two cards under the hero. Edit text/links here.
const HAJJ = {
  title: 'What is Hajj?',
  text: 'The word Hajj means “pilgrimage made to the Kaaba”, a long pious journey taken by Muslims to cleanse.',
  points: ['Tips and advice for Hajj', 'Spend the day in prayer', 'Travel to Mina 5km away'],
  guide: { label: 'Hajj Guide:', sub: 'Step by step guide', to: '/pilgrimage' },
};

const RAMADAN = {
  title: 'What is Ramadan and When Does it Happen?',
  text: 'Learn more about the ninth month in the Islamic (Hijri) calendar and one of the holiest periods of worship for Muslims.',
  // Optional photo on the right. Drop a transparent PNG here; if it is missing a mosque outline is shown instead.
  image: '/images/ramadan-prayer.png',
  links: [
    { label: 'What is Ramadan?', to: '/page/what-is-ramadan' },
    { label: 'Significance of Ramadan?', to: '/page/significance-of-ramadan' },
    { label: 'Ramadan important?', to: '/page/why-ramadan-is-important' },
    { label: 'What is Eid ul Fitr?', to: '/page/what-is-eid-ul-fitr' },
    { label: 'Donate Zakat (Fitrana)?', to: '/#donate' },
  ],
};

export default function InfoCards() {
  const [hasPhoto, setHasPhoto] = useState(true);

  return (
    <section className="container info-cards">
      <article className="info-hajj">
        <img src="/images/hajj-kaaba.png" alt="" className="info-kaaba-img" aria-hidden="true" />
        <h2>{HAJJ.title}</h2>
        <p>{HAJJ.text}</p>
        <ul>
          {HAJJ.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <Link to={HAJJ.guide.to} className="info-guide">
          <span className="info-play"><Icon name="play" size={14} fill="currentColor" strokeWidth={0} /></span>
          <span>
            <b>{HAJJ.guide.label}</b>
            <b>{HAJJ.guide.sub}</b>
          </span>
        </Link>
      </article>

      <article className="info-ramadan">
        <div className="info-ramadan-body">
          <h2>{RAMADAN.title}</h2>
          <p>{RAMADAN.text}</p>
          <div className="info-pills">
            {RAMADAN.links.map((l) => (
              <Link key={l.label} to={l.to} aria-label={l.label}>
                <span className="pill-text">{l.label}</span>
                <span className="pill-arrow" aria-hidden="true">
                  <Icon name="chevronsRight" size={18} strokeWidth={2.6} />
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="info-art" aria-hidden="true">
          {hasPhoto ? (
            <img src={RAMADAN.image} alt="" onError={() => setHasPhoto(false)} />
          ) : (
            <Mosque className="info-mosque" color="#e7dcc4" windowColor="#f6f1e6" />
          )}
        </div>
      </article>
    </section>
  );
}
