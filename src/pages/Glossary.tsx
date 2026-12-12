import type { FC } from 'react';
import { useTranslation } from 'react-i18next';

const Glossary: FC = () => {
  const { t } = useTranslation();

  const terms = [
    {
      title: t('qard_hasan'),
      badge: '0% Interest',
      description: 'A benevolent interest-free loan where the borrower returns strictly the principal amount borrowed. Used for medical, education, and family emergency needs in our Qatar–India LSP corridor.'
    },
    {
      title: t('murabaha'),
      badge: 'Asset-Backed',
      description: 'A transparent cost-plus sale arrangement. The Indian Regulated Entity purchases a home, equipment, or asset on behalf of the borrower and sells it at a pre-agreed, disclosed price payable in fixed installments.'
    },
    {
      title: t('ijarah'),
      badge: 'Lease-to-Own',
      description: 'A Sharia-compliant leasing contract where the financing partner acquires a vehicle or asset and leases it to the customer at a fixed rental, transferring ownership at completion.'
    },
    {
      title: t('mudarabah'),
      badge: 'Profit Sharing',
      description: 'A participatory investment partnership between capital provider (Rab-ul-Maal) and manager (Mudarib). Used in our Misk India & Hajj Goal Savings accounts.'
    },
    {
      title: t('musharakah'),
      badge: 'Joint Equity',
      description: 'A joint venture partnership (including Diminishing Musharakah for homes) where partners share capital ownership, profits, and asset risk proportionately.'
    },
    {
      title: t('sukuk'),
      badge: 'Islamic Certificates',
      description: 'Asset-backed Islamic certificates representing undivided ownership in real assets or projects, providing ethical capital liquidity from Doha pools.'
    }
  ];

  return (
    <div className="section-padding pattern-bg">
      <div className="container" style={{ maxWidth: '880px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="badge-gold" style={{ marginBottom: '0.65rem' }}>ISLAMIC FINANCE & LSP CONCEPTS</span>
          <h1 style={{ marginBottom: '0.65rem' }}>{t('glossary')}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Clear definitions of interest-free Sharia financing structures and Indian LSP terminology.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '1.25rem' }}>
          {terms.map((term) => (
            <div key={term.title} className="qib-card" style={{ padding: '1.65rem', borderInlineStart: '4px solid var(--qib-blue)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <h3 style={{ color: 'var(--qib-blue-dark)', fontSize: '1.15rem' }}>{term.title}</h3>
                <span className="badge-zero">{term.badge}</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.94rem' }}>{term.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Glossary;
