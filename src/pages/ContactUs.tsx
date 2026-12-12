import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { REGIONAL_HUBS } from '../data/lspData';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { CheckCircleIcon, ShieldCheckIcon } from '../components/Icons';

const ContactUs: FC = () => {
  const { i18n } = useTranslation();
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    language: i18n.language || 'en',
    hub: 'Chennai (MAA-LSP-01)',
    topic: '0% Qard Hasan Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketId(`QIB-SUP-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div>
      {/* Header */}
      <section className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '3.5rem 0' }}>
        <div className="container">
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>24×7 DOHA & INDIA ADVISORY DESKS</span>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.85rem, 3.4vw, 2.7rem)', marginBottom: '0.75rem' }}>
            Contact QIB Amanah India
          </h1>
          <p style={{ color: '#D4E5F5', fontSize: '1.03rem', maxWidth: '700px', lineHeight: 1.7 }}>
            Speak with our bilingual Qatar–India Lending Service Provider specialists in English, தமிழ், हिन्दी, മലയാളം, తెలుగు, اردو, or ಕನ್ನಡ.
          </p>
        </div>
      </section>

      {/* Executive Support Visual + Direct Channels */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
            <img
              src={`${import.meta.env.BASE_URL}images/qib-india-hubs-support.jpg`}
              alt="QIB Amanah India advisory lounge and customer service center"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <span className="badge-zero" style={{ justifySelf: 'start' }}>
              <ShieldCheckIcon size={14} color="var(--success)" />
              <span>DUAL-CORRIDOR SUPPORT ARCHITECTURE</span>
            </span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 2.7vw, 2.05rem)' }}>
              Dedicated Helplines in India & Qatar
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              Our customer advisory lounges in Indian partner hubs and our Doha Liaison Desk coordinate directly so Qatar NRI sponsors and their Indian family members receive seamless, same-day support.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
              <div className="qib-card" style={{ padding: '1.15rem', borderTop: '3px solid var(--qib-blue)' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--qib-blue)' }}>INDIA TOLL-FREE (7 LANGUAGES)</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--qib-blue-dark)', margin: '0.25rem 0' }}>1800-120-0786</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Mon–Sun • 8:00 AM – 10:00 PM IST</div>
              </div>

              <div className="qib-card" style={{ padding: '1.15rem', borderTop: '3px solid var(--qib-gold)' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#8A6914' }}>DOHA LIAISON DESK (QATAR)</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--qib-blue-dark)', margin: '0.25rem 0' }}>+974 4444-8444</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Al Sadd & West Bay NRI Desk (AST)</div>
              </div>
            </div>

            <div style={{ background: 'var(--qib-blue-soft)', padding: '1rem 1.15rem', borderRadius: '10px', border: '1px solid rgba(0,91,154,0.18)', fontSize: '0.86rem' }}>
              <strong>RBI Nodal Grievance Redressal Officer:</strong> Mr. Salman Farooqui • Email: <strong>grievance@qibamanah.in</strong> • Escalation SLA: 48 hrs acknowledgment / 30 days resolution under RBI Digital Lending Norms.
            </div>
          </div>
        </div>
      </section>

      {/* Callback Request Form + Regional Hubs */}
      <section className="section-padding pattern-bg" style={{ backgroundColor: 'var(--bg-main)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', alignItems: 'start' }}>
          {/* Interactive Inquiry Form */}
          <div className="qib-card" style={{ padding: '2rem' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>Request a Vernacular Callback</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.35rem' }}>
              Choose your preferred Indian language and regional hub for a callback within 2 business hours.
            </p>

            {ticketId ? (
              <div style={{ background: 'var(--success-bg)', border: '1px solid rgba(13,148,104,0.3)', borderRadius: '12px', padding: '1.5rem', textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', marginBottom: '0.65rem' }}>
                  <CheckCircleIcon size={36} color="var(--success)" />
                </div>
                <h3 style={{ marginBottom: '0.35rem' }}>Callback Request Confirmed</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Ticket Reference: <strong>{ticketId}</strong> • Hub: <strong>{form.hub}</strong>
                </p>
                <button onClick={() => setTicketId(null)} className="btn-primary">
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.35rem' }}>Full Name</label>
                  <input type="text" required className="qib-input" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.35rem' }}>Phone (+91 or +974)</label>
                    <input type="tel" required className="qib-input" placeholder="+91 / +974" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.35rem' }}>Email Address</label>
                    <input type="email" required className="qib-input" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.35rem' }}>Preferred Language</label>
                    <select className="qib-input" value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                      {SUPPORTED_LANGUAGES.map((l) => (
                        <option key={l.code} value={l.code}>{l.nativeName}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.35rem' }}>Regional Hub</label>
                    <select className="qib-input" value={form.hub} onChange={(e) => setForm({ ...form, hub: e.target.value })}>
                      {REGIONAL_HUBS.map((h) => (
                        <option key={h.hubCode} value={`${h.city} (${h.hubCode})`}>{h.city} ({h.hubCode})</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: '0.84rem', marginBottom: '0.35rem' }}>How Can We Help?</label>
                  <textarea rows={3} required className="qib-input" placeholder="Ask about 0% Qard Hasan, NRI Home Murabaha, or KFS verification..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <button type="submit" className="btn-gold" style={{ width: '100%', padding: '0.9rem' }}>
                  Schedule Language-Specific Callback
                </button>
              </form>
            )}
          </div>

          {/* Regional Office Directory */}
          <div style={{ display: 'grid', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.35rem' }}>Qatar & Indian Regional Hubs</h2>
            {REGIONAL_HUBS.map((hub) => (
              <div key={hub.hubCode} className="qib-card" style={{ padding: '1.15rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--qib-blue-dark)', fontSize: '1rem' }}>{hub.city} — {hub.state}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{hub.focus}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>RE Partner: {hub.partnerRE}</div>
                </div>
                <button
                  onClick={() => i18n.changeLanguage(hub.langCode)}
                  style={{
                    background: 'var(--qib-blue-soft)',
                    color: 'var(--qib-blue)',
                    border: '1px solid rgba(0,91,154,0.2)',
                    borderRadius: '999px',
                    padding: '0.3rem 0.75rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {hub.language}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
