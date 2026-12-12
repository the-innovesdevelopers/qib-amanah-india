import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheckIcon, CheckCircleIcon } from '../components/Icons';

const Governance: FC = () => {
  const { t } = useTranslation();

  return (
    <div className="section-padding pattern-bg">
      <div className="container" style={{ maxWidth: '940px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="badge-zero" style={{ marginBottom: '0.7rem' }}>
            <ShieldCheckIcon size={14} color="var(--success)" />
            <span>AAOIFI SHARIA + RBI DIGITAL LENDING</span>
          </span>
          <h1 style={{ marginBottom: '0.75rem' }}>{t('governance')}</h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '640px', margin: '0 auto' }}>
            Dual-layer oversight ensuring 100% Sharia purity from Doha origination to RBI-regulated Indian disbursal.
          </p>
        </div>

        <div className="qib-card" style={{ padding: '2.25rem', marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1rem', fontSize: '1.35rem' }}>Sharia Supervisory & Corridor Advisory Board</h2>
          <p style={{ lineHeight: '1.75', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
            Every Qard Hasan, Murabaha, Ijarah, and Mudarabah product offered on QIB Amanah India is independently audited and certified by scholars specializing in Indo-GCC Islamic finance and RBI Digital Lending compliance.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {[
              { name: 'Dr. Abdullah Al-Faisal', role: 'Chair — Doha Sharia Board', desc: 'AAOIFI Certified Sharia Advisor & Cross-Border Sukuk Specialist' },
              { name: 'Mufti Tariq Nadwi', role: 'India Fiqh & Waqf Advisor', desc: 'Specialist in Qard Hasan, Indian Cooperative & Murabaha Contracts' },
              { name: 'Prof. Zainab Ibrahim', role: 'Ethical & RBI Governance Lead', desc: 'FEMA AD-I Corridor & Digital Lending Transparency Auditor' }
            ].map((member) => (
              <div key={member.name} style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--qib-blue)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, marginBottom: '0.85rem' }}>
                  {member.name.split(' ').slice(-1)[0][0]}
                </div>
                <div style={{ fontWeight: 700, color: 'var(--qib-blue-dark)' }}>{member.name}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--qib-gold)', marginBottom: '0.4rem' }}>{member.role}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{member.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div className="qib-card" style={{ padding: '1.75rem', borderTop: '4px solid var(--qib-blue)' }}>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.12rem' }}>RBI Digital Lending LSP Controls</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Direct RE-to-Borrower disbursal (zero LSP fund pooling)</span></li>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Mandatory KFS in 7 Indian languages before contract sign</span></li>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Explicit Aadhaar/Account Aggregator consent & data deletion</span></li>
            </ul>
          </div>
          <div className="qib-card" style={{ padding: '1.75rem', borderTop: '4px solid var(--qib-gold)' }}>
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.12rem' }}>Charity & Purification (Sadaqah) Shield</h3>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Zero compounding interest or hidden rollover fees</span></li>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Any willful-default deterrence fee goes 100% to Indian Waqf/Charity</span></li>
              <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Semi-annual public Sharia purification audit report</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Governance;
