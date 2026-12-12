import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { REGIONAL_HUBS } from '../data/lspData';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { CheckCircleIcon, SmartphoneIcon, GlobeIcon } from './Icons';

const DigitalChannels: FC = () => {
  const { t, i18n } = useTranslation();

  return (
    <>
      {/* QIB-Style Digital Banking / Mobile App Section */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #00355F 0%, #005B9A 100%)', color: '#FFFFFF' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(198,156,44,0.2)', border: '1px solid rgba(223,185,78,0.5)', color: '#FCE8A6', padding: '0.3rem 0.8rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '1rem' }}>
              <SmartphoneIcon size={14} color="#FCE8A6" />
              <span>{t('app_eyebrow')}</span>
            </span>
            <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', marginBottom: '0.9rem' }}>
              {t('app_title')}
            </h2>
            <p style={{ color: '#D4E5F5', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {t('app_desc')}
            </p>
            <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.75rem' }}>
              {[t('app_feat_1'), t('app_feat_2'), t('app_feat_3'), t('app_feat_4')].map((feat) => (
                <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.95rem' }}>
                  <CheckCircleIcon size={18} color="#6EE7B7" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => i18n.changeLanguage(lang.code)}
                  style={{
                    padding: '0.45rem 0.85rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.28)',
                    background: i18n.language === lang.code ? 'var(--qib-gold)' : 'rgba(255,255,255,0.08)',
                    color: i18n.language === lang.code ? '#002847' : '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile App Interactive Preview Mockup */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth: '340px',
                background: '#FFFFFF',
                color: 'var(--text-primary)',
                borderRadius: '28px',
                padding: '1.35rem',
                border: '6px solid #0E2942',
                boxShadow: '0 24px 60px rgba(0, 15, 30, 0.45)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontWeight: 800, color: 'var(--qib-blue-dark)', fontSize: '0.95rem' }}>QIB Amanah App</span>
                <span className="badge-zero">0% RIBA</span>
              </div>

              <div style={{ background: 'linear-gradient(135deg, #00355F, #0066AA)', color: '#FFFFFF', borderRadius: '16px', padding: '1.15rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.72rem', color: '#B7D4EE' }}>Active Qard Hasan Facility</div>
                <div style={{ fontSize: '1.65rem', fontWeight: 800, margin: '0.25rem 0' }}>₹4,50,000</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#FCE8A6' }}>
                  <span>Interest: ₹0.00</span>
                  <span>Doha Sponsor Verified</span>
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                CORRIDOR TRANSFER STATUS
              </div>
              <div style={{ display: 'grid', gap: '0.55rem', fontSize: '0.8rem' }}>
                <div style={{ background: 'var(--bg-main)', padding: '0.6rem 0.75rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Fawran QAR Escrow</span>
                  <strong style={{ color: 'var(--success)' }}>✓ Settled</strong>
                </div>
                <div style={{ background: 'var(--bg-main)', padding: '0.6rem 0.75rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>RBI RE KFS Signed</span>
                  <strong style={{ color: 'var(--success)' }}>✓ Verified</strong>
                </div>
                <div style={{ background: 'var(--bg-main)', padding: '0.6rem 0.75rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>UPI / IMPS Disbursal</span>
                  <strong style={{ color: 'var(--qib-blue)' }}>Instant INR</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* India Regional Corridor & Multilingual Hubs */}
      <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 2.5rem' }}>
            <span className="badge-gold" style={{ marginBottom: '0.65rem' }}>
              <GlobeIcon size={14} color="#8A6914" />
              <span>PAN-INDIA MULTILINGUAL LSP DESKS</span>
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '0.75rem' }}>{t('hubs_title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('hubs_desc')}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
            {REGIONAL_HUBS.map((hub) => (
              <div key={hub.hubCode} className="qib-card" style={{ padding: '1.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                  <h3 style={{ fontSize: '1.1rem' }}>{hub.city}</h3>
                  <button
                    onClick={() => i18n.changeLanguage(hub.langCode)}
                    style={{
                      background: 'var(--qib-blue-soft)',
                      color: 'var(--qib-blue)',
                      border: '1px solid rgba(0,91,154,0.2)',
                      borderRadius: '999px',
                      padding: '0.2rem 0.65rem',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {hub.language}
                  </button>
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--qib-gold)', marginBottom: '0.5rem' }}>
                  {hub.state} • {hub.hubCode}
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  {hub.focus}
                </p>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '0.5rem' }}>
                  Regulated Partner: <strong>{hub.partnerRE}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default DigitalChannels;
