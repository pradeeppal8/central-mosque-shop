import { CharityIcon, DoveHandIcon, HandshakeIcon, QuranIcon } from './TrustIcons';
import { CountUp } from './CommunitySection';

// ---- Content (edit here) ------------------------------------------------------
const SERVICES = [
  { icon: QuranIcon, title: 'Quran Classes', text: 'Recitation and memorisation classes for children and adults, every week.' },
  { icon: DoveHandIcon, title: 'Child Sponsorship', text: 'Help orphans and children in need with education, food and care.' },
  { icon: CharityIcon, title: 'Sadaqah Jariyah', text: 'Give charity that keeps on giving — wells, books and masjid upkeep.' },
  { icon: HandshakeIcon, title: 'Fight Poverty', text: 'Food parcels and support for local families going through hard times.' },
];

const FACTS = [
  { value: 5, label: 'Pillars of Islam' },
  { value: 30, label: 'Days of Ramadan' },
  { value: 4, label: 'Islamic Books' },
  { value: 5, label: 'Times prayer a day' },
];

export default function TrustSection() {
  return (
    <section className="tr-section">
      <div className="tr-bg" aria-hidden="true">
        <img src="/images/trust-mosque.png" alt="" loading="lazy" />
      </div>

      <div className="container tr-grid">
        <div className="tr-left">
          <span className="tr-eyebrow">We provide Islamic services</span>
          <h2>Reasons People Trust<br />Central Mosque</h2>

          <div className="tr-services">
            {SERVICES.map((s) => (
              <div className="tr-service" key={s.title}>
                <div className="tr-icon-row">
                  <s.icon className="tr-icon" width={36} height={36} />
                  <span className="tr-rule" aria-hidden="true" />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="tr-facts">
          {FACTS.map((f, i) => (
            <div className={`tr-fact tr-fact-${i + 1}`} key={f.label}>
              <CountUp value={f.value} className="tr-num" />
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
