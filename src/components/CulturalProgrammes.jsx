import { useState } from 'react';
import Icon from './Icon';
import { ConferenceIcon, ReligiousIcon, TrainingIcon, WomenIcon } from './ProgrammeIcons';

// ---- Content (edit here) ------------------------------------------------------
// Each tab: label + icon on the left, photo in the middle, text + checklist on the right.
const PROGRAMMES = [
  {
    label: 'Protect Muslim Women',
    icon: WomenIcon,
    image: '/images/cp-conference.png',
    title: 'Protect Muslim Women',
    text: 'Islam grants women many rights, including the right to be treated equally to men, own property, and make their own decisions.',
    points: [
      { title: 'Economic rights', text: 'Women can keep their own name and maintain their identity.' },
      { title: 'Marriage rights', text: 'Women have the right to consent to a marriage proposal.' },
    ],
  },
  {
    label: 'Conferences Guide',
    icon: ConferenceIcon,
    image: '/images/event-study-circle.png',
    title: 'Conferences Guide',
    text: 'We host talks and conferences through the year that bring scholars, community leaders and neighbours together.',
    points: [
      { title: 'Guest speakers', text: 'Respected scholars and local voices share knowledge on faith and daily life.' },
      { title: 'Open to everyone', text: 'Sessions are free and families, students and visitors are always welcome.' },
    ],
  },
  {
    label: 'Training Affairs',
    icon: TrainingIcon,
    image: '/images/event-ramadan.png',
    title: 'Training Affairs',
    text: 'Practical courses help volunteers, teachers and young people serve the community with confidence.',
    points: [
      { title: 'Teacher training', text: 'Support for madrasah teachers to plan lessons and teach with care.' },
      { title: 'Volunteer workshops', text: 'First aid, safeguarding and event skills for our volunteer team.' },
    ],
  },
  {
    label: 'Religious Programmes',
    icon: ReligiousIcon,
    image: '/images/event-new-year.png',
    title: 'Religious Programmes',
    text: 'Daily prayers, Qur’an classes and weekly circles keep the masjid at the heart of community life.',
    points: [
      { title: 'Qur’an classes', text: 'Recitation and memorisation classes for children and adults.' },
      { title: 'Friday khutbah', text: 'Weekly sermons that speak to the questions of today.' },
    ],
  },
];

export default function CulturalProgrammes() {
  const [active, setActive] = useState(0);
  const p = PROGRAMMES[active];

  return (
    <section className="cp-section">
      <img src="/images/cp-dots-bg.png" alt="" className="cp-bg-dots" aria-hidden="true" />
      <img src="/images/cp-man-reading.png" alt="" className="cp-bg-figure" aria-hidden="true" />

      <div className="container">
        <header className="cp-head">
          <img src="/images/cp-ornament.png" alt="" width="32" height="32" className="cp-ornament" aria-hidden="true" />
          <span className="cm-eyebrow">Supporting some of the world’s</span>
          <h2>Cultural <em>Programmes</em></h2>
        </header>

        <div className="cp-grid">
          <div className="cp-tabs" role="tablist" aria-label="Cultural programmes">
            {PROGRAMMES.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                id={`cp-tab-${i}`}
                aria-selected={active === i}
                aria-controls="cp-panel"
                className={`cp-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="cp-tab-label">{t.label}</span>
                <span className="cp-tab-icon"><t.icon width={22} height={22} /></span>
              </button>
            ))}
          </div>

          <div className="cp-photo" key={`img-${active}`}>
            <img src={p.image} alt="" />
          </div>

          <div className="cp-content" id="cp-panel" role="tabpanel" aria-labelledby={`cp-tab-${active}`} key={`txt-${active}`}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <ul>
              {p.points.map((pt) => (
                <li key={pt.title}>
                  <b>
                    <svg className="cp-check" width="20" height="20" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
                      <path d="M17.47 250.9C88.82 328.1 158 397.6 224.5 485.5c72.3-143.8 146.3-288.1 268.4-444.37L460 26.06C356.9 135.4 276.8 238.9 207.2 361.9c-48.4-43.6-126.62-105.3-174.38-137z" />
                    </svg>
                    {pt.title}
                  </b>
                  <span>{pt.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
