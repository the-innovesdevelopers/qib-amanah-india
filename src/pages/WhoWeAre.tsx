import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, CheckCircleIcon, ShieldCheckIcon } from '../components/Icons';

const WhoWeAre: FC = () => {
  const pillars = [
    {
      num: '01',
      title: 'Doha Origination & Capital Pool',
      desc: 'Coordinates Qatari Riyal (QAR) liquidity from ethical social pools and verified QID expat sponsors—strictly ring-fenced against interest-bearing debt.'
    },
    {
      num: '02',
      title: 'Independent Sharia Supervisory Board',
      desc: 'Renowned GCC and Indian Islamic jurists audit every Qard Hasan, Murabaha, Ijarah, and Mudarabah contract under AAOIFI standards.'
    },
    {
      num: '03',
      title: 'RBI-Licensed Regulated Entities (REs)',
      desc: 'Partner Indian NBFCs and AD-I banks hold regulated escrow, perform Aadhaar/PAN e-KYC, issue the Key Fact Statement (KFS), and disburse INR directly.'
    },
    {
      num: '04',
      title: '7-Language Vernacular Advisory Network',
      desc: 'Native-speaking advisors and AI Voice Guides across Tamil, Hindi, Malayalam, Telugu, Urdu, Kannada, and English ensure zero confusion.'
    }
  ];

  return (
    <div>
      {/* Header */}
      <section className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '3.75rem 0' }}>
        <div className="container">
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>WHO WE ARE • INSTITUTIONAL IDENTITY</span>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', marginBottom: '0.85rem', maxWidth: '820px' }}>
            India’s Dedicated Qatar-to-India Interest-Free Lending Service Provider
          </h1>
          <p style={{ color: '#D4E5F5', fontSize: '1.04rem', maxWidth: '720px', lineHeight: 1.7 }}>
            QIB Amanah India unites cross-border Qatari ethical finance principles with Indian regulatory rigor—giving families, students, patients, and MSMEs an honest alternative to compounding debt.
          </p>
        </div>
      </section>

      {/* Visual Showcase: Qatar-India Institutional Bridge */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
            <img
              src={`${import.meta.env.BASE_URL}images/qib-doha-india-corridor.jpg`}
              alt="Qatar to India ethical finance bridge connecting Doha and Indian metros"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          <div>
            <span className="badge-zero" style={{ marginBottom: '0.75rem' }}>
              <ShieldCheckIcon size={14} color="var(--success)" />
              <span>OUR IDENTITY & ROLE</span>
            </span>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.15rem)', marginBottom: '1rem' }}>
              A Transparent Bridge, Never an Unregulated Middleman
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1rem' }}>
              Under the Reserve Bank of India’s Digital Lending framework, we operate strictly as an authorized <strong>Lending Service Provider (LSP)</strong>. That means we build the multilingual digital gateway, verify eligibility across Doha (QID) and India (Aadhaar/PAN), and structure Sharia-compliant terms—while regulated Indian partner banks/NBFCs handle every rupee of escrow and disbursal.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.5rem' }}>
              Whether you are an engineer in Doha sponsoring your parents’ healthcare in Kochi, a software graduate in Hyderabad funding tuition, or a small textile workshop in Chennai upgrading looms, you deal with clear contracts and zero hidden compounding fees.
            </p>
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/governance" className="btn-primary">
                <span>View Sharia & RBI Governance</span>
                <ArrowRightIcon size={17} />
              </Link>
              <Link to="/about" className="btn-outline">
                Read Our History
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="section-padding pattern-bg" style={{ backgroundColor: 'var(--bg-main)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 2.5rem' }}>
            <span className="badge-gold" style={{ marginBottom: '0.6rem' }}>FOUR PILLARS OF TRUST</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}>How Our Organization Is Structured</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.35rem' }}>
            {pillars.map((p) => (
              <div key={p.num} className="qib-card" style={{ padding: '1.65rem', borderTop: '4px solid var(--qib-blue)' }}>
                <div style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--qib-gold)', marginBottom: '0.6rem' }}>{p.num}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.55rem' }}>{p.title}</h3>
                <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Lounge Visual + Conventional vs Amanah Comparison */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <span className="badge-zero" style={{ marginBottom: '0.7rem' }}>WHY FAMILIES CHOOSE US</span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.7vw, 2.05rem)', marginBottom: '1rem' }}>
              People-First Advisory Across Doha & India
            </h2>
            <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {[
                { title: 'Zero Compounding Riba', detail: 'Conventional Indian personal loans charge 11%–24% APR with compounding late penalties. Our Qard Hasan charges 0.00% interest.' },
                { title: 'Waqf Charity Late-Fee Rule', detail: 'If any deterrence fee is ever levied for willful default, 100% goes to verified Indian charities—never into lender revenue.' },
                { title: 'Regional Mother-Tongue Desks', detail: 'Full customer onboarding & voice guidance in Tamil, Hindi, Malayalam, Telugu, Urdu, Kannada, and English.' }
              ].map((item) => (
                <div key={item.title} style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: '10px', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: 'var(--qib-blue-dark)', marginBottom: '0.25rem' }}>
                    <CheckCircleIcon size={16} color="var(--success)" />
                    <span>{item.title}</span>
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{item.detail}</div>
                </div>
              ))}
            </div>
            <Link to="/contact" className="btn-gold">
              <span>Speak With Our Regional Advisors</span>
              <ArrowRightIcon size={17} />
            </Link>
          </div>

          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
            <img
              src={`${import.meta.env.BASE_URL}images/qib-india-hubs-support.jpg`}
              alt="QIB Amanah India executive advisory lounge and customer support center"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhoWeAre;
