import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LogoMark } from '../components/Mosque';
import { request } from '../api';
import { getToken, setToken } from './adminApi';
import './admin.css';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (getToken()) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token } = await request('/admin/login', { method: 'POST', body: form });
      setToken(token);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="adm-login pattern-dark">
      <form className="adm-login-card" onSubmit={submit}>
        <LogoMark size={56} className="adm-login-logo" />
        <h1>Central Mosque</h1>
        {/* <p className="adm-login-sub">Admin Panel</p> */}
        <label className="field">
          Email
          <input type="email" autoComplete="username" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoFocus required />
        </label>
        <label className="field">
          Password
          <input type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </label>
        {error && <p className="modal-error" role="alert">{error}</p>}
        <button className="btn btn-gold btn-block" disabled={busy}>{busy ? 'Signing in…' : 'Sign In'}</button>
      </form>
    </div>
  );
}
