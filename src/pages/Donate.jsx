import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { campaignBySlug } from '../data/campaigns';
import PageHero from '../components/PageHero';
import AuthModal from '../components/AuthModal';
import { useStore } from '../context/StoreContext';
import { request } from '../api';
import { MOSQUE } from '../data/mosque';

// ---- Donation options (edit here) ----------------------------------------------------
// Use causes your masjid really supports. Amounts are in MOSQUE.donation.currency.
const OPTIONS = [
  { amount: 50, cause: 'Zakat al-Fitr for a family of five.' },
  { amount: 100, cause: 'Food parcels for local families in need.' },
  { amount: 150, cause: 'Qur’an classes for children for one term.' },
  { amount: 200, cause: 'Masjid upkeep, utilities and maintenance.' },
];

const money = (n) => `${MOSQUE.donation.currency}${n}`;

function DonationForm() {
  const { account, notify } = useStore();
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const closeAuth = useCallback(() => setAuthOpen(false), []);
  const [choice, setChoice] = useState(0); // index into OPTIONS, or -1 for custom
  const [custom, setCustom] = useState('');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '' });

  // Fill empty fields from the logged-in account (also right after logging in here).
  useEffect(() => {
    if (!account) return;
    const [first = '', ...rest] = (account.name || '').split(' ');
    setForm((f) => ({
      firstName: f.firstName || first,
      lastName: f.lastName || rest.join(' '),
      email: f.email || account.email || '',
    }));
  }, [account]);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  // Opened from a campaign card (/donate?campaign=slug): the gift goes to that campaign.
  const [params] = useSearchParams();
  const campaign = campaignBySlug(params.get('campaign'));
  const campaignOpen = campaign && new Date(`${campaign.ends}T23:59:59`) > new Date();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const amount = choice >= 0 ? OPTIONS[choice].amount : Number(custom);
  const cause = campaignOpen ? campaign.title : choice >= 0 ? OPTIONS[choice].cause : 'Custom amount';

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!Number.isFinite(amount) || amount < 1) errs.amount = 'Please choose or enter an amount';
    if (!form.firstName.trim()) errs.firstName = 'Required';
    if (!form.lastName.trim()) errs.lastName = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Please enter a valid email';
    setErrors(errs);
    if (Object.keys(errs).length) {
      notify('Please fill in all required fields.', { type: 'warning', title: 'Some details are missing' });
      return;
    }
    setBusy(true);
    try {
      const res = await request('/donations', {
        method: 'POST',
        body: { amount, cause, paymentMethod: MOSQUE.donation.wordmark, ...form },
      });
      notify('Your donation has been recorded.', { type: 'success', title: 'JazakAllah khair!' });
      navigate(`/donation-success/${res.id}`, { state: res });
    } catch (err) {
      notify(err.message || 'Something went wrong. Please try again.', { type: 'error', title: 'Donation not recorded' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="dz" id="donation-form" onSubmit={submit} noValidate>
      {!account && (
        <p className="dz-login">
          Registered before?{' '}
          <button type="button" onClick={() => setAuthOpen(true)}>Log in to use your saved details.</button>
        </p>
      )}

      <fieldset className="dz-box">
        <legend>Your Donation</legend>
        {campaign && (
          <p className={`dz-campaign ${campaignOpen ? '' : 'ended'}`}>
            {campaignOpen ? (
              <>Donating to: <b>{campaign.title}</b> · <Link to="/donate">change</Link></>
            ) : (
              <><b>{campaign.title}</b> has ended — your gift will go to the cause you choose below.</>
            )}
          </p>
        )}
        <div className="dz-options" role="radiogroup" aria-label="Donation amount">
          {OPTIONS.map((o, i) => (
            <button
              key={o.amount}
              type="button"
              role="radio"
              aria-checked={choice === i}
              className={`dz-option ${choice === i ? 'active' : ''}`}
              onClick={() => setChoice(i)}
            >
              <b>{money(o.amount)}</b>
              <span>{o.cause}</span>
            </button>
          ))}
        </div>
        <label className={`dz-custom ${choice === -1 ? 'active' : ''}`}>
          <span>Custom amount</span>
          <input
            type="number"
            min="1"
            step="1"
            inputMode="decimal"
            placeholder="Enter donation amount"
            value={custom}
            onFocus={() => setChoice(-1)}
            onChange={(e) => { setChoice(-1); setCustom(e.target.value); }}
            aria-invalid={!!errors.amount}
          />
          {errors.amount && <em>{errors.amount}</em>}
        </label>
      </fieldset>

      <fieldset className="dz-box">
        <legend>Details</legend>
        {[
          ['firstName', 'First name', 'text', 'given-name'],
          ['lastName', 'Last name', 'text', 'family-name'],
          ['email', 'Email', 'email', 'email'],
        ].map(([k, label, type, ac]) => (
          <label className="dz-field" key={k}>
            <span>{label} <abbr title="required">*</abbr></span>
            <input type={type} value={form[k]} onChange={set(k)} autoComplete={ac} aria-invalid={!!errors[k]} required />
            {errors[k] && <em>{errors[k]}</em>}
          </label>
        ))}
      </fieldset>

      <button type="submit" className="dz-submit" disabled={busy}>
        {busy ? 'Please wait…' : `Donate${Number.isFinite(amount) && amount > 0 ? ` ${money(amount)}` : ''}`}
      </button>

      {authOpen && <AuthModal onClose={closeAuth} />}
    </form>
  );
}

// Opened from the "Donate Zakat" button in the header.
export default function Donate() {
  return (
    <>
      <PageHero
        title="Donate Zakat"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Campaigns', to: '/campaigns' }, { label: 'Donate Zakat' }]}
      />
      <section className="container dz-section">
        <DonationForm />
      </section>
    </>
  );
}
