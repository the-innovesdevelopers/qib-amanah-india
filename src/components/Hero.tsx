import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { QAR_TO_INR_RATE } from '../data/lspData';
import {
  ArrowRightIcon,
  CalculatorIcon,
  FileCheckIcon,
  RepeatIcon,
  ShieldCheckIcon,
  BuildingIcon
} from './Icons';

const Hero: FC = () => {
  const { t } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      badge: t('hero_badge_1'),
      title: t('hero_title_1'),
      desc: t('hero_desc_1'),
      primaryCta: t('hero_cta_1'),
      primaryLink: '/apply',
      secondaryCta: t('hero_sec_1'),
      secondaryLink: '/lsp-process'
    },
    {
      badge: t('hero_badge_2'),
      title: t('hero_title_2'),
      desc: t('hero_desc_2'),
      primaryCta: t('hero_cta_2'),
      primaryLink: '/apply',
      secondaryCta: t('hero_sec_2'),
      secondaryLink: '/calculators'
    },
    {
      badge: t('hero_badge_3'),
      title: t('hero_title_3'),
      desc: t('hero_desc_3'),
      primaryCta: t('hero_cta_3'),
      primaryLink: '/governance',
      secondaryCta: t('hero_sec_3'),
      secondaryLink: '/terms'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeSlide];

  return (
    <section style={{ position: 'relative', paddingBottom: '3.5rem', background: 'var(--bg-main)' }}>
      {/* QIB-style Full-Width Blue Gradient Banner */}
      <div className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '4rem 0 6.5rem', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          {/* Left Slide Copy */}
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                background: 'rgba(198, 156, 44, 0.2)',
                border: '1px solid rgba(223, 185, 78, 0.5)',
                color: '#FCE8A6',
                padding: '0.35rem 0.9rem',
                borderRadius: '999px',
                fontSize: '0.76rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                marginBottom: '1.25rem'
              }}
            >
              <ShieldCheckIcon size={15} color="#FCE8A6" />
              <span>{current.badge}</span>
            </div>

            <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.95rem, 3.8vw, 3.1rem)', lineHeight: 1.15, marginBottom: '1.1rem' }}>
              {current.title}
            </h1>

            <p style={{ color: '#D4E5F5', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '590px', marginBottom: '2rem' }}>
              {current.desc}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <Link to={current.primaryLink} className="btn-gold" style={{ padding: '0.9rem 1.75rem', fontSize: '1rem' }}>
                <span>{current.primaryCta}</span>
                <ArrowRightIcon size={18} />
              </Link>
              <Link
                to={current.secondaryLink}
                style={{
                  padding: '0.9rem 1.6rem',
                  borderRadius: '8px',
                  border: '1.5px solid rgba(255,255,255,0.45)',
                  color: '#FFFFFF',
                  textDecoration: 'none',
                  fontWeight: 600,
                  background: 'rgba(255,255,255,0.08)'
                }}
              >
                {current.secondaryCta}
              </Link>
            </div>

            {/* Slide Dots */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  style={{
                    width: activeSlide === idx ? '32px' : '10px',
                    height: '10px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    background: activeSlide === idx ? 'var(--qib-gold-light)' : 'rgba(255,255,255,0.35)',
                    transition: 'all 0.25s ease'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right Live Corridor Widget (Doha QAR -> India INR LSP Snapshot) */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              borderRadius: '18px',
              padding: '1.75rem',
              boxShadow: '0 24px 48px rgba(0, 20, 40, 0.35)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#FCE8A6', fontWeight: 700, textTransform: 'uppercase' }}>
                  QATAR ↔ INDIA LSP LIVE DESK
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFFFFF' }}>
                  Zero-Interest Corridor Monitor
                </div>
              </div>
              <span style={{ background: 'rgba(13, 148, 104, 0.28)', border: '1px solid #34D399', color: '#A7F3D0', padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700 }}>
                ● ACTIVE
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1.1rem' }}>
              <div style={{ background: 'rgba(0, 28, 54, 0.55)', padding: '0.9rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '0.72rem', color: '#A6C4DF' }}>Indicative Corridor Rate</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF' }}>1 QAR = ₹{QAR_TO_INR_RATE}</div>
              </div>
              <div style={{ background: 'rgba(0, 28, 54, 0.55)', padding: '0.9rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: '0.72rem', color: '#A6C4DF' }}>Interest / Riba Rate</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#6EE7B7' }}>0.00% APR</div>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '1rem', marginBottom: '1rem', fontSize: '0.84rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                <span style={{ color: '#C6DCF0' }}>Origination (Doha):</span>
                <span style={{ fontWeight: 700 }}>QIB Pool / QID Sponsor</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                <span style={{ color: '#C6DCF0' }}>Regulatory Rail:</span>
                <span style={{ fontWeight: 700 }}>QCB ↔ FEMA AD-I ↔ RBI RE</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#C6DCF0' }}>Indian Disbursal:</span>
                <span style={{ fontWeight: 700, color: '#FCE8A6' }}>Direct INR via IMPS / UPI / RTGS</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', textAlign: 'center', fontSize: '0.72rem', color: '#E2EDF7' }}>
              <div style={{ background: 'rgba(255,255,255,0.08)', padding: '0.5rem 0.25rem', borderRadius: '8px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#FCE8A6' }}>0%</div>
                <div>{t('stat_riba')}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.08)', padding: '0.5rem 0.25rem', borderRadius: '8px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#FCE8A6' }}>7</div>
                <div>{t('stat_languages')}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.08)', padding: '0.5rem 0.25rem', borderRadius: '8px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#FCE8A6' }}>24h</div>
                <div>{t('stat_corridor')}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.08)', padding: '0.5rem 0.25rem', borderRadius: '8px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#FCE8A6' }}>KFS</div>
                <div>{t('stat_rbi')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QIB-Signature Floating "I Want To..." Quick Action Bar */}
      <div className="container" style={{ marginTop: '-3.1rem', position: 'relative', zIndex: 20 }}>
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '14px',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border)',
            padding: '1.15rem 1.4rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '1rem'
          }}
        >
          <div style={{ fontWeight: 800, color: 'var(--qib-blue-dark)', fontSize: '0.95rem', minWidth: '125px', borderInlineEnd: '2px solid var(--qib-gold)', paddingInlineEnd: '1rem' }}>
            {t('qa_title')}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.65rem', flex: 1 }}>
            {[
              { label: t('qa_apply'), to: '/apply', icon: <FileCheckIcon size={18} color="var(--qib-blue)" /> },
              { label: t('qa_track'), to: '/lsp-process', icon: <RepeatIcon size={18} color="var(--qib-blue)" /> },
              { label: t('qa_calc'), to: '/calculators', icon: <CalculatorIcon size={18} color="var(--qib-blue)" /> },
              { label: t('qa_kfs'), to: '/governance', icon: <ShieldCheckIcon size={18} color="var(--qib-blue)" /> },
              { label: t('qa_account'), to: '/signup', icon: <BuildingIcon size={18} color="var(--qib-blue)" /> }
            ].map((action) => (
              <Link
                key={action.label}
                to={action.to}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '10px',
                  background: 'var(--qib-blue-soft)',
                  color: 'var(--qib-blue-dark)',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  border: '1px solid rgba(0, 91, 154, 0.12)',
                  transition: 'all 0.2s'
                }}
              >
                {action.icon}
                <span>{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
