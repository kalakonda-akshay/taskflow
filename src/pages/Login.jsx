import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login({ switchToRegister }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError('');
    setLoading(true);

    // Simulate slight async (good practice / UX feedback)
    await new Promise((r) => setTimeout(r, 200));
    const result = login(form);
    setLoading(false);

    if (result.error) { setError(result.error); return; }
    navigate('/dashboard');
  };

  const fillDemo = () => setForm({ email: 'demo@taskflow.com', password: 'demo1234' });

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">TF</div>
          <span className="auth-logo-text">TaskFlow</span>
        </div>

        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-subtitle">
          Don't have an account?{' '}
          <span className="auth-link" onClick={switchToRegister}>Sign up</span>
        </p>

        {error && <div className="form-error">{error}</div>}

        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            className="form-input"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={set('email')}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            className="form-input"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={set('password')}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={loading}
          style={{ marginBottom: '12px' }}
        >
          {loading ? 'Logging in…' : 'Log In'}
        </button>

        <button
          className="btn btn-secondary btn-full"
          onClick={fillDemo}
          style={{ fontSize: '13px' }}
        >
          Use demo credentials
        </button>
      </div>
    </div>
  );
}

export default Login;
