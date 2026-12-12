import type { FC } from 'react';
import { useTranslation } from 'react-i18next';

const Terms: FC = () => {
  const { t } = useTranslation();

  return (
    <div className="section-padding pattern-bg">
      <div className="container" style={{ maxWidth: '880px' }}>
        <h1 style={{ marginBottom: '1.5rem' }}>{t('terms_and_conditions')}</h1>

        <div className="qib-card" style={{ padding: '1.75rem', marginBottom: '2rem', borderInlineStart: '4px solid var(--qib-gold)', background: 'var(--qib-gold-pale)' }}>
          <h3 style={{ marginBottom: '0.6rem', color: 'var(--qib-blue-dark)' }}>{t('disclaimer_title')}</h3>
          <p style={{ lineHeight: '1.7', color: 'var(--text-primary)', fontSize: '0.94rem' }}>
            {t('disclaimer_text')}
          </p>
        </div>

        <div className="qib-card" style={{ padding: '2rem', display: 'grid', gap: '1.5rem' }}>
          <section>
            <h3 style={{ marginBottom: '0.5rem' }}>1. Lending Service Provider (LSP) Role & Direct Disbursal</h3>
            <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
              QIB Amanah India acts strictly as a digital Lending Service Provider (LSP) facilitating origination, vernacular onboarding, and Doha-to-India credit evaluation. All INR loan disbursals and repayments flow directly between our RBI-regulated partner NBFC/Bank (RE) and the borrower’s verified Indian bank account.
            </p>
          </section>

          <section>
            <h3 style={{ marginBottom: '0.5rem' }}>2. Mandatory Key Fact Statement (KFS) & 0% Riba Guarantee</h3>
            <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
              Before executing any loan agreement, borrowers receive a standardized KFS in their chosen language (English, Tamil, Hindi, Malayalam, Telugu, Urdu, or Kannada) stating 0.00% interest (Riba), exact tenure, and a 3-day cooling-off period with zero prepayment penalties.
            </p>
          </section>

          <section>
            <h3 style={{ marginBottom: '0.5rem' }}>3. Cross-Border FEMA & QCB Compliance</h3>
            <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
              Qatar-to-India NRI sponsorship and capital backing are routed through Authorized Dealer Category-I (AD-I) banking rails in strict compliance with FEMA (Foreign Exchange Management Act) and Qatar Central Bank anti-money laundering norms.
            </p>
          </section>

          <section>
            <h3 style={{ marginBottom: '0.5rem' }}>4. Grievance Redressal Officer (India & Doha)</h3>
            <p style={{ lineHeight: '1.7', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
              Nodal Grievance Officer: <strong>Mr. Salman Farooqui</strong> • Email: <code>grievance@qibamanah.in</code> • Toll-Free: <strong>1800-120-0786</strong> • Escalation via RBI Sachet / CMS Portal if unresolved within 30 days.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
