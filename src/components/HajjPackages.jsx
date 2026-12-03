import { Link } from 'react-router-dom';

// ---- Packages (edit here) --------------------------------------------------------
// NOTE: prices, dates and deadlines are placeholders — replace them with your real packages.
const UMRAH = [
  { title: 'Umrah Group 1', subtitle: 'Ramadan 1st ashra', depart: '8 Feb', arrive: '17 Feb', days: 10, price: '$1,478', deadline: '10 Jan 2027' },
  { title: 'Umrah Group 2', subtitle: 'Ramadan 2nd ashra', depart: '18 Feb', arrive: '27 Feb', days: 10, price: '$1,478', deadline: '20 Jan 2027' },
  { title: 'Umrah Group 3', subtitle: 'Ramadan 3rd ashra', depart: '28 Feb', arrive: '9 Mar', days: 10, price: '$1,478', deadline: '30 Jan 2027' },
];

const HAJJ = {
  title: 'Hajj Group in 2027',
  text: 'Travel for Hajj from London with a trusted group, guided by our scholars from start to finish.',
  depart: '10 May', arrive: '24 May', days: 15, price: '$1,478', deadline: '20 Mar 2027',
  image: '/images/hajj-package.png',
  to: '/pilgrimage',
};

function Trip({ depart, arrive, days }) {
  return (
    <dl className="hp-trip">
      <div><dt>Depart</dt><dd>{depart}</dd></div>
      <div><dt>Arrive</dt><dd>{arrive}</dd></div>
      <div><dt>Days</dt><dd>{days}</dd></div>
    </dl>
  );
}

export default function HajjPackages() {
  return (
    <section className="container hp-section" aria-labelledby="hp-title">
      <header className="hp-head">
        <img src="/images/cp-ornament.png" alt="" width="32" height="32" className="cp-ornament" aria-hidden="true" />
        <span className="cm-eyebrow">Umrah packages to suit your available time</span>
        <h2 id="hp-title">Hajj &amp; Umrah Packages</h2>
      </header>

      <div className="hp-grid">
        {UMRAH.map((p) => (
          <Link to="/pilgrimage" className="hp-card" key={p.title}>
            <div className="hp-card-top">
              <h3>{p.title}</h3>
              <span className="hp-sub">{p.subtitle}</span>
              <Trip {...p} />
            </div>
            <span className="hp-price hp-price-tab">{p.price}</span>
            <p className="hp-note">Last date for applying for Umrah till <b>{p.deadline}</b></p>
          </Link>
        ))}
      </div>

      <Link to={HAJJ.to} className="hp-hajj">
        <img src={HAJJ.image} alt="" />
        <div className="hp-hajj-body">
          <h3>{HAJJ.title}</h3>
          <p>{HAJJ.text}</p>
          <div className="hp-hajj-row">
            <Trip {...HAJJ} />
            <span className="hp-price hp-price-lg">{HAJJ.price}</span>
          </div>
          <p className="hp-note">Last date for applying for Hajj till <b>{HAJJ.deadline}</b></p>
        </div>
      </Link>
    </section>
  );
}
