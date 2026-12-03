import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { useStore } from '../context/StoreContext';
import { request } from '../api';
import { MOSQUE } from '../data/mosque';

const EMPTY = { name: '', email: '', password: '' };
const TITLES = { login: 'Log In', signup: 'Create Account', lost: 'Lost Password' };

export default function AuthModal({ onClose }) {
  const { signIn, signOut, notify, account, isOn } = useStore();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(EMPTY);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const firstRef = useRef(null);
  const isSignup = mode === 'signup';

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  useEffect(() => {
    firstRef.current?.focus();
  }, [mode]);

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
  };

  const validate = () => {
    const errs = {};
    if (isSignup && form.name.trim().length < 2) errs.name = 'Enter your full name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email address';
    if (form.password.length < 6) errs.password = 'At least 6 characters';
    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      const body = isSignup ? form : { email: form.email, password: form.password };
      const session = await request(isSignup ? '/auth/register' : '/auth/login', { method: 'POST', body });
      signIn(session, { remember });
      notify(isSignup ? `Welcome, ${session.user.name}! Account created` : `Welcome back, ${session.user.name}`);
      onClose();
    } catch (err) {
      setErrors({ form: err.message });
      setBusy(false);
    }
  };

  const field = (k, label, type = 'text', ref) => (
    <label className={`lg-field ${errors[k] ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input
        ref={ref}
        type={type}
        value={form[k]}
        autoComplete={k === 'password' ? (isSignup ? 'new-password' : 'current-password') : k}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        aria-invalid={!!errors[k]}
      />
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  );

  return createPortal(
    <div className="lg-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="lg-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="lg-close" onClick={onClose} aria-label="Close">
          <Icon name="x" size={16} strokeWidth={2.2} />
        </button>

        <h2 id="auth-title">{account ? 'My Account' : TITLES[mode]}</h2>

        {account ? (
          <div className="lg-form">
            <p className="lg-note">
              Assalamu Alaikum, <strong>{account.name}</strong>
              <br />
              <span className="lg-muted">{account.email}</span>
            </p>
            <div className="lg-menu">
              {isOn('account') && <Link to="/account" onClick={onClose} ref={firstRef}>My Profile</Link>}
              {isOn('orders') && <Link to="/orders" onClick={onClose}>My Orders</Link>}
              {isOn('cart') && <Link to="/cart" onClick={onClose}>Cart</Link>}
            </div>
            <button
              type="button"
              className="lg-submit"
              onClick={() => {
                signOut();
                notify('You have been logged out');
                onClose();
              }}
            >
              Log Out
            </button>
          </div>
        ) : mode === 'lost' ? (
          <div className="lg-form">
            <p className="lg-note">
              Password reset is not available online yet. Email us at{' '}
              <a href={`mailto:${MOSQUE.donation.payTo}`}>{MOSQUE.donation.payTo}</a> from your registered address and
              we will help you get back in.
            </p>
            <button type="button" className="lg-submit" onClick={() => switchMode('login')} ref={firstRef}>
              Back to Log In
            </button>
          </div>
        ) : (
          <form className="lg-form" onSubmit={submit} noValidate>
            {isSignup && field('name', 'Full Name', 'text', firstRef)}
            {field('email', 'Email Address', 'email', isSignup ? undefined : firstRef)}
            {field('password', 'Password', 'password')}

            {!isSignup && (
              <label className="lg-check">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                Remember Me
              </label>
            )}

            {errors.form && <p className="lg-error" role="alert">{errors.form}</p>}

            <button className="lg-submit" type="submit" disabled={busy}>
              {busy ? 'Please wait…' : isSignup ? 'Create Account' : 'Log In'}
            </button>

            <div className="lg-links">
              {isSignup ? (
                <button type="button" onClick={() => switchMode('login')}>Already have an account? Log In</button>
              ) : (
                <>
                  <button type="button" onClick={() => switchMode('lost')}>Lost your password?</button>
                  <button type="button" onClick={() => switchMode('signup')}>Create an account</button>
                </>
              )}
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
