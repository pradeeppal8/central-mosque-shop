import { useCallback, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthModal from '../components/AuthModal';
import Icon from '../components/Icon';
import ProductArt from '../components/ProductArt';
import { Repeat, Skeleton, SummarySkeleton } from '../components/Skeleton';
import useAsync from '../hooks/useAsync';
import { delay, wait } from '../api';
import { defaultAddresses } from '../data/products';
import { useStore } from '../context/StoreContext';
import { inr } from '../utils';

const STEPS = ['Shipping', 'Payment', 'Review'];
const PAYMENTS = [
  { id: 'card', label: 'Card Payment', logos: ['VISA', 'MC'] },
  { id: 'paypal', label: 'PayPal', logos: ['PayPal'] },
  { id: 'cod', label: 'Cash on Delivery', logos: [] },
];
const emptyAddr = { name: '', line: '', city: '', phone: '' };
const COUNTRIES = ['India', 'United Kingdom', 'United States', 'United Arab Emirates', 'Saudi Arabia', 'Pakistan', 'Bangladesh', 'Canada', 'Australia'];

const cardBrand = (digits) => {
  if (/^4/.test(digits)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'mc';
  if (/^3[47]/.test(digits)) return 'amex';
  if (/^35/.test(digits)) return 'jcb';
  return null;
};

const BRAND_LOGOS = {
  visa: (
    <svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#1a1f71" /><text x="16" y="14" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800" fontStyle="italic" fontFamily="Arial, sans-serif">VISA</text></svg>
  ),
  mc: (
    <svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#252525" /><circle cx="13" cy="10" r="6" fill="#eb001b" /><circle cx="19" cy="10" r="6" fill="#f79e1b" fillOpacity="0.9" /></svg>
  ),
  amex: (
    <svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#2e77bc" /><text x="16" y="13" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="800" fontFamily="Arial, sans-serif">AMEX</text></svg>
  ),
  jcb: (
    <svg viewBox="0 0 32 20"><rect width="32" height="20" rx="3" fill="#fff" stroke="#ddd" /><rect x="5" y="3" width="7" height="14" rx="2" fill="#0e4c96" /><rect x="12.5" y="3" width="7" height="14" rx="2" fill="#e21836" /><rect x="20" y="3" width="7" height="14" rx="2" fill="#00a14b" /><text x="16" y="13" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="800" fontFamily="Arial, sans-serif">JCB</text></svg>
  ),
};

function CvcIcon() {
  return (
    <svg viewBox="0 0 28 20" width="26" height="19" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="1" y="1" width="26" height="18" rx="2.5" />
      <path d="M1 6h26" strokeWidth="2.5" />
      <rect x="15" y="10" width="10" height="6" rx="1" fill="#fff" />
      <text x="20" y="14.6" textAnchor="middle" fill="currentColor" stroke="none" fontSize="4.6" fontFamily="Arial, sans-serif">123</text>
    </svg>
  );
}

function Stepper({ step }) {
  return (
    <div className="stepper">
      {STEPS.map((s, i) => (
        <div key={s} className="stepper-item">
          <div className={`step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
            <span className="step-num">{i < step ? <Icon name="check" size={14} strokeWidth={2.6} /> : i + 1}</span>
            {s}
          </div>
          {i < STEPS.length - 1 && <span className={`step-line ${i < step ? 'done' : ''}`} />}
        </div>
      ))}
    </div>
  );
}

export default function Checkout() {
  const { cartItems, subtotal, shipping, total, placeOrder, account, count, notify } = useStore();
  const navigate = useNavigate();
  const { loading } = useAsync(() => delay(true, 700), []);

  const [step, setStep] = useState(0);
  const [addresses, setAddresses] = useState(defaultAddresses);
  const [addrIdx, setAddrIdx] = useState(0);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(emptyAddr);
  const [payment, setPayment] = useState('card');
  const [card, setCard] = useState({ number: '', exp: '', cvv: '', country: 'India' });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);
  const expRef = useRef(null);
  const cvvRef = useRef(null);
  const [authOpen, setAuthOpen] = useState(true);
  const closeAuth = useCallback(() => setAuthOpen(false), []);

  if (!loading && !cartItems.length && !placing) {
    return (
      <div className="container">
        <div className="card empty" style={{ margin: '48px 0 72px' }}>
          <span className="empty-icon"><Icon name="cart" size={28} /></span>
          <h3>Nothing to checkout</h3>
          <p>Your cart is empty. Add a few items first.</p>
          <Link to="/shop" className="btn btn-gold">Go to Shop</Link>
        </div>
      </div>
    );
  }

  if (!account) {
    return (
      <div className="container">
        <div className="card empty" style={{ margin: '48px 0 72px' }}>
          <span className="empty-icon"><Icon name="lock" size={28} /></span>
          <h3>Log in to place your order</h3>
          <p>Please sign up or log in to continue to checkout.</p>
          <div className="row-gap">
            <button className="btn btn-gold" onClick={() => setAuthOpen(true)}>Sign Up / Log In</button>
            <Link to="/cart" className="btn btn-outline-dark">Back to Cart</Link>
          </div>
        </div>
        {authOpen && <AuthModal onClose={closeAuth} />}
      </div>
    );
  }

  const saveAddress = (e) => {
    e.preventDefault();
    const errs = Object.fromEntries(Object.entries(form).filter(([, v]) => !v.trim()).map(([k]) => [k, 'Required']));
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setAddresses((a) => [...a, form]);
    setAddrIdx(addresses.length);
    setForm(emptyAddr);
    setAdding(false);
  };

  const validatePayment = () => {
    if (payment !== 'card') return true;
    const errs = {};
    if (card.number.replace(/\s/g, '').length < 12) errs.number = 'Your card number is incomplete';
    const [mm, yy] = card.exp.split(' / ').map(Number);
    const now = new Date();
    const expired = yy + 2000 < now.getFullYear() || (yy + 2000 === now.getFullYear() && mm < now.getMonth() + 1);
    if (!/^\d{2} \/ \d{2}$/.test(card.exp) || mm < 1 || mm > 12) errs.exp = 'Your expiration date is incomplete';
    else if (expired) errs.exp = 'Your card has expired';
    if (!/^\d{3,4}$/.test(card.cvv)) errs.cvv = 'Your security code is incomplete';
    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const next = () => {
    if (step === 1 && !validatePayment()) return;
    setErrors({});
    setStep((s) => s + 1);
  };

  const submitCard = (e) => {
    e.preventDefault();
    if (validatePayment()) place();
  };

  const place = async () => {
    if (!account) return;
    setPlacing(true);
    try {
      await wait(600);
      const id = await placeOrder({ address: addresses[addrIdx], payment });
      navigate(`/order-success/${id}`, { replace: true });
    } catch (e) {
      notify(e.message, 'error');
      setPlacing(false);
    }
  };

  const addr = addresses[addrIdx];
  const pay = PAYMENTS.find((p) => p.id === payment);
  const brand = cardBrand(card.number.replace(/\s/g, ''));

  return (
    <div className="container">
      <div className="page-title">
        <h1>Checkout</h1>
        <Link to="/cart" className="link-gold"><Icon name="arrowLeft" size={14} /> Back to Cart</Link>
      </div>

      {loading ? (
        <div className="cart-layout">
          <div className="card">
            <Skeleton h={34} style={{ marginBottom: 28 }} />
            <Skeleton w="40%" h={20} style={{ marginBottom: 18 }} />
            <Repeat n={2}>{(i) => <Skeleton key={i} h={82} r={12} style={{ marginBottom: 12 }} />}</Repeat>
            <Skeleton w={200} h={46} r={10} style={{ marginTop: 18 }} />
          </div>
          <SummarySkeleton />
        </div>
      ) : (
        <div className="cart-layout">
          <div className="card">
            <Stepper step={step} />

            {step === 0 && (
              <>
                <div className="block-head">
                  <h3>Shipping Address</h3>
                  {!adding && (
                    <button className="link-btn" onClick={() => setAdding(true)}><Icon name="plus" size={14} /> Add New Address</button>
                  )}
                </div>
                {addresses.map((a, i) => (
                  <label key={i} className={`radio-card ${addrIdx === i ? 'active' : ''}`}>
                    <input type="radio" name="addr" checked={addrIdx === i} onChange={() => setAddrIdx(i)} />
                    <span className="grow">
                      <strong>{a.name}</strong>
                      <span className="muted">{a.line}, {a.city}</span>
                      <span className="muted">{a.phone}</span>
                    </span>
                  </label>
                ))}
                {adding && (
                  <form className="form-grid boxed" onSubmit={saveAddress} noValidate>
                    {[
                      ['name', 'Full Name'],
                      ['phone', 'Phone'],
                      ['line', 'Street Address', true],
                      ['city', 'City, Country', true],
                    ].map(([k, label, full]) => (
                      <label key={k} className={`field ${full ? 'full' : ''} ${errors[k] ? 'has-error' : ''}`}>
                        {label}
                        <input value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
                        {errors[k] && <em>{errors[k]}</em>}
                      </label>
                    ))}
                    <div className="full row-gap">
                      <button type="submit" className="btn btn-dark btn-sm">Save Address</button>
                      <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => { setAdding(false); setErrors({}); }}>Cancel</button>
                    </div>
                  </form>
                )}
              </>
            )}

            {step === 1 && (
              <>
                <div className="block-head"><h3>Payment Method</h3></div>
                {PAYMENTS.map((p) => (
                  <label key={p.id} className={`radio-card ${payment === p.id ? 'active' : ''}`}>
                    <input type="radio" name="pay" checked={payment === p.id} onChange={() => { setPayment(p.id); setErrors({}); }} />
                    <span className="grow"><strong>{p.label}</strong></span>
                    <span className="pay-logos">
                      {p.logos.map((l) => <span key={l} className={`logo-chip ${l.toLowerCase()}`}>{l}</span>)}
                    </span>
                  </label>
                ))}
                {payment === 'card' && (
                  <form className="pay-panel" onSubmit={submitCard} noValidate>
                    <h3>Payment</h3>
                    <p className="pay-order">Order <strong>{count} {count === 1 ? 'item' : 'items'}</strong> · {account.email}</p>

                    <label className={`pay-field ${errors.number ? 'has-error' : ''}`}>
                      Card number
                      <span className="pay-input">
                        <input
                          inputMode="numeric"
                          autoComplete="cc-number"
                          placeholder="1234 1234 1234 1234"
                          value={card.number}
                          onChange={(e) => {
                            const d = e.target.value.replace(/[^\d]/g, '').slice(0, 16);
                            setCard({ ...card, number: d.replace(/(.{4})/g, '$1 ').trim() });
                            if (d.length === 16 && card.number.replace(/\s/g, '').length < 16) expRef.current?.focus();
                          }}
                        />
                        <span className="pay-brands">
                          {(brand ? [brand] : Object.keys(BRAND_LOGOS)).map((b) => <span key={b}>{BRAND_LOGOS[b]}</span>)}
                        </span>
                      </span>
                      {errors.number && <em>{errors.number}</em>}
                    </label>

                    <div className="pay-row">
                      <label className={`pay-field ${errors.exp ? 'has-error' : ''}`}>
                        Expiration date
                        <span className="pay-input">
                          <input
                            ref={expRef}
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            placeholder="MM / YY"
                            value={card.exp}
                            onChange={(e) => {
                              const d = e.target.value.replace(/[^\d]/g, '').slice(0, 4);
                              setCard({ ...card, exp: d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d });
                              if (d.length === 4 && card.exp.length < 7) cvvRef.current?.focus();
                            }}
                          />
                        </span>
                        {errors.exp && <em>{errors.exp}</em>}
                      </label>
                      <label className={`pay-field ${errors.cvv ? 'has-error' : ''}`}>
                        Security code
                        <span className="pay-input">
                          <input
                            ref={cvvRef}
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            placeholder="CVC"
                            value={card.cvv}
                            onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/[^\d]/g, '').slice(0, 4) })}
                          />
                          <span className="pay-cvc"><CvcIcon /></span>
                        </span>
                        {errors.cvv && <em>{errors.cvv}</em>}
                      </label>
                    </div>

                    <label className="pay-field">
                      Country
                      <span className="pay-input pay-select">
                        <select value={card.country} autoComplete="country-name" onChange={(e) => setCard({ ...card, country: e.target.value })}>
                          {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                        </select>
                        <Icon name="chevronDown" size={16} />
                      </span>
                    </label>

                    <button className="pay-btn" type="submit" disabled={placing}>
                      {placing ? <><span className="spinner" /> Processing…</> : <><Icon name="lock" size={17} /> Pay {inr(total)}</>}
                    </button>
                    <p className="secure-note">Demo only — card details are not stored or sent anywhere.</p>
                  </form>
                )}
              </>
            )}

            {step === 2 && (
              <>
                <div className="block-head"><h3>Review Your Order</h3></div>
                <div className="review-grid">
                  <div className="review-box">
                    <div className="block-head sm">
                      <span><Icon name="mapPin" size={16} /> Deliver to</span>
                      <button className="link-btn" onClick={() => setStep(0)}>Edit</button>
                    </div>
                    <strong>{addr.name}</strong>
                    <p className="muted">{addr.line}, {addr.city}<br />{addr.phone}</p>
                  </div>
                  <div className="review-box">
                    <div className="block-head sm">
                      <span><Icon name="card" size={16} /> Payment</span>
                      <button className="link-btn" onClick={() => setStep(1)}>Edit</button>
                    </div>
                    <strong>{pay.label}</strong>
                    {payment === 'card' && <p className="muted">•••• {card.number.slice(-4)}</p>}
                  </div>
                </div>
                {cartItems.map((it) => (
                  <div className="mini-item" key={it.id}>
                    <span className="thumb sm"><ProductArt kind={it.kind} color={it.color} /></span>
                    <span className="grow">{it.name}<small className="muted"> × {it.qty}</small></span>
                    <strong>{inr(it.price * it.qty)}</strong>
                  </div>
                ))}
              </>
            )}

            <div className="co-actions">
              {step > 0 ? (
                <button className="btn btn-outline-dark" onClick={() => setStep((s) => s - 1)} disabled={placing}>
                  <Icon name="arrowLeft" size={16} /> Back
                </button>
              ) : <span />}
              {step === 1 && payment === 'card' ? null : step < 2 ? (
                <button className="btn btn-gold" onClick={next} disabled={adding}>
                  Continue to {STEPS[step + 1]} <Icon name="arrowRight" size={16} />
                </button>
              ) : (
                <button className="btn btn-gold" onClick={place} disabled={placing}>
                  {placing ? <><span className="spinner" /> Placing Order…</> : <>Place Order · {inr(total)}</>}
                </button>
              )}
            </div>
          </div>

          <div className="card summary">
            <h3>Order Summary</h3>
            {cartItems.map((it) => (
              <div className="mini-item" key={it.id}>
                <span className="thumb sm"><ProductArt kind={it.kind} color={it.color} /></span>
                <span className="grow">
                  {it.name}
                  <small className="muted">Qty {it.qty}</small>
                </span>
                <strong>{inr(it.price * it.qty)}</strong>
              </div>
            ))}
            <div className="sum-row mt"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
            <div className="sum-row"><span>Shipping</span><span>{shipping ? inr(shipping) : 'Free'}</span></div>
            <div className="sum-row total"><span>Total</span><span>{inr(total)}</span></div>
          </div>
        </div>
      )}
    </div>
  );
}
