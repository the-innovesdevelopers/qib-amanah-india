import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { QAR_TO_INR_RATE, REGIONAL_HUBS } from '../data/lspData';
import { ArrowRightIcon, CheckCircleIcon, ShieldCheckIcon } from './Icons';

const LspWorkflow: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [role, setRole] = useState<'nri' | 'resident'>('nri');
  const [selectedHubIdx, setSelectedHubIdx] = useState(0);
  const [amountInr, setAmountInr] = useState(250000);
  const [loanType, setLoanType] = useState<'qard' | 'murabaha' | 'education'>('qard');

  const steps = [
    { num: '01', title: t('lsp_step_1_title'), desc: t('lsp_step_1_desc'), tag: 'QIB Doha Pool (QAR)' },
    { num: '02', title: t('lsp_step_2_title'), desc: t('lsp_step_2_desc'), tag: 'Sharia Fatwa Screening' },
    { num: '03', title: t('lsp_step_3_title'), desc: t('lsp_step_3_desc'), tag: 'FEMA AD-I → RBI RE Escrow' },
    { num: '04', title: t('lsp_step_4_title'), desc: t('lsp_step_4_desc'), tag: '7-Language e-KYC + KFS' },
    { num: '05', title: t('lsp_step_5_title'), desc: t('lsp_step_5_desc'), tag: 'Direct INR Disbursal' },
    { num: '06', title: t('lsp_step_6_title'), desc: t('lsp_step_6_desc'), tag: '0% UPI Repay + Waqf Shield' }
  ];

  const activeHub = REGIONAL_HUBS[selectedHubIdx];
  const qarRequired = Math.round(amountInr / QAR_TO_INR_RATE);
  const conventionalInterestSaved = Math.round(amountInr * 0.115 * 2);

  return (
    <section id="lsp-workflow" className="section-padding pattern-bg" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem' }}>
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>{t('lsp_section_eyebrow')}</span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.35rem)', marginBottom: '0.85rem' }}>
            {t('lsp_section_title')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem' }}>
            {t('lsp_section_desc')}
          </p>
        </div>

        {/* 6-Step Qatar -> India LSP Architecture Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.35rem', marginBottom: '3.5rem' }}>
          {steps.map((step) => (
            <div key={step.num} className="qib-card" style={{ padding: '1.65rem', position: 'relative', borderTop: '4px solid var(--qib-blue)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--qib-blue)', background: 'var(--qib-blue-soft)', padding: '0.25rem 0.65rem', borderRadius: '999px' }}>
                  {step.tag}
                </span>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--qib-gold)' }}>{step.num}</span>
              </div>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.55rem' }}>{step.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Interactive Qatar-to-India LSP Corridor Simulator */}
        <div
          style={{
            background: 'linear-gradient(135deg, #002D52 0%, #004E89 100%)',
            color: '#FFFFFF',
            borderRadius: '18px',
            padding: '2.25rem',
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#FCE8A6', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.6rem' }}>
                <ShieldCheckIcon size={16} color="#FCE8A6" />
                <span>INTERACTIVE CORRIDOR SIMULATOR • QATAR TO INDIA LSP</span>
              </div>
              <h3 style={{ color: '#FFFFFF', fontSize: '1.55rem', marginBottom: '1rem' }}>
                Simulate Your Zero-Interest Loan Routing
              </h3>

              {/* Corridor Role Toggle */}
              <div style={{ display: 'flex', gap: '0.65rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => setRole('nri')}
                  style={{
                    padding: '0.55rem 1rem',
                    borderRadius: '8px',
                    border: role === 'nri' ? '1.5px solid var(--qib-gold-light)' : '1px solid rgba(255,255,255,0.25)',
                    background: role === 'nri' ? 'var(--qib-gold)' : 'rgba(255,255,255,0.08)',
                    color: role === 'nri' ? '#002847' : '#FFFFFF',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: '0.84rem'
                  }}
                >
                  Qatar NRI Sponsoring Family
                </button>
                <button
                  onClick={() => setRole('resident')}
                  style={{
                    padding: '0.55rem 1rem',
                    borderRadius: '8px',
                    border: role === 'resident' ? '1.5px solid var(--qib-gold-light)' : '1px solid rgba(255,255,255,0.25)',
                    background: role === 'resident' ? 'var(--qib-gold)' : 'rgba(255,255,255,0.08)',
                    color: role === 'resident' ? '#002847' : '#FFFFFF',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: '0.84rem'
                  }}
                >
                  Indian Resident Borrower
                </button>
              </div>

              {/* Hub Selector */}
              <div style={{ marginBottom: '1.1rem' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#B7D4EE', marginBottom: '0.4rem', fontWeight: 600 }}>
                  Select Indian Receiving Hub & Regional Language Desk
                </label>
                <select
                  value={selectedHubIdx}
                  onChange={(e) => setSelectedHubIdx(Number(e.target.value))}
                  className="qib-input"
                  style={{ background: '#00203C', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
                >
                  {REGIONAL_HUBS.slice(0, 5).map((hub, idx) => (
                    <option key={hub.hubCode} value={idx}>
                      {hub.city}, {hub.state} — {hub.language}
                    </option>
                  ))}
                </select>
              </div>

              {/* Loan Type & Amount */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#B7D4EE', marginBottom: '0.4rem', fontWeight: 600 }}>
                    Sharia Facility Type
                  </label>
                  <select
                    value={loanType}
                    onChange={(e) => setLoanType(e.target.value as 'qard' | 'murabaha' | 'education')}
                    className="qib-input"
                    style={{ background: '#00203C', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
                  >
                    <option value="qard">Qard Hasan (0% Benevolent)</option>
                    <option value="education">Ilm Education Qard (0%)</option>
                    <option value="murabaha">Home / Asset Murabaha</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#B7D4EE', marginBottom: '0.4rem', fontWeight: 600 }}>
                    Amount (₹ INR)
                  </label>
                  <input
                    type="number"
                    min={25000}
                    max={5000000}
                    step={25000}
                    value={amountInr}
                    onChange={(e) => setAmountInr(Math.max(10000, Number(e.target.value) || 0))}
                    className="qib-input"
                    style={{ background: '#00203C', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.25)' }}
                  />
                </div>
              </div>
            </div>

            {/* Live Routing Blueprint Output */}
            <div style={{ background: '#FFFFFF', color: 'var(--text-primary)', borderRadius: '14px', padding: '1.65rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--qib-blue)', textTransform: 'uppercase' }}>
                    LSP ROUTING PREVIEW ({activeHub.hubCode})
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '1.08rem', color: 'var(--qib-blue-dark)' }}>
                    Doha Pool → {activeHub.partnerRE}
                  </div>
                </div>
                <span className="badge-zero">0.00% RIBA</span>
              </div>

              <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.88rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Origination Mode:</span>
                  <span style={{ fontWeight: 700 }}>{role === 'nri' ? 'Qatar QID + Salary Verification' : 'Doha Social Pool + India Aadhaar'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>QAR Capital Backing:</span>
                  <span style={{ fontWeight: 700, color: 'var(--qib-blue)' }}>{qarRequired.toLocaleString()} QAR</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>INR Direct Disbursal:</span>
                  <span style={{ fontWeight: 800, color: 'var(--qib-blue-dark)' }}>₹{amountInr.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Vernacular KFS Language:</span>
                  <span style={{ fontWeight: 700 }}>{activeHub.language}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--success-bg)', padding: '0.55rem 0.75rem', borderRadius: '8px' }}>
                  <span style={{ color: 'var(--success)', fontWeight: 600 }}>Est. Interest Saved (24 mo):</span>
                  <span style={{ color: 'var(--success)', fontWeight: 800 }}>₹{conventionalInterestSaved.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                <CheckCircleIcon size={16} color="var(--success)" />
                <span>Complies with RBI Digital Lending Directions & AAOIFI Sharia Standards</span>
              </div>

              <button
                onClick={() => navigate(`/apply?amount=${amountInr}&hub=${activeHub.hubCode}&type=${loanType}`)}
                className="btn-primary"
                style={{ width: '100%', padding: '0.9rem' }}
              >
                <span>Start {loanType === 'murabaha' ? 'Murabaha' : '0% Qard Hasan'} Application</span>
                <ArrowRightIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LspWorkflow;
