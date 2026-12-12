import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';

const ZakatCalculator: FC = () => {
  const { t } = useTranslation();
  const [wealth, setWealth] = useState<string>('0');
  const [result, setResult] = useState<number | null>(null);

  const calculateZakat = () => {
    const value = parseFloat(wealth);
    if (!isNaN(value)) {
      setResult(value * 0.025); // 2.5% Zakat
    }
  };

  return (
    <section className="section-padding" style={{ background: 'white' }}>
      <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem' }}>
        <h2 style={{ marginBottom: '1rem', textAlign: 'center' }}>{t('zakat_calculator')}</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Calculate your annual charitable obligation easily and transparently.
        </p>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
            {t('total_wealth')} (₹)
          </label>
          <input 
            type="number" 
            value={wealth}
            onChange={(e) => setWealth(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '1rem', 
              borderRadius: 'var(--radius)', 
              border: '1px solid var(--border)',
              fontSize: '1.1rem'
            }}
            placeholder="Enter total assets value"
          />
        </div>

        <button 
          onClick={calculateZakat}
          className="btn-primary" 
          style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
        >
          {t('calculate')}
        </button>

        {result !== null && (
          <div style={{ 
            marginTop: '2rem', 
            padding: '1.5rem', 
            background: 'var(--bg-main)', 
            borderRadius: 'var(--radius)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Calculated Zakat:</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--success)' }}>
              ₹{result.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              Base: 2.5% of total asset value
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ZakatCalculator;
