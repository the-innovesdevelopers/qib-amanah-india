import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { ShieldCheckIcon } from '../components/Icons';

const Signup: FC = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    idType: 'Aadhaar',
    idNumber: ''
  });

  const handleNext = () => setStep(step + 1);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(formData.email, formData.name);
    navigate('/');
  };

  return (
    <div className="section-padding pattern-bg" style={{ minHeight: '78vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="qib-card" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <span className="badge-gold" style={{ marginBottom: '0.6rem' }}>
            <ShieldCheckIcon size={14} color="#8A6914" />
            <span>{t('kyc_step', { step })}</span>
          </span>
          <h2>{t('signup')}</h2>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div>
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600, fontSize: '0.88rem' }}>{t('full_name')}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="qib-input"
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600, fontSize: '0.88rem' }}>{t('email')}</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="qib-input"
                />
              </div>
              <button type="button" onClick={handleNext} className="btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
                Continue to KYC
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600, fontSize: '0.88rem' }}>{t('identity_verification')}</label>
                <select
                  value={formData.idType}
                  onChange={(e) => setFormData({ ...formData, idType: e.target.value })}
                  className="qib-input"
                >
                  <option value="Aadhaar">Aadhaar Card (UIDAI e-KYC)</option>
                  <option value="PAN">PAN Card (Income Tax India)</option>
                  <option value="QID">Qatar ID (QID — Expat Sponsor)</option>
                  <option value="Passport">Indian Passport</option>
                </select>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600, fontSize: '0.88rem' }}>Document ID Number</label>
                <input
                  type="text"
                  required
                  value={formData.idNumber}
                  onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                  placeholder="Enter Aadhaar / PAN / QID number"
                  className="qib-input"
                />
              </div>
              <button type="button" onClick={handleNext} className="btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
                Proceed to Security
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ marginBottom: '1.75rem' }}>
                <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600, fontSize: '0.88rem' }}>{t('password')}</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="qib-input"
                />
              </div>
              <button type="submit" className="btn-gold" style={{ width: '100%', padding: '0.9rem' }}>
                {t('create_account')}
              </button>
            </div>
          )}
        </form>

        <p style={{ marginTop: '1.35rem', textAlign: 'center', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          {t('already_have_account')} <Link to="/login" style={{ color: 'var(--qib-blue)', fontWeight: 700 }}>{t('login')}</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
