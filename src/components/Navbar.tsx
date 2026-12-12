import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { GlobeIcon, MenuIcon, CloseIcon, ShieldCheckIcon } from './Icons';

const Navbar: FC = () => {
  const { t, i18n } = useTranslation();
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState<'personal' | 'nri' | 'lsp' | 'msme'>('personal');

  const currentLangCode = (i18n.language || 'en').split('-')[0];
  const currentLang = SUPPORTED_LANGUAGES.find((l) => l.code === currentLangCode) || SUPPORTED_LANGUAGES[0];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setLangMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000, background: '#FFFFFF', boxShadow: 'var(--shadow-sm)' }}>
      {/* QIB-Style Top Utility Bar */}
      <div style={{ background: 'var(--qib-blue-dark)', color: '#E2EDF7', fontSize: '0.78rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: '38px', gap: '1rem', flexWrap: 'wrap', padding: '0.35rem 1.5rem' }}>
          {/* Segment Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', flexWrap: 'wrap' }}>
            {[
              { id: 'personal' as const, label: t('seg_personal'), path: '/' },
              { id: 'nri' as const, label: t('seg_nri'), path: '/loans' },
              { id: 'lsp' as const, label: t('seg_lsp'), path: '/lsp-process' },
              { id: 'msme' as const, label: t('seg_msme'), path: '/loans' }
            ].map((seg) => (
              <button
                key={seg.id}
                onClick={() => {
                  setActiveSegment(seg.id);
                  navigate(seg.path);
                }}
                style={{
                  background: activeSegment === seg.id ? 'rgba(255,255,255,0.16)' : 'transparent',
                  color: activeSegment === seg.id ? '#FFFFFF' : '#B7CDE2',
                  border: 'none',
                  padding: '0.28rem 0.65rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.76rem',
                  fontWeight: activeSegment === seg.id ? 700 : 500
                }}
              >
                {seg.label}
              </button>
            ))}
          </div>

          {/* Right Utilities: Helplines + 7-Language Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
            <span className="hide-mobile" style={{ color: '#B7CDE2', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheckIcon size={14} color="var(--qib-gold-light)" />
              <span>IN: 1800-120-0786 • QA: +974 4444-8444</span>
            </span>

            {/* Language Quick Pills + Dropdown */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                aria-label="Select Language"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(198, 156, 44, 0.2)',
                  color: '#FCE7A2',
                  border: '1px solid rgba(223, 185, 78, 0.45)',
                  padding: '0.25rem 0.7rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  fontWeight: 600
                }}
              >
                <GlobeIcon size={14} color="#FCE7A2" />
                <span>{currentLang.nativeName}</span>
                <span style={{ fontSize: '0.65rem' }}>▼</span>
              </button>

              {langMenuOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    right: 0,
                    width: '255px',
                    background: '#FFFFFF',
                    color: 'var(--text-primary)',
                    borderRadius: '10px',
                    boxShadow: 'var(--shadow-lg)',
                    border: '1px solid var(--border)',
                    padding: '0.5rem',
                    zIndex: 1100
                  }}
                >
                  <div style={{ padding: '0.4rem 0.6rem', fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    7 Indian Languages & English
                  </div>
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.55rem 0.65rem',
                        border: 'none',
                        borderRadius: '6px',
                        background: currentLangCode === lang.code ? 'var(--qib-blue-soft)' : 'transparent',
                        color: currentLangCode === lang.code ? 'var(--qib-blue)' : 'var(--text-primary)',
                        fontWeight: currentLangCode === lang.code ? 700 : 500,
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontSize: '0.84rem'
                      }}
                    >
                      <span>{lang.nativeName}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{lang.region}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Direct One-Click Language Strip for Visibility across India */}
        <div style={{ background: '#002747', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.3rem 1.5rem', overflowX: 'auto', scrollbarWidth: 'none' }}>
            <span style={{ fontSize: '0.7rem', color: '#8FB2D1', whiteSpace: 'nowrap', fontWeight: 600 }}>Language:</span>
            {SUPPORTED_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                style={{
                  padding: '0.16rem 0.6rem',
                  borderRadius: '999px',
                  border: currentLangCode === lang.code ? '1px solid var(--qib-gold-light)' : '1px solid rgba(255,255,255,0.14)',
                  background: currentLangCode === lang.code ? 'var(--qib-gold)' : 'transparent',
                  color: currentLangCode === lang.code ? '#002747' : '#D4E4F4',
                  fontSize: '0.74rem',
                  fontWeight: currentLangCode === lang.code ? 700 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main QIB Navigation Bar */}
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: '72px', gap: '1rem' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--qib-blue) 0%, var(--qib-blue-dark) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid var(--qib-gold)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '1.1rem'
            }}
          >
            QIB
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.12rem', color: 'var(--qib-blue-dark)', lineHeight: 1.15 }}>
              {t('app_name')}
            </div>
            <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--qib-gold)' }}>
              {t('app_subtitle')}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hide-mobile" style={{ alignItems: 'center', gap: '1.1rem' }}>
          {[
            { path: '/loans', label: t('nav_loans') },
            { path: '/how-it-works', label: t('nav_how_it_works') },
            { path: '/lsp-process', label: t('nav_lsp_flow') },
            { path: '/about', label: t('nav_about') },
            { path: '/who-we-are', label: t('nav_who_we_are') },
            { path: '/contact', label: t('nav_contact') }
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                textDecoration: 'none',
                color: isActive(item.path) ? 'var(--qib-blue)' : 'var(--text-primary)',
                fontWeight: isActive(item.path) ? 700 : 600,
                fontSize: '0.88rem',
                padding: '0.4rem 0',
                borderBottom: isActive(item.path) ? '2px solid var(--qib-gold)' : '2px solid transparent',
                transition: 'color 0.2s'
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hide-mobile" style={{ alignItems: 'center', gap: '0.65rem' }}>
          {isAuthenticated ? (
            <>
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--qib-blue-dark)' }}>
                {user?.name}
              </span>
              <button onClick={handleLogout} className="btn-outline" style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}>
                {t('logout')}
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-outline" style={{ padding: '0.5rem 0.95rem', fontSize: '0.84rem' }}>
              {t('login')}
            </Link>
          )}
          <Link to="/apply" className="btn-gold" style={{ padding: '0.55rem 1.1rem', fontSize: '0.85rem' }}>
            {t('apply_loan_cta')}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="show-mobile"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          style={{ background: 'var(--qib-blue-soft)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.45rem', color: 'var(--qib-blue-dark)', cursor: 'pointer' }}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)', padding: '1rem 1.5rem 1.5rem', display: 'grid', gap: '0.75rem' }}>
          {[
            { path: '/', label: t('seg_personal') },
            { path: '/loans', label: t('nav_loans') },
            { path: '/how-it-works', label: t('nav_how_it_works') },
            { path: '/lsp-process', label: t('nav_lsp_flow') },
            { path: '/calculators', label: t('qa_calc') },
            { path: '/about', label: t('nav_about') },
            { path: '/who-we-are', label: t('nav_who_we_are') },
            { path: '/governance', label: t('nav_governance') },
            { path: '/glossary', label: t('nav_glossary') },
            { path: '/contact', label: t('nav_contact') },
            { path: '/terms', label: t('terms_of_use') }
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              style={{ textDecoration: 'none', color: 'var(--text-primary)', fontWeight: 600, padding: '0.5rem 0', borderBottom: '1px solid var(--bg-main)' }}
            >
              {item.label}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-outline" style={{ flex: 1 }}>
              {t('login')}
            </Link>
            <Link to="/apply" onClick={() => setMobileOpen(false)} className="btn-gold" style={{ flex: 1 }}>
              {t('apply_loan_cta')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
