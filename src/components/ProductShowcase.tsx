import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { BANKING_PRODUCTS, type BankingProduct } from '../data/lspData';
import { ArrowRightIcon, CheckCircleIcon, ShieldCheckIcon } from './Icons';

const ProductShowcase: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'loans' | 'accounts' | 'cards' | 'takaful'>('loans');
  const [selectedKfs, setSelectedKfs] = useState<BankingProduct | null>(null);

  const tabs = [
    { id: 'loans' as const, label: t('tab_loans') },
    { id: 'accounts' as const, label: t('tab_accounts') },
    { id: 'cards' as const, label: t('tab_cards') },
    { id: 'takaful' as const, label: t('tab_takaful') }
  ];

  const visibleProducts = BANKING_PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div>
            <span className="badge-gold" style={{ marginBottom: '0.65rem' }}>{t('products_eyebrow')}</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>{t('products_title')}</h2>
          </div>

          {/* QIB-style Category Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', background: '#FFFFFF', padding: '0.4rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.6rem 1.15rem',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  background: activeTab === tab.id ? 'var(--qib-blue)' : 'transparent',
                  color: activeTab === tab.id ? '#FFFFFF' : 'var(--text-secondary)',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {visibleProducts.map((product) => (
            <div key={product.id} className="qib-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem', flexWrap: 'wrap' }}>
                  <span className="badge-zero">{product.interestRate}</span>
                  <span style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--qib-blue)', background: 'var(--qib-blue-soft)', padding: '0.25rem 0.65rem', borderRadius: '6px' }}>
                    {product.shariaStructure}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.22rem', marginBottom: '0.4rem' }}>{product.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  {product.subtitle}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', background: 'var(--bg-main)', padding: '0.85rem', borderRadius: '10px', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>MAX LIMIT / CAP</div>
                    <div style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--qib-blue-dark)' }}>{product.maxLimit}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>TENURE / FEATURE</div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--text-primary)' }}>{product.tenureOrFeature}</div>
                  </div>
                </div>

                <div style={{ fontSize: '0.78rem', color: 'var(--qib-blue)', fontWeight: 600, marginBottom: '0.9rem', background: 'var(--qib-blue-soft)', padding: '0.5rem 0.75rem', borderRadius: '8px' }}>
                  <strong>LSP Flow:</strong> {product.corridorRole}
                </div>

                <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.45rem', marginBottom: '1.35rem' }}>
                  {product.highlights.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <span style={{ marginTop: '2px', flexShrink: 0 }}>
                        <CheckCircleIcon size={15} color="var(--success)" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <button
                  onClick={() => navigate('/apply')}
                  className="btn-primary"
                  style={{ flex: 1, padding: '0.7rem 1rem', fontSize: '0.86rem' }}
                >
                  <span>{t('apply_loan_cta')}</span>
                  <ArrowRightIcon size={16} />
                </button>
                <button
                  onClick={() => setSelectedKfs(product)}
                  className="btn-outline"
                  style={{ padding: '0.7rem 0.9rem', fontSize: '0.82rem' }}
                >
                  KFS
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KFS & Sharia Certificate Preview Modal */}
      {selectedKfs && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 24, 46, 0.65)',
            backdropFilter: 'blur(4px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setSelectedKfs(null)}
        >
          <div
            style={{ background: '#FFFFFF', maxWidth: '540px', width: '100%', borderRadius: '16px', padding: '2rem', boxShadow: 'var(--shadow-lg)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="badge-zero">
                <ShieldCheckIcon size={14} color="var(--success)" />
                <span>RBI KEY FACT STATEMENT (KFS) PREVIEW</span>
              </span>
              <button
                onClick={() => setSelectedKfs(null)}
                style={{ border: 'none', background: 'var(--bg-main)', padding: '0.35rem 0.7rem', borderRadius: '6px', cursor: 'pointer', fontWeight: 700 }}
              >
                ✕
              </button>
            </div>
            <h3 style={{ marginBottom: '0.35rem' }}>{selectedKfs.title}</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Sharia Contract: <strong>{selectedKfs.shariaStructure}</strong>
            </p>
            <div style={{ display: 'grid', gap: '0.65rem', background: 'var(--bg-main)', padding: '1rem', borderRadius: '10px', fontSize: '0.86rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Interest Rate (Riba):</span>
                <strong style={{ color: 'var(--success)' }}>0.00% p.a.</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Cap / Facility Limit:</span>
                <strong>{selectedKfs.maxLimit}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Corridor Architecture:</span>
                <strong style={{ textAlign: 'right', maxWidth: '280px' }}>{selectedKfs.corridorRole}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Late Penalty Policy:</span>
                <strong>100% Donated to Verified Waqf Charity</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Cooling-Off / Look-up Period:</span>
                <strong>3 Days (Zero Exit Fee under RBI Rules)</strong>
              </div>
            </div>
            <button onClick={() => { setSelectedKfs(null); navigate('/apply'); }} className="btn-gold" style={{ width: '100%' }}>
              Proceed to Official Application
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductShowcase;
