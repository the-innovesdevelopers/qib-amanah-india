import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import FinancialCalculators from '../components/FinancialCalculators';
import InvestmentDashboard from '../components/InvestmentDashboard';

const CalculatorsPage: FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '3.5rem 0' }}>
        <div className="container">
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>0% RIBA SIMULATORS</span>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginBottom: '0.6rem' }}>
            {t('calc_section_title')}
          </h1>
          <p style={{ color: '#D4E5F5', maxWidth: '680px' }}>
            {t('calc_section_desc')}
          </p>
        </div>
      </div>
      <FinancialCalculators />
      <InvestmentDashboard />
    </div>
  );
};

export default CalculatorsPage;
