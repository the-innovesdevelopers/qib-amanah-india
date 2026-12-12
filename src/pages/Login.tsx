import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { ShieldCheckIcon } from '../components/Icons';

const Login: FC = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, email.split('@')[0]);
    navigate('/');
  };

  return (
    <div className="section-padding pattern-bg" style={{ minHeight: '78vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="qib-card" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <span className="badge-zero" style={{ marginBottom: '0.65rem' }}>
            <ShieldCheckIcon size={14} color="var(--success)" />
            <span>SECURE LSP PORTAL</span>
          </span>
          <h2>{t('login')}</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
            Access your Qatar–India 0% loan & KFS dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600, fontSize: '0.88rem' }}>{t('email')}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="qib-input"
              placeholder="name@example.com"
            />
          </div>
          <div style={{ marginBottom: '1.75rem' }}>
            <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600, fontSize: '0.88rem' }}>{t('password')}</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="qib-input"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
            {t('login')}
          </button>
        </form>

        <p style={{ marginTop: '1.35rem', textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          {t('dont_have_account')} <Link to="/signup" style={{ color: 'var(--qib-blue)', fontWeight: 700 }}>{t('signup')}</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
