import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { QAR_TO_INR_RATE } from '../data/lspData';
import { CalculatorIcon, ShieldCheckIcon } from './Icons';

const FinancialCalculators: FC = () => {
  const { t } = useTranslation();
  const [activeCalc, setActiveCalc] = useState<'loan' | 'zakat'>('loan');

  // Loan Calculator State
  const [amount, setAmount] = useState<number>(500000);
  const [months, setMonths] = useState<number>(24);
  const [contract, setContract] = useState<'qard' | 'murabaha'>('qard');

  // Conventional Indian bank benchmark (11.5% p.a. reducing)
  const monthlyRate = 0.115 / 12;
  const conventionalEmi =
    (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
  const conventionalTotal = Math.round(conventionalEmi * months);

  // QIB Amanah: Qard Hasan = 0% markup; Murabaha = transparent 4.5% flat asset service/cost margin
  const totalRepayable = contract === 'qard' ? amount : Math.round(amount * (1 + 0.045 * (months / 12)));
  const monthlyInstallment = Math.round(totalRepayable / months);
  const interestSaved = Math.max(0, conventionalTotal - totalRepayable);
  const qarEquivalent = Math.round(amount / QAR_TO_INR_RATE);

  // Zakat State
  const [cashAssets, setCashAssets] = useState<number>(400000);
  const [goldValue, setGoldValue] = useState<number>(250000);
  const [halalInvestments, setHalalInvestments] = useState<number>(150000);
  const [shortTermDebts, setShortTermDebts] = useState<number>(50000);

  const netZakatable = Math.max(0, cashAssets + goldValue + halalInvestments - shortTermDebts);
  const nisabThresholdInr = 65000; // Approx 595g silver Nisab benchmark in INR
  const zakatDue = netZakatable >= nisabThresholdInr ? Math.round(netZakatable * 0.025) : 0;

  return (
    <section className="section-padding" style={{ background: '#FFFFFF' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
          <span className="badge-zero" style={{ marginBottom: '0.65rem' }}>
            <CalculatorIcon size={14} color="var(--success)" />
            <span>TRANSPARENT ETHICAL TOOLS</span>
          </span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '0.75rem' }}>
            {t('calc_section_title')}
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>{t('calc_section_desc')}</p>
        </div>

        {/* Switcher */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveCalc('loan')}
            className={activeCalc === 'loan' ? 'btn-primary' : 'btn-outline'}
          >
            {t('tab_loan_calc')}
          </button>
          <button
            onClick={() => setActiveCalc('zakat')}
            className={activeCalc === 'zakat' ? 'btn-primary' : 'btn-outline'}
          >
            {t('tab_zakat_calc')}
          </button>
        </div>

        {activeCalc === 'loan' ? (
          <div className="qib-card" style={{ maxWidth: '960px', margin: '0 auto', padding: '2.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '2rem' }}>
            {/* Inputs */}
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t('loan_amount')}</label>
                  <strong style={{ color: 'var(--qib-blue)' }}>₹{amount.toLocaleString('en-IN')}</strong>
                </div>
                <input
                  type="range"
                  min={50000}
                  max={5000000}
                  step={25000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--qib-blue)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>₹50,000</span>
                  <span>₹50,00,000</span>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <label style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t('tenure_months')}</label>
                  <strong style={{ color: 'var(--qib-blue)' }}>{months} Months</strong>
                </div>
                <input
                  type="range"
                  min={6}
                  max={84}
                  step={6}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  style={{ width: '100%', accentColor: 'var(--qib-blue)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>6 Mo</span>
                  <span>84 Mo (7 Yrs)</span>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.45rem' }}>
                  {t('contract_type')}
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                  <button
                    onClick={() => setContract('qard')}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: contract === 'qard' ? '2px solid var(--qib-blue)' : '1px solid var(--border)',
                      background: contract === 'qard' ? 'var(--qib-blue-soft)' : '#FFFFFF',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontSize: '0.84rem',
                      color: 'var(--qib-blue-dark)'
                    }}
                  >
                    Qard Hasan (0% Riba)
                  </button>
                  <button
                    onClick={() => setContract('murabaha')}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: contract === 'murabaha' ? '2px solid var(--qib-blue)' : '1px solid var(--border)',
                      background: contract === 'murabaha' ? 'var(--qib-blue-soft)' : '#FFFFFF',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontSize: '0.84rem',
                      color: 'var(--qib-blue-dark)'
                    }}
                  >
                    Asset Murabaha
                  </button>
                </div>
              </div>
            </div>

            {/* Result Panel */}
            <div style={{ background: 'var(--qib-blue-dark)', color: '#FFFFFF', borderRadius: '14px', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.76rem', color: '#FCE8A6', fontWeight: 700 }}>{t('monthly_installment')}</span>
                  <span style={{ background: 'rgba(13, 148, 104, 0.28)', color: '#6EE7B7', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700 }}>
                    {contract === 'qard' ? '0.00% INTEREST' : 'FIXED ASSET MARGIN'}
                  </span>
                </div>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.25rem' }}>
                  ₹{monthlyInstallment.toLocaleString('en-IN')}<span style={{ fontSize: '0.95rem', fontWeight: 500, color: '#B7D4EE' }}>/mo</span>
                </div>

                <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.88rem', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#B7D4EE' }}>{t('total_repayable')}:</span>
                    <strong>₹{totalRepayable.toLocaleString('en-IN')}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#B7D4EE' }}>{t('qar_equivalent')}:</span>
                    <strong>{qarEquivalent.toLocaleString()} QAR</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(13, 148, 104, 0.2)', padding: '0.65rem 0.8rem', borderRadius: '8px', marginTop: '0.35rem' }}>
                    <span style={{ color: '#A7F3D0', fontWeight: 600 }}>{t('interest_saved')}:</span>
                    <strong style={{ color: '#6EE7B7', fontSize: '1.05rem' }}>₹{interestSaved.toLocaleString('en-IN')}</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.76rem', color: '#B7D4EE', marginTop: '1.25rem' }}>
                <ShieldCheckIcon size={15} color="#FCE8A6" />
                <span>Zero compounding penalties • Mandatory KFS before disbursal</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="qib-card" style={{ maxWidth: '860px', margin: '0 auto', padding: '2.25rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>Cash, Bank & NRE Balances (₹)</label>
                <input type="number" className="qib-input" value={cashAssets} onChange={(e) => setCashAssets(Number(e.target.value) || 0)} />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>Gold & Silver Value (₹)</label>
                <input type="number" className="qib-input" value={goldValue} onChange={(e) => setGoldValue(Number(e.target.value) || 0)} />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>Sharia Shares / Sukuk / Inventory (₹)</label>
                <input type="number" className="qib-input" value={halalInvestments} onChange={(e) => setHalalInvestments(Number(e.target.value) || 0)} />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>Deductible Short-Term Liabilities / Qard (₹)</label>
                <input type="number" className="qib-input" value={shortTermDebts} onChange={(e) => setShortTermDebts(Number(e.target.value) || 0)} />
              </div>
            </div>

            <div style={{ background: 'var(--qib-blue-soft)', border: '1px solid rgba(0, 91, 154, 0.2)', borderRadius: '14px', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--qib-blue)', marginBottom: '0.4rem' }}>
                NET ZAKATABLE WEALTH
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--qib-blue-dark)', marginBottom: '1.25rem' }}>
                ₹{netZakatable.toLocaleString('en-IN')}
              </div>
              <div style={{ background: '#FFFFFF', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  {t('calculated_zakat')}
                </div>
                <div style={{ fontSize: '2.35rem', fontWeight: 800, color: 'var(--success)' }}>
                  ₹{zakatDue.toLocaleString('en-IN')}
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                  {netZakatable >= nisabThresholdInr
                    ? 'Above indicative Silver Nisab (₹65,000). Eligible for Zakat.'
                    : 'Below indicative Silver Nisab (₹65,000). Voluntary Sadaqah applies.'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FinancialCalculators;
