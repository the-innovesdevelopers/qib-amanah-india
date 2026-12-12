import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './Icons';

const CorporateStoriesSection: FC = () => {
  const { t } = useTranslation();

  const cards = [
    {
      title: t('nav_about'),
      eyebrow: 'HISTORY OF CREATION (2021–2026)',
      image: `${import.meta.env.BASE_URL}images/qib-ethical-family-finance.jpg`,
      alt: 'NRI family reviewing interest-free digital financing plan',
      desc: 'Discover how the Doha remittance challenge inspired India’s first Qatar-backed 0% Riba Lending Service Provider (LSP).',
      to: '/about'
    },
    {
      title: t('nav_who_we_are'),
      eyebrow: '4-PILLAR INSTITUTIONAL BRIDGE',
      image: `${import.meta.env.BASE_URL}images/qib-doha-india-corridor.jpg`,
      alt: 'Doha Qatar and Indian skyline connected by golden ethical corridor',
      desc: 'Learn how our Doha origination desk, Sharia Board, RBI Regulated Entities, and 7-language teams work together.',
      to: '/who-we-are'
    },
    {
      title: t('nav_contact'),
      eyebrow: 'DOHA & INDIA ADVISORY DESKS',
      image: `${import.meta.env.BASE_URL}images/qib-india-hubs-support.jpg`,
      alt: 'QIB Amanah India executive advisory lounge and customer support desk',
      desc: 'Reach our India toll-free helpline, Doha NRI liaison desk, RBI Grievance Officer, or book a vernacular callback.',
      to: '/contact'
    }
  ];

  return (
    <section className="section-padding" style={{ background: '#FFFFFF' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 2.5rem' }}>
          <span className="badge-gold" style={{ marginBottom: '0.6rem' }}>CORPORATE STORY & SUPPORT</span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '0.65rem' }}>
            Our Story, Our Identity & Dual-Corridor Support
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Explore how QIB Amanah India began, who stands behind every 0% contract, and how to reach our Doha & India teams.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {cards.map((card) => (
            <div key={card.to} className="qib-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ height: '195px', overflow: 'hidden', borderBottom: '1px solid var(--border)' }}>
                  <img
                    src={card.image}
                    alt={card.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '1.5rem 1.5rem 0.75rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--qib-gold)', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
                    {card.eyebrow}
                  </div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.55rem' }}>{card.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{card.desc}</p>
                </div>
              </div>
              <div style={{ padding: '0.75rem 1.5rem 1.5rem' }}>
                <Link to={card.to} className="btn-outline" style={{ width: '100%', padding: '0.68rem 1rem', fontSize: '0.86rem' }}>
                  <span>{card.title}</span>
                  <ArrowRightIcon size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CorporateStoriesSection;
