import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import LspWorkflow from '../components/LspWorkflow';
import DigitalChannels from '../components/DigitalChannels';

const LspProcessPage: FC = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '3.5rem 0' }}>
        <div className="container">
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>REGULATED CROSS-BORDER LENDING ARCHITECTURE</span>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', marginBottom: '0.6rem' }}>
            {t('lsp_section_title')}
          </h1>
          <p style={{ color: '#D4E5F5', maxWidth: '720px' }}>
            Detailed operational blueprint showing how capital flows from Qatar (QAR) to Indian borrowers (INR) with zero interest, direct RBI Regulated Entity (RE) disbursal, and 7-language KFS transparency.
          </p>
        </div>
      </div>
      <LspWorkflow />
      <DigitalChannels />
    </div>
  );
};

export default LspProcessPage;
