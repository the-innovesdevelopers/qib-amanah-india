import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, CheckCircleIcon, ShieldCheckIcon } from '../components/Icons';

const AboutUs: FC = () => {
  const { t } = useTranslation();

  const milestones = [
    {
      year: '2021',
      title: 'The Doha Remittance Insight',
      desc: 'Indian professionals working across Doha, Al Wakrah, and Mesaieed were sending steady remittances home, yet when families in India faced sudden medical bills, college admissions, or home construction, conventional banks charged 12%–24% compounding interest. The core idea for a zero-interest Qatar–India lending bridge was born.'
    },
    {
      year: '2022',
      title: 'RBI Digital Lending LSP Blueprint',
      desc: 'Following the Reserve Bank of India (RBI) Digital Lending Guidelines, we architected a strict Lending Service Provider (LSP) model—ensuring every rupee flows directly from RBI-registered Indian NBFC/Bank Regulated Entities (REs) to the borrower with zero middleman cash pooling.'
    },
    {
      year: '2023',
      title: 'AAOIFI Sharia Structuring & Pilot',
      desc: 'Our independent Sharia Supervisory Board standardized three core Indian-compatible instruments: 0% Qard Hasan for emergencies & education, transparent cost-plus Murabaha for homes & MSME equipment, and Ijarah lease-to-own for vehicles.'
    },
    {
      year: '2024',
      title: '7-Language Vernacular KFS & FEMA Corridor',
      desc: 'Recognizing that financial clarity requires speaking in the family’s mother tongue, we localized e-KYC and mandatory Key Fact Statements (KFS) into Tamil, Hindi, Malayalam, Telugu, Urdu, Kannada, and English, integrated with AD-I QAR settlement rails.'
    },
    {
      year: '2025 – 2026',
      title: 'Pan-India Hub Rollout & AI Voice Advisor',
      desc: 'Launched regional desks in Chennai, Kochi, Hyderabad, Bengaluru, Mumbai, and Lucknow alongside our Doha Liaison Desk—powered by our 7-language AI Voice Financial Advisor so every family can access interest-free credit effortlessly.'
    }
  ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '3.75rem 0' }}>
        <div className="container">
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            ABOUT US & HISTORY OF CREATION
          </span>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', marginBottom: '0.85rem', maxWidth: '820px' }}>
            Born from a Simple Promise: Zero Interest Between Qatar and India
          </h1>
          <p style={{ color: '#D4E5F5', fontSize: '1.04rem', maxWidth: '720px', lineHeight: 1.7 }}>
            {t('tagline')} Discover the story behind QIB Amanah India, why this interest-free Lending Service Provider was created, and how Doha ethical capital empowers Indian families without Riba.
          </p>
        </div>
      </section>

      {/* Origin Story with Attractive Visual */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
              <img
                src={`${import.meta.env.BASE_URL}images/qib-ethical-family-finance.jpg`}
                alt="Qatar NRI professional and Indian family reviewing interest-free digital finance plan"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <div style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Doha NRI sponsors and their families in India planning 0% Qard Hasan & Murabaha financing together transparently.
            </div>
          </div>

          <div>
            <span className="badge-zero" style={{ marginBottom: '0.75rem' }}>
              <ShieldCheckIcon size={14} color="var(--success)" />
              <span>THE ORIGIN OF THIS IDEA</span>
            </span>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.15rem)', marginBottom: '1rem' }}>
              Why We Created a Qatar-to-India Interest-Free LSP
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1rem' }}>
              Every year, over 700,000 Indian expatriates in Qatar work tirelessly to uplift their families across Kerala, Tamil Nadu, Telangana, Karnataka, Maharashtra, and Uttar Pradesh. Yet when an urgent hospital bill, university tuition fee, or home build exceeded monthly savings, families back home had no choice except high-interest loans or informal lenders.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.35rem' }}>
              <strong>Our founders asked a transformative question:</strong> What if Qatar’s ethical Islamic liquidity pools and NRI salary strength in Qatari Riyals (QAR) could directly back 0% interest loans in India—legally structured under India’s RBI Digital Lending Framework and FEMA rules?
            </p>

            <div style={{ display: 'grid', gap: '0.65rem', marginBottom: '1.5rem' }}>
              {[
                '0.00% Riba on Qard Hasan medical, family & education loans',
                'Transparent fixed-cost Murabaha for homes & business assets',
                'Mandatory Key Fact Statement (KFS) in 7 Indian languages',
                '100% direct INR bank disbursal through RBI Regulated Entities'
              ].map((pt) => (
                <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.92rem', color: 'var(--text-primary)' }}>
                  <CheckCircleIcon size={17} color="var(--success)" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/lsp-process" className="btn-primary">
                <span>See How the LSP Works</span>
                <ArrowRightIcon size={17} />
              </Link>
              <Link to="/who-we-are" className="btn-outline">
                Explore Who We Are
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section-padding pattern-bg" style={{ backgroundColor: 'var(--bg-main)' }}>
        <div className="container" style={{ maxWidth: '980px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
            <span className="badge-gold" style={{ marginBottom: '0.6rem' }}>CREATION TIMELINE (2021 – 2026)</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '0.65rem' }}>
              How the Idea Evolved Into a Regulated Cross-Border Platform
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '660px', margin: '0 auto' }}>
              From early NRI community research in Doha to a multilingual, RBI-compliant Indian digital lending corridor.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {milestones.map((item) => (
              <div
                key={item.year}
                className="qib-card"
                style={{ padding: '1.65rem', display: 'grid', gridTemplateColumns: '120px 1fr', gap: '1.25rem', alignItems: 'start' }}
              >
                <div style={{ background: 'var(--qib-blue-dark)', color: '#FCE8A6', padding: '0.6rem 0.85rem', borderRadius: '10px', textAlign: 'center', fontWeight: 800, fontSize: '1.05rem', border: '1.5px solid var(--qib-gold)' }}>
                  {item.year}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.92rem' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corridor Impact Picture & Vision */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <span className="badge-gold" style={{ marginBottom: '0.7rem' }}>OUR MISSION & VISION</span>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.1rem)', marginBottom: '0.9rem' }}>
              Ethical Liquidity Connecting Doha & Every Indian State
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.15rem' }}>
              Our mission is to make interest-free, dignity-first financing accessible to every Indian household—whether backed by a family sponsor in Qatar or accessed directly by Indian residents through verified Sharia-compliant assets.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'var(--qib-blue-soft)', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--qib-blue-dark)' }}>0.00%</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Interest / Riba Guarantee</div>
              </div>
              <div style={{ background: 'var(--qib-gold-pale)', padding: '1rem', borderRadius: '12px' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#8A6914' }}>7 Languages</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Voice + Text AI Support</div>
              </div>
            </div>
            <Link to="/apply" className="btn-gold">
              <span>Apply for 0% Interest Loan</span>
              <ArrowRightIcon size={17} />
            </Link>
          </div>

          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
            <img
              src={`${import.meta.env.BASE_URL}images/qib-doha-india-corridor.jpg`}
              alt="Doha Qatar and Indian financial skyline connected by golden ethical finance bridge"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
