import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import ProductShowcase from '../components/ProductShowcase';

const LoansPage: FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '3.5rem 0' }}>
        <div className="container">
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>QATAR–INDIA SHARIA PRODUCTS</span>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginBottom: '0.6rem' }}>
            {t('nav_loans')} & {t('nav_accounts')}
          </h1>
          <p style={{ color: '#D4E5F5', maxWidth: '680px' }}>
            Explore Qard Hasan (0% benevolent loans), Amanah Home Murabaha, Ilm Education Qard, Ethical Cards, and Takaful protection tailored for India and Qatar NRIs.
          </p>
        </div>
      </div>
      <ProductShowcase />
    </div>
  );
};

export default LoansPage;
