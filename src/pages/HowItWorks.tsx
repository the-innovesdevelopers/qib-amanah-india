import { useState } from 'react';
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { SUPPORTED_LANGUAGES } from '../i18n';
import { useTranslation } from 'react-i18next';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FileCheckIcon,
  ShieldCheckIcon
} from '../components/Icons';

interface SavedApproval {
  approvalId: string;
  signerName: string;
  approvedAt: string;
}

const HowItWorks: FC = () => {
  const { i18n } = useTranslation();

  const [savedApproval, setSavedApproval] = useState<SavedApproval | null>(() => {
    const raw = localStorage.getItem('qib_terms_approval');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as SavedApproval;
    } catch {
      return null;
    }
  });

  const [checkPdf, setCheckPdf] = useState(false);
  const [checkLsp, setCheckLsp] = useState(false);
  const [checkKyc, setCheckKyc] = useState(false);
  const [signerName, setSignerName] = useState('');
  const [approvalError, setApprovalError] = useState<string | null>(null);

  const detailedSteps = [
    {
      step: '01',
      title: 'Choose Your Preferred Indian Language & AI Voice Guide',
      where: 'Top Language Strip & Bottom-Right AI Voice Button',
      details:
        'Start by selecting your preferred mother tongue from English, Tamil (தமிழ்), Hindi (हिन्दी), Malayalam (മലയാളം), Telugu (తెలుగు), Urdu (اردو - RTL), or Kannada (ಕನ್ನಡ). Every page, calculator, Key Fact Statement (KFS), and our built-in AI Voice & Text Financial Advisor immediately switches to your chosen language.',
      tip: 'Use the AI Voice Guide in "Guided Questions" mode if you want the assistant to interview you in 4 quick questions and recommend the right 0% loan.'
    },
    {
      step: '02',
      title: 'Select Corridor Mode: Qatar NRI Sponsor or Indian Resident',
      where: 'LSP Workflow Simulator & /apply Page',
      details:
        'Decide how the facility is backed. If you work in Doha/Qatar, you can sponsor a 0% interest loan for your family in India using your 11-digit Qatar ID (QID) and QAR salary verification. If you reside in India, you can apply directly via Aadhaar/PAN e-KYC and Account Aggregator verification.',
      tip: 'Both modes route through RBI-registered Indian partner lenders with zero cash handling by intermediaries.'
    },
    {
      step: '03',
      title: 'Pick the Right Sharia Contract & Simulate Your 0% Installments',
      where: '0% Loan & Zakat Calculators (/calculators)',
      details:
        'Use Qard Hasan (strictly 0.00% interest) for medical emergencies, family essentials, or university education—you repay strictly the principal amount. For purchasing a home, land, EV/car, or MSME machinery, select Murabaha or Ijarah where the partner buys the asset and sells/leases it to you in fixed, transparent installments with zero compounding interest.',
      tip: 'Compare your monthly payment side-by-side with a conventional 11.5% Indian bank loan to see exact interest saved in ₹ and QAR.'
    },
    {
      step: '04',
      title: 'Complete Paperless e-KYC (Aadhaar / PAN / QID)',
      where: '4-Step Loan Application (/apply)',
      details:
        'Submit masked Aadhaar (UIDAI e-KYC), PAN card, and your Indian beneficiary bank IFSC or UPI ID. Qatar NRI sponsors additionally attach their QID for cross-border credit backing. All personal data is encrypted and stored on Indian servers under RBI Digital Lending Data Privacy norms.',
      tip: 'Select your regional hub (Chennai, Kochi, Hyderabad, Bengaluru, Mumbai, or Lucknow) for vernacular verification support.'
    },
    {
      step: '05',
      title: 'Review Your Mandatory Key Fact Statement (KFS)',
      where: 'Step 4 of /apply & Terms PDF Below',
      details:
        'Before any loan is activated, our RBI-licensed Regulated Entity (RE) generates a legally binding Key Fact Statement in your language showing 0.00% APR (for Qard Hasan), exact monthly schedule, zero hidden charges, and a mandatory 3-business-day cooling-off window.',
      tip: 'During the 3-day cooling-off period, you may exit by returning principal with zero penalty.'
    },
    {
      step: '06',
      title: 'FEMA AD-I Escrow Settlement & Direct INR Disbursal',
      where: 'Cross-Border Banking Rail (Doha → India)',
      details:
        'Qatar capital pools clear through Authorized Dealer Category-I (AD-I) FEMA rails into our RBI-registered Indian NBFC/Bank escrow. The Regulated Entity then transfers INR directly via IMPS/RTGS/UPI to the borrower’s bank account—or directly to the hospital, university, or property seller.',
      tip: 'QIB Amanah India never touches or holds borrower cash; all settlement is bank-to-bank.'
    },
    {
      step: '07',
      title: 'Repay at 0% Interest via UPI / NACH with Waqf Charity Shield',
      where: 'QIB Amanah App & NACH Auto-Debit',
      details:
        'Make effortless monthly repayments via Indian UPI, NACH e-mandate, or QAR remittance from Doha. Unlike conventional lenders that profit from late-payment compounding interest, any deterrence fee for verified willful default is directed 100% to audited Indian charitable trusts (Waqf).',
      tip: 'You can prepay any remaining balance early at any time with ₹0 foreclosure fees.'
    }
  ];

  const handleApproveTerms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkPdf || !checkLsp || !checkKyc) {
      setApprovalError('Please check all three confirmation boxes after reviewing the PDF.');
      return;
    }
    if (!signerName.trim()) {
      setApprovalError('Please enter your full name as your digital approval signature.');
      return;
    }
    setApprovalError(null);
    const record: SavedApproval = {
      approvalId: `QIB-APR-${Math.floor(100000 + Math.random() * 900000)}`,
      signerName: signerName.trim(),
      approvedAt: new Date().toLocaleString()
    };
    localStorage.setItem('qib_terms_approval', JSON.stringify(record));
    setSavedApproval(record);
  };

  return (
    <div>
      {/* Hero Header */}
      <section className="qib-hero-pattern" style={{ color: '#FFFFFF', padding: '3.75rem 0' }}>
        <div className="container">
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>
            FULL WEBSITE GUIDANCE & APPROVAL PORTAL
          </span>
          <h1 style={{ color: '#FFFFFF', fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)', marginBottom: '0.85rem', maxWidth: '840px' }}>
            How QIB Amanah India Works — Complete Step-by-Step Guide
          </h1>
          <p style={{ color: '#D4E5F5', fontSize: '1.04rem', maxWidth: '740px', lineHeight: 1.7 }}>
            Everything you need to know about using this website—from choosing your Indian language and AI Voice Advisor to Qatar–India QAR/INR settlement, reviewing the official Terms & Conditions PDF, and submitting your approval.
          </p>
        </div>
      </section>

      {/* Architecture & Visual Overview */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          <div>
            <span className="badge-zero" style={{ marginBottom: '0.7rem' }}>
              <ShieldCheckIcon size={14} color="var(--success)" />
              <span>END-TO-END USER & REGULATORY GUIDE</span>
            </span>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.1rem)', marginBottom: '0.9rem' }}>
              Simple for Families. Strictly Compliant Under the Hood.
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1rem' }}>
              This platform connects two financial worlds cleanly: ethical Qatari capital & Doha NRI sponsors on one side, and RBI-regulated Indian partner lenders serving families in 7 languages on the other.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              Follow the 7-step guide below, check the eligibility rules, read the embedded <strong>Terms & Conditions PDF</strong> at the bottom of this page, and record your digital approval to unlock your 0% loan application.
            </p>

            {/* Quick Language Strip */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {SUPPORTED_LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => i18n.changeLanguage(l.code)}
                  style={{
                    padding: '0.32rem 0.7rem',
                    borderRadius: '999px',
                    border: '1px solid var(--border)',
                    background: i18n.language === l.code ? 'var(--qib-blue)' : 'var(--bg-main)',
                    color: i18n.language === l.code ? '#FFFFFF' : 'var(--text-primary)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ borderRadius: '18px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border)' }}>
            <img
              src={`${import.meta.env.BASE_URL}images/qib-doha-india-corridor.jpg`}
              alt="Qatar to India zero-interest LSP visual corridor"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* Full 7-Step Guidance */}
      <section className="section-padding pattern-bg" style={{ backgroundColor: 'var(--bg-main)' }}>
        <div className="container" style={{ maxWidth: '1020px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="badge-gold" style={{ marginBottom: '0.6rem' }}>7-STEP COMPLETE WALKTHROUGH</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '0.6rem' }}>
              Step-by-Step Guidance for Borrowers & Doha Sponsors
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '680px', margin: '0 auto' }}>
              Follow each stage below from initial language selection to direct INR bank disbursal.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {detailedSteps.map((item) => (
              <div
                key={item.step}
                className="qib-card"
                style={{ padding: '1.65rem', display: 'grid', gridTemplateColumns: '84px 1fr', gap: '1.25rem', alignItems: 'start', borderInlineStart: '4px solid var(--qib-blue)' }}
              >
                <div style={{ background: 'var(--qib-blue-dark)', color: '#FCE8A6', borderRadius: '12px', padding: '0.75rem 0.5rem', textAlign: 'center', fontWeight: 800, fontSize: '1.35rem', border: '1.5px solid var(--qib-gold)' }}>
                  {item.step}
                </div>
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--qib-blue)', marginBottom: '0.25rem' }}>
                    WHERE ON WEBSITE: {item.where}
                  </div>
                  <h3 style={{ fontSize: '1.16rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.93rem', marginBottom: '0.75rem' }}>
                    {item.details}
                  </p>
                  <div style={{ background: 'var(--qib-blue-soft)', padding: '0.55rem 0.85rem', borderRadius: '8px', fontSize: '0.82rem', color: 'var(--qib-blue-dark)' }}>
                    <strong>Guidance Tip:</strong> {item.tip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Rules & Eligibility Breakdown */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container" style={{ maxWidth: '1040px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <span className="badge-zero" style={{ marginBottom: '0.6rem' }}>ELIGIBILITY & COMPLIANCE RULES</span>
            <h2 style={{ fontSize: 'clamp(1.55rem, 2.8vw, 2.15rem)' }}>Important Operational Rules Before You Approve</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.35rem' }}>
            <div className="qib-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.75rem', color: 'var(--qib-blue-dark)' }}>Who Can Apply?</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.55rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Indian citizens aged 21–65 with valid Aadhaar & PAN</span></li>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Qatar-based NRIs (valid QID) sponsoring parents/spouse/children in India</span></li>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Udyam-registered ethical MSMEs & students in accredited Indian colleges</span></li>
              </ul>
            </div>

            <div className="qib-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.75rem', color: 'var(--qib-blue-dark)' }}>Permissible Ethical Purposes</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.55rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Healthcare, surgery & family emergencies (0% Qard Hasan)</span></li>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Higher education tuition, homes, EVs & productive MSME machinery</span></li>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Strictly prohibited: gambling, alcohol, tobacco, weapons & speculative trading</span></li>
              </ul>
            </div>

            <div className="qib-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.75rem', color: 'var(--qib-blue-dark)' }}>Borrower Protections</h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.55rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Zero compounding interest & zero foreclosure penalty</span></li>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>3-business-day cooling-off exit right under RBI rules</span></li>
                <li style={{ display: 'flex', gap: '0.5rem' }}><CheckCircleIcon size={16} color="var(--success)" /><span>Dedicated Nodal Grievance Officer + RBI Ombudsman escalation</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* LAST SECTION: Embedded Terms & Conditions PDF + Approval Gate */}
      <section id="terms-pdf-approval" className="section-padding pattern-bg" style={{ backgroundColor: 'var(--bg-main)', borderTop: '2px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="badge-gold" style={{ marginBottom: '0.6rem' }}>
              <FileCheckIcon size={14} color="#8A6914" />
              <span>FINAL STEP • TERMS & CONDITIONS PDF & APPROVAL</span>
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '0.6rem' }}>
              Official Terms & Conditions Document (PDF) & Borrower Approval
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
              Review the complete 2-page official QIB Amanah India Terms & Conditions PDF below, then sign your confirmation to approve and proceed to your 0% loan application.
            </p>
          </div>

          {/* PDF Viewer Card */}
          <div className="qib-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <FileCheckIcon size={22} color="var(--qib-blue)" />
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--qib-blue-dark)', fontSize: '1rem' }}>
                    QIB-Amanah-India-Terms-and-Conditions.pdf
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    2 Pages • RBI Digital Lending LSP, FEMA & Sharia Board Compliance Document
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <a
                  href={`${import.meta.env.BASE_URL}docs/QIB-Amanah-India-Terms-and-Conditions.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ padding: '0.5rem 0.95rem', fontSize: '0.82rem' }}
                >
                  Open PDF in New Tab
                </a>
                <a
                  href={`${import.meta.env.BASE_URL}docs/QIB-Amanah-India-Terms-and-Conditions.pdf`}
                  download="QIB-Amanah-India-Terms-and-Conditions.pdf"
                  className="btn-primary"
                  style={{ padding: '0.5rem 0.95rem', fontSize: '0.82rem' }}
                >
                  Download PDF
                </a>
              </div>
            </div>

            <div style={{ border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden', background: '#1E293B' }}>
              <iframe
                title="QIB Amanah India Terms and Conditions PDF"
                src={`${import.meta.env.BASE_URL}docs/QIB-Amanah-India-Terms-and-Conditions.pdf`}
                style={{ width: '100%', height: '540px', border: 'none', display: 'block' }}
              />
            </div>
          </div>

          {/* Interactive Approval & Sign-Off Box */}
          <div className="qib-card" style={{ padding: '2rem', borderTop: '4px solid var(--qib-gold)' }}>
            {savedApproval ? (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{ display: 'inline-flex', padding: '0.85rem', borderRadius: '50%', background: 'var(--success-bg)', marginBottom: '0.85rem' }}>
                  <CheckCircleIcon size={38} color="var(--success)" />
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>Terms & Conditions Approved</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                  Approval ID: <strong style={{ color: 'var(--qib-blue-dark)' }}>{savedApproval.approvalId}</strong> • Signed by: <strong>{savedApproval.signerName}</strong> • Recorded: {savedApproval.approvedAt}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                  <Link to="/apply" className="btn-gold" style={{ padding: '0.85rem 1.75rem' }}>
                    <span>Proceed to 0% Loan Application</span>
                    <ArrowRightIcon size={17} />
                  </Link>
                  <button
                    onClick={() => {
                      localStorage.removeItem('qib_terms_approval');
                      setSavedApproval(null);
                    }}
                    className="btn-outline"
                  >
                    Revoke / Re-Sign Approval
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApproveTerms} style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.3rem' }}>
                    Digital Terms Approval & Consent Declaration
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    Confirm the declarations below after reviewing the Terms & Conditions PDF above.
                  </p>
                </div>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', cursor: 'pointer', fontSize: '0.9rem', background: 'var(--bg-main)', padding: '0.85rem', borderRadius: '10px' }}>
                  <input type="checkbox" checked={checkPdf} onChange={(e) => setCheckPdf(e.target.checked)} style={{ marginTop: '4px', accentColor: 'var(--qib-blue)' }} />
                  <span>
                    I have read the detailed step-by-step guidance and inspected the official <strong>QIB-Amanah-India-Terms-and-Conditions.pdf</strong> document above.
                  </span>
                </label>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', cursor: 'pointer', fontSize: '0.9rem', background: 'var(--bg-main)', padding: '0.85rem', borderRadius: '10px' }}>
                  <input type="checkbox" checked={checkLsp} onChange={(e) => setCheckLsp(e.target.checked)} style={{ marginTop: '4px', accentColor: 'var(--qib-blue)' }} />
                  <span>
                    I understand that QIB Amanah India operates as a <strong>0% Interest Lending Service Provider (LSP)</strong> partnering with RBI-regulated Indian NBFCs/Banks under FEMA and AAOIFI Sharia rules.
                  </span>
                </label>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', cursor: 'pointer', fontSize: '0.9rem', background: 'var(--bg-main)', padding: '0.85rem', borderRadius: '10px' }}>
                  <input type="checkbox" checked={checkKyc} onChange={(e) => setCheckKyc(e.target.checked)} style={{ marginTop: '4px', accentColor: 'var(--qib-blue)' }} />
                  <span>
                    I consent to Aadhaar/PAN (and Qatar QID if applicable) e-KYC verification and receiving a binding Key Fact Statement (KFS) in my chosen language.
                  </span>
                </label>

                <div>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.86rem', marginBottom: '0.4rem' }}>
                    Full Name (Digital Approval Signature)
                  </label>
                  <input
                    type="text"
                    className="qib-input"
                    placeholder="Enter your full legal name to approve"
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                  />
                </div>

                {approvalError && (
                  <div style={{ background: '#FEF2F2', color: '#B91C1C', padding: '0.65rem 0.9rem', borderRadius: '8px', fontSize: '0.84rem', fontWeight: 600 }}>
                    {approvalError}
                  </div>
                )}

                <button type="submit" className="btn-gold" style={{ width: '100%', padding: '0.95rem', fontSize: '1rem' }}>
                  <span>Approve Terms & Proceed to 0% Loan Application</span>
                  <ArrowRightIcon size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
