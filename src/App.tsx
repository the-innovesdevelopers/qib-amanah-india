import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthProvider } from './context/AuthContext';
import { SUPPORTED_LANGUAGES } from './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LspWorkflow from './components/LspWorkflow';
import ProductShowcase from './components/ProductShowcase';
import FinancialCalculators from './components/FinancialCalculators';
import DigitalChannels from './components/DigitalChannels';
import InvestmentDashboard from './components/InvestmentDashboard';
import CorporateStoriesSection from './components/CorporateStoriesSection';
import VoiceAiAssistant from './components/VoiceAiAssistant';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Glossary from './pages/Glossary';
import Terms from './pages/Terms';
import Governance from './pages/Governance';
import ApplyLoan from './pages/ApplyLoan';
import LoansPage from './pages/LoansPage';
import LspProcessPage from './pages/LspProcessPage';
import CalculatorsPage from './pages/CalculatorsPage';
import AboutUs from './pages/AboutUs';
import WhoWeAre from './pages/WhoWeAre';
import ContactUs from './pages/ContactUs';
import HowItWorks from './pages/HowItWorks';

const Home = () => (
  <>
    <Hero />
    <LspWorkflow />
    <ProductShowcase />
    <FinancialCalculators />
    <CorporateStoriesSection />
    <DigitalChannels />
    <InvestmentDashboard />
  </>
);

function Footer() {
  const { t, i18n } = useTranslation();

  return (
    <footer style={{ background: '#002442', color: '#D8E6F3', padding: '4rem 0 2rem', borderTop: '4px solid var(--qib-gold)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '2.5rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'var(--qib-blue)', border: '1.5px solid var(--qib-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#FFFFFF' }}>
                QIB
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.05rem' }}>{t('app_name')}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--qib-gold-light)' }}>{t('app_subtitle')}</div>
              </div>
            </div>
            <p style={{ fontSize: '0.84rem', lineHeight: 1.65, color: '#A8C2DB', marginBottom: '1rem' }}>
              {t('tagline')}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {SUPPORTED_LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => i18n.changeLanguage(l.code)}
                  style={{
                    background: i18n.language === l.code ? 'var(--qib-gold)' : 'rgba(255,255,255,0.08)',
                    color: i18n.language === l.code ? '#002442' : '#D8E6F3',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '0.2rem 0.5rem',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#FCE8A6', marginBottom: '1rem', fontSize: '0.95rem' }}>{t('nav_loans')}</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.55rem', fontSize: '0.85rem' }}>
              <li><Link to="/loans" style={{ color: '#C5DAEE', textDecoration: 'none' }}>Qard Hasan (0% Benevolent)</Link></li>
              <li><Link to="/loans" style={{ color: '#C5DAEE', textDecoration: 'none' }}>Amanah Home Murabaha</Link></li>
              <li><Link to="/loans" style={{ color: '#C5DAEE', textDecoration: 'none' }}>Ilm Education Qard</Link></li>
              <li><Link to="/loans" style={{ color: '#C5DAEE', textDecoration: 'none' }}>Qatar NRI Family Corridor</Link></li>
              <li><Link to="/apply" style={{ color: '#FCE8A6', textDecoration: 'none', fontWeight: 700 }}>{t('apply_loan_cta')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FCE8A6', marginBottom: '1rem', fontSize: '0.95rem' }}>Qatar–India LSP & About</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.55rem', fontSize: '0.85rem' }}>
              <li><Link to="/how-it-works" style={{ color: '#FCE8A6', textDecoration: 'none', fontWeight: 700 }}>{t('nav_how_it_works')} & PDF</Link></li>
              <li><Link to="/lsp-process" style={{ color: '#C5DAEE', textDecoration: 'none' }}>{t('nav_lsp_flow')}</Link></li>
              <li><Link to="/about" style={{ color: '#C5DAEE', textDecoration: 'none' }}>{t('nav_about')}</Link></li>
              <li><Link to="/who-we-are" style={{ color: '#C5DAEE', textDecoration: 'none' }}>{t('nav_who_we_are')}</Link></li>
              <li><Link to="/calculators" style={{ color: '#C5DAEE', textDecoration: 'none' }}>0% Loan & Zakat Calculators</Link></li>
              <li><Link to="/glossary" style={{ color: '#C5DAEE', textDecoration: 'none' }}>{t('glossary')}</Link></li>
              <li><Link to="/governance" style={{ color: '#C5DAEE', textDecoration: 'none' }}>{t('governance')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FCE8A6', marginBottom: '1rem', fontSize: '0.95rem' }}>Compliance & Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.55rem', fontSize: '0.85rem', color: '#C5DAEE' }}>
              <li><Link to="/contact" style={{ color: '#FCE8A6', textDecoration: 'none', fontWeight: 700 }}>{t('nav_contact')}</Link></li>
              <li><Link to="/terms" style={{ color: '#C5DAEE', textDecoration: 'none' }}>{t('terms_and_conditions')}</Link></li>
              <li>India Toll-Free: <strong>1800-120-0786</strong></li>
              <li>Doha Desk: <strong>+974 4444-8444</strong></li>
              <li>Grievance: <strong>grievance@qibamanah.in</strong></li>
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', fontSize: '0.78rem', color: '#8FAAC4' }}>
          <div>© 2026 QIB Amanah India — Qatar-to-India Interest-Free Lending Service Provider (LSP).</div>
          <div>Sharia Certified (AAOIFI) • RBI Digital Lending & FEMA AD-I Corridor Compliant</div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <div className="App">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/loans" element={<LoansPage />} />
              <Route path="/lsp-process" element={<LspProcessPage />} />
              <Route path="/calculators" element={<CalculatorsPage />} />
              <Route path="/apply" element={<ApplyLoan />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/glossary" element={<Glossary />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/governance" element={<Governance />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/who-we-are" element={<WhoWeAre />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
            </Routes>
          </main>
          <Footer />
          <VoiceAiAssistant />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
