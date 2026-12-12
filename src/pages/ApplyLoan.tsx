import { useState } from 'react';
import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams, Link } from 'react-router-dom';
import { QAR_TO_INR_RATE, REGIONAL_HUBS } from '../data/lspData';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { CheckCircleIcon, ShieldCheckIcon, ArrowRightIcon } from '../components/Icons';

const ApplyLoan: FC = () => {
  const { t, i18n } = useTranslation();
  const [searchParams] = useSearchParams();

  const initialAmount = Number(searchParams.get('amount')) || 250000;
  const initialHub = searchParams.get('hub') || REGIONAL_HUBS[0].hubCode;
  const initialType = searchParams.get('type') || 'qard';

  const [step, setStep] = useState(1);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [form, setForm] = useState({
    corridorRole: 'nri-sponsor',
    preferredLang: i18n.language || 'en',
    loanType: initialType,
    amountInr: initialAmount,
    tenureMonths: 24,
    hubCode: initialHub,
    applicantName: '',
    mobileIndia: '',
    email: '',
    panNumber: '',
    aadhaarLast4: '',
    qatarQid: '',
    upiOrIfsc: '',
    purposeNote: 'Family medical & essential support'
  });

  const selectedHub = REGIONAL_HUBS.find((h) => h.hubCode === form.hubCode) || REGIONAL_HUBS[0];
  const qarBacking = Math.round(form.amountInr / QAR_TO_INR_RATE);
  const totalRepayable = form.loanType === 'murabaha' ? Math.round(form.amountInr * 1.045) : form.amountInr;
  const monthlyEmi = Math.round(totalRepayable / form.tenureMonths);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `QIB-IN-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  return (
    <div className="section-padding pattern-bg" style={{ minHeight: '85vh' }}>
      <div className="container" style={{ maxWidth: '880px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <span className="badge-zero" style={{ marginBottom: '0.65rem' }}>
            <ShieldCheckIcon size={14} color="var(--success)" />
            <span>0% INTEREST • QATAR–INDIA LSP PORTAL</span>
          </span>
          <h1 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.3rem)', marginBottom: '0.5rem' }}>{t('apply_title')}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{t('apply_subtitle')}</p>
        </div>

        {/* Stepper */}
        {!submittedRef && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '2rem' }}>
            {['1. Corridor & Language', '2. 0% Loan Terms', '3. e-KYC & QID', '4. Instant KFS'].map((label, idx) => {
              const s = idx + 1;
              const active = step === s;
              const done = step > s;
              return (
                <div
                  key={label}
                  style={{
                    padding: '0.7rem 0.5rem',
                    borderRadius: '10px',
                    textAlign: 'center',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    background: active ? 'var(--qib-blue)' : done ? 'var(--success-bg)' : '#FFFFFF',
                    color: active ? '#FFFFFF' : done ? 'var(--success)' : 'var(--text-muted)',
                    border: '1px solid var(--border)'
                  }}
                >
                  {done ? `✓ ${label}` : label}
                </div>
              );
            })}
          </div>
        )}

        {submittedRef ? (
          <div className="qib-card" style={{ padding: '2.5rem', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', background: 'var(--success-bg)', marginBottom: '1rem' }}>
              <CheckCircleIcon size={40} color="var(--success)" />
            </div>
            <h2 style={{ marginBottom: '0.5rem' }}>Interest-Free LSP Application Submitted</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Reference ID: <strong style={{ color: 'var(--qib-blue-dark)' }}>{submittedRef}</strong> • Assigned Regulated Entity: <strong>{selectedHub.partnerRE}</strong>
            </p>
            <div style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: '12px', textAlign: 'left', maxWidth: '540px', margin: '0 auto 1.75rem', fontSize: '0.88rem', display: 'grid', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Applicant:</span><strong>{form.applicantName || 'Verified Applicant'}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Disbursal Amount (INR):</span><strong>₹{form.amountInr.toLocaleString('en-IN')}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Qatar Capital Backing:</span><strong>{qarBacking.toLocaleString()} QAR</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Interest / Riba Charged:</span><strong style={{ color: 'var(--success)' }}>0.00% (₹0)</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Monthly Installment:</span><strong>₹{monthlyEmi.toLocaleString('en-IN')} × {form.tenureMonths} mo</strong></div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn-primary">Return to Personal Home</Link>
              <Link to="/lsp-process" className="btn-outline">View LSP Settlement Flow</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="qib-card" style={{ padding: '2.25rem' }}>
            {step === 1 && (
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <h3>Step 1: Choose Corridor Role, Hub & Language</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  {[
                    { id: 'nri-sponsor', title: 'Qatar Expat / NRI Sponsor', desc: 'Verify Doha QID & disburse INR directly to family in India' },
                    { id: 'india-resident', title: 'Indian Resident Borrower', desc: 'Apply directly via Aadhaar/PAN for 0% Qard or Murabaha' }
                  ].map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setForm({ ...form, corridorRole: item.id })}
                      style={{
                        padding: '1rem',
                        borderRadius: '10px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        border: form.corridorRole === item.id ? '2px solid var(--qib-blue)' : '1px solid var(--border)',
                        background: form.corridorRole === item.id ? 'var(--qib-blue-soft)' : '#FFFFFF'
                      }}
                    >
                      <div style={{ fontWeight: 700, color: 'var(--qib-blue-dark)', marginBottom: '0.25rem' }}>{item.title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>Preferred KFS & Support Language</label>
                    <select
                      className="qib-input"
                      value={form.preferredLang}
                      onChange={(e) => {
                        setForm({ ...form, preferredLang: e.target.value });
                        i18n.changeLanguage(e.target.value);
                      }}
                    >
                      {SUPPORTED_LANGUAGES.map((l) => (
                        <option key={l.code} value={l.code}>{l.nativeName}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>Regional Hub / Regulated Entity</label>
                    <select
                      className="qib-input"
                      value={form.hubCode}
                      onChange={(e) => setForm({ ...form, hubCode: e.target.value })}
                    >
                      {REGIONAL_HUBS.map((h) => (
                        <option key={h.hubCode} value={h.hubCode}>{h.city} ({h.state})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="button" onClick={() => setStep(2)} className="btn-primary">
                    <span>Continue to Financing Terms</span>
                    <ArrowRightIcon size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <h3>Step 2: Select Interest-Free Facility & Tenure</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>Sharia Loan Structure</label>
                    <select className="qib-input" value={form.loanType} onChange={(e) => setForm({ ...form, loanType: e.target.value })}>
                      <option value="qard">Qard Hasan (0% Benevolent Loan)</option>
                      <option value="education">Ilm Education Qard (0% Interest)</option>
                      <option value="murabaha">Home / Asset Murabaha (0% Riba)</option>
                      <option value="ijarah">Auto / EV Ijarah Lease</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>Amount Needed (INR)</label>
                    <input
                      type="number"
                      min={25000}
                      max={7500000}
                      className="qib-input"
                      value={form.amountInr}
                      onChange={(e) => setForm({ ...form, amountInr: Number(e.target.value) || 25000 })}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>Repayment Tenure (Months)</label>
                    <select className="qib-input" value={form.tenureMonths} onChange={(e) => setForm({ ...form, tenureMonths: Number(e.target.value) })}>
                      {[6, 12, 18, 24, 36, 48, 60].map((m) => (
                        <option key={m} value={m}>{m} Months</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.4rem' }}>Purpose / Beneficiary Note</label>
                  <input
                    type="text"
                    className="qib-input"
                    value={form.purposeNote}
                    onChange={(e) => setForm({ ...form, purposeNote: e.target.value })}
                  />
                </div>

                <div style={{ background: 'var(--qib-blue-soft)', padding: '1rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.88rem' }}>
                  <span>Monthly Installment: <strong>₹{monthlyEmi.toLocaleString('en-IN')}</strong></span>
                  <span>Doha Backing: <strong>{qarBacking.toLocaleString()} QAR</strong></span>
                  <span style={{ color: 'var(--success)', fontWeight: 700 }}>Interest Rate: 0.00%</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <button type="button" onClick={() => setStep(1)} className="btn-outline">Back</button>
                  <button type="button" onClick={() => setStep(3)} className="btn-primary">
                    <span>Proceed to KYC & QID</span>
                    <ArrowRightIcon size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'grid', gap: '1.15rem' }}>
                <h3>Step 3: Indian e-KYC & Qatar Sponsor Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>{t('full_name')}</label>
                    <input type="text" required className="qib-input" placeholder="As per Aadhaar / Passport" value={form.applicantName} onChange={(e) => setForm({ ...form, applicantName: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>India Mobile (+91)</label>
                    <input type="tel" required className="qib-input" placeholder="+91 98XXX XXXXX" value={form.mobileIndia} onChange={(e) => setForm({ ...form, mobileIndia: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>{t('email')}</label>
                    <input type="email" required className="qib-input" placeholder="name@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>PAN Number (India)</label>
                    <input type="text" required className="qib-input" placeholder="ABCDE1234F" value={form.panNumber} onChange={(e) => setForm({ ...form, panNumber: e.target.value.toUpperCase() })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>Aadhaar Last 4 Digits (Masked)</label>
                    <input type="text" maxLength={4} required className="qib-input" placeholder="XXXX" value={form.aadhaarLast4} onChange={(e) => setForm({ ...form, aadhaarLast4: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      Qatar ID (QID) {form.corridorRole === 'nri-sponsor' ? '(Required)' : '(Optional)'}
                    </label>
                    <input
                      type="text"
                      required={form.corridorRole === 'nri-sponsor'}
                      className="qib-input"
                      placeholder="11-digit QID"
                      value={form.qatarQid}
                      onChange={(e) => setForm({ ...form, qatarQid: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>Indian Beneficiary UPI ID or Bank IFSC</label>
                  <input type="text" required className="qib-input" placeholder="e.g. family@okicici or SBIN0001234" value={form.upiOrIfsc} onChange={(e) => setForm({ ...form, upiOrIfsc: e.target.value })} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <button type="button" onClick={() => setStep(2)} className="btn-outline">Back</button>
                  <button type="button" onClick={() => setStep(4)} className="btn-primary">
                    <span>Generate Key Fact Statement (KFS)</span>
                    <ArrowRightIcon size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h3>Step 4: Mandatory RBI Key Fact Statement (KFS)</h3>
                  <span className="badge-zero">0.00% INTEREST GUARANTEED</span>
                </div>

                <div style={{ border: '1.5px solid var(--qib-blue)', borderRadius: '12px', padding: '1.35rem', background: 'var(--bg-main)', display: 'grid', gap: '0.6rem', fontSize: '0.88rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>LSP Platform:</span><strong>QIB Amanah India (Qatar–India Corridor)</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Regulated Entity (Indian Lender):</span><strong>{selectedHub.partnerRE}</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Sanctioned Amount (INR):</span><strong>₹{form.amountInr.toLocaleString('en-IN')} ({qarBacking.toLocaleString()} QAR)</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Interest Rate (Riba):</span><strong style={{ color: 'var(--success)' }}>0.00% p.a.</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Total Repayable Amount:</span><strong>₹{totalRepayable.toLocaleString('en-IN')}</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Monthly Installment ({form.tenureMonths} mo):</span><strong>₹{monthlyEmi.toLocaleString('en-IN')}</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Disbursal Mode:</span><strong>Direct Bank Transfer to {form.upiOrIfsc || 'Beneficiary'}</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Late Default Policy:</span><strong>100% routed to Verified Waqf Charity</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Cooling-off Period:</span><strong>3 Business Days (Zero Prepayment Penalty)</strong></div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <button type="button" onClick={() => setStep(3)} className="btn-outline">Edit KYC Details</button>
                  <button type="submit" className="btn-gold" style={{ padding: '0.9rem 1.75rem' }}>
                    <span>Confirm KFS & Submit 0% Loan Application</span>
                    <ArrowRightIcon size={16} />
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default ApplyLoan;
