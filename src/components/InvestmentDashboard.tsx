import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';

const InvestmentDashboard: FC = () => {
  const { t } = useTranslation();

  const pools = [
    { name: 'Kerala & Tamil Nadu NRI Home Murabaha Pool', growth: '0% Riba • Asset-Backed', type: 'Murabaha' },
    { name: 'Doha–India Healthcare Qard Hasan Fund', growth: '0% Interest • Social Impact', type: 'Qard Hasan' },
    { name: 'Halal Solar & EV Fleet Ijarah Pool', growth: '+11.2% Halal Yield', type: 'Ijarah / Musharakah' }
  ];

  return (
    <section className="section-padding" style={{ background: 'var(--bg-main)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
          <h2>{t('investment_dashboard')}</h2>
          <Link to="/apply" className="btn-outline" style={{ fontSize: '0.85rem' }}>
            <span>Open Goal Account</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="qib-card" style={{ padding: '1.85rem', background: 'linear-gradient(135deg, #00355F 0%, #005B9A 100%)', color: '#FFFFFF', border: 'none' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FCE8A6', marginBottom: '0.4rem' }}>PARTICIPATORY CORRIDOR POOL</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>₹1,24,500.00</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '0.85rem', fontSize: '0.88rem' }}>
              <span>{t('ethical_growth')}</span>
              <span style={{ color: '#6EE7B7', fontWeight: 700 }}>+9.4% Halal Profit Share</span>
            </div>
          </div>

          <div className="qib-card" style={{ padding: '1.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h3 style={{ fontSize: '1.15rem' }}>{t('hajj_savings')}</h3>
              <span className="badge-gold">Mudarabah Goal</span>
            </div>
            <div style={{ width: '100%', height: '12px', background: 'var(--bg-main)', borderRadius: '999px', marginBottom: '0.85rem', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg, var(--qib-blue), var(--qib-gold))', borderRadius: '999px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>65% Achieved</span>
              <span style={{ fontWeight: 700, color: 'var(--qib-blue-dark)' }}>₹3,50,000 / ₹5,50,000</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {pools.map((pool) => (
            <div key={pool.name} className="qib-card" style={{ padding: '1.35rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--qib-blue-dark)' }}>{pool.name}</div>
                <span className="badge-zero">{pool.type}</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--success)', fontWeight: 700 }}>{pool.growth}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InvestmentDashboard;
