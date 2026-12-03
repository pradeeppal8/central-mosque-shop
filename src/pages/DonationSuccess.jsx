import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { request } from '../api';
import { MOSQUE } from '../data/mosque';

const money = (n) => `${MOSQUE.donation.currency}${Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

// Shown right after a donation is submitted (data comes from the Donate page),
// or when the link is reopened later (data is fetched from the server).
export default function DonationSuccess() {
  const { id } = useParams();
  const { state } = useLocation();
  const [donation, setDonation] = useState(state && String(state.id) === id ? state : null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (donation) return;
    request(`/donations/${id}`)
      .then(setDonation)
      .catch((e) => setError(e.message || 'Donation not found'));
  }, [id, donation]);

  return (
    <>
      <PageHero
        title="Donation Successful"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Donate', to: '/donate' }, { label: 'Donation Successful' }]}
      />

      <section className="container ds-section">
        {error && (
          <div className="ds-card ds-missing">
            <p>{error}</p>
            <Link to="/donate" className="rm-btn-solid">Make a donation</Link>
          </div>
        )}

        {!error && !donation && <div className="ds-card ds-loading" aria-busy="true">Loading your donation…</div>}

        {donation && (
          <>
            <dl className="ds-card ds-summary">
              <div><dt>Donation Number:</dt><dd>{donation.id}</dd></div>
              <div><dt>Date:</dt><dd>{fmtDate(donation.date)}</dd></div>
              <div><dt>Total:</dt><dd>{money(donation.amount)}</dd></div>
              <div><dt>Payment Method:</dt><dd>{donation.paymentMethod}</dd></div>
            </dl>

            <h2 className="ds-title">Your Donation</h2>

            <div className="ds-table-wrap">
              <table className="ds-table">
                <thead>
                  <tr><th scope="col">Campaign</th><th scope="col">Total</th></tr>
                </thead>
                <tbody>
                  <tr><td>{donation.cause}</td><td>{money(donation.amount)}</td></tr>
                </tbody>
                <tfoot>
                  <tr><th scope="row">Total</th><td>{money(donation.amount)}</td></tr>
                </tfoot>
              </table>
            </div>

            {donation.status === 'Pledged' && (
              <p className="ds-note">
                To complete your donation, please send <b>{money(donation.amount)}</b> via {MOSQUE.donation.wordmark} to{' '}
                <b>{MOSQUE.donation.payTo}</b> and quote donation number <b>{donation.id}</b>.
              </p>
            )}
          </>
        )}
      </section>
    </>
  );
}
