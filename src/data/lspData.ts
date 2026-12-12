export interface BankingProduct {
  id: string;
  category: 'loans' | 'accounts' | 'cards' | 'takaful';
  title: string;
  subtitle: string;
  shariaStructure: string;
  interestRate: string;
  maxLimit: string;
  tenureOrFeature: string;
  badge: string;
  highlights: string[];
  corridorRole: string;
}

export interface RegionalHub {
  city: string;
  state: string;
  language: string;
  langCode: string;
  hubCode: string;
  focus: string;
  partnerRE: string;
}

export const QAR_TO_INR_RATE = 23.15;

export const BANKING_PRODUCTS: BankingProduct[] = [
  // LOANS
  {
    id: 'qard-hasan-emergency',
    category: 'loans',
    title: 'Qard Hasan (Benevolent 0% Loan)',
    subtitle: 'Medical, family emergency & essential household liquidity',
    shariaStructure: 'Qard Hasan (0% Markup)',
    interestRate: '0.00% APR',
    maxLimit: '₹5,00,000',
    tenureOrFeature: '6 – 36 Months',
    badge: 'Zero Riba • Zero Markup',
    corridorRole: 'Doha Social Pool → RBI NBFC Partner → Direct Beneficiary Account',
    highlights: [
      'Return exact principal only — ₹0 interest',
      'Disbursed within 24–48 hrs via Aadhaar e-KYC',
      'Optional QAR family guarantee from Qatar'
    ]
  },
  {
    id: 'murabaha-home',
    category: 'loans',
    title: 'Amanah Home Murabaha',
    subtitle: 'Sharia-compliant home purchase, construction & land finance',
    shariaStructure: 'Murabaha / Diminishing Musharakah',
    interestRate: '0% Interest (Fixed Asset Margin)',
    maxLimit: '₹75,00,000',
    tenureOrFeature: 'Up to 15 Years',
    badge: 'NRI & Resident Eligible',
    corridorRole: 'QIB Doha Liquidity → AD-I FEMA Escrow → Indian HFC/RE → Seller',
    highlights: [
      'QAR salary verification accepted for NRIs in Qatar',
      'Asset cost & fixed margin disclosed upfront in KFS',
      'Zero compounding penalty or floating rate shocks'
    ]
  },
  {
    id: 'education-qard',
    category: 'loans',
    title: 'Ilm Education Qard Hasan',
    subtitle: 'Higher education & technical studies across India & abroad',
    shariaStructure: 'Qard Hasan + Ujrah Servicing',
    interestRate: '0.00% Interest',
    maxLimit: '₹15,00,000',
    tenureOrFeature: '12 – 60 Months (6-Mo Moratorium)',
    badge: 'Direct University Disbursal',
    corridorRole: 'Doha Waqf/Sukuk Pool → Indian RE → Accredited University',
    highlights: [
      'Direct fee transfer to accredited Indian colleges',
      '6-month post-graduation grace period',
      'Available in Tamil, Hindi, Malayalam, Telugu, Urdu & Kannada'
    ]
  },
  {
    id: 'ijarah-auto',
    category: 'loans',
    title: 'Ijarah Auto & EV Finance',
    subtitle: 'Interest-free car, two-wheeler & commercial EV leasing',
    shariaStructure: 'Ijarah Muntahia Bittamleek',
    interestRate: '0% Interest (Lease-to-Own)',
    maxLimit: '₹25,00,000',
    tenureOrFeature: '12 – 60 Months',
    badge: 'Instant Dealer Settlement',
    corridorRole: 'Indian RE purchases vehicle & leases to borrower with title transfer',
    highlights: [
      'Includes comprehensive Takaful coverage',
      'Clear ownership transfer at final installment',
      'Special green discount for EVs across Indian metros'
    ]
  },
  {
    id: 'nri-family-qard',
    category: 'loans',
    title: 'Qatar Expat Family Corridor Loan',
    subtitle: 'Doha workers sponsor 0% loans for dependents in India',
    shariaStructure: 'Kafalah + Qard Hasan',
    interestRate: '0.00% Interest',
    maxLimit: '₹10,00,000',
    tenureOrFeature: '6 – 48 Months',
    badge: 'Fawran ↔ UPI Linked',
    corridorRole: 'Doha QID Verification → Fawran Escrow → Indian Family Bank',
    highlights: [
      'Instant QID & salary slip approval in Doha',
      'Repay automatically via QAR remittance or Indian NRE UPI',
      'Dedicated vernacular support for family in India'
    ]
  },
  {
    id: 'msme-murabaha',
    category: 'loans',
    title: 'MSME Equipment & Trade Murabaha',
    subtitle: 'Working capital & machinery for Indian small businesses',
    shariaStructure: 'Murabaha / Salam Trade',
    interestRate: '0% Riba • Asset-Backed',
    maxLimit: '₹35,00,000',
    tenureOrFeature: '6 – 48 Months',
    badge: 'Udyam & GST Integrated',
    corridorRole: 'LSP Invoice Verification → RE Vendor Direct Pay',
    highlights: [
      'No collateral needed up to ₹5 Lakhs under Mudarabah',
      'Direct payment to machinery/raw material supplier',
      'Zero compounding charges on seasonal cashflows'
    ]
  },

  // ACCOUNTS
  {
    id: 'nre-ethical',
    category: 'accounts',
    title: 'Qatar–India Ethical NRE / NRO Account',
    subtitle: 'Sharia-screened savings & QAR-to-INR repatriation via partner bank',
    shariaStructure: 'Wadiah / Mudarabah',
    interestRate: '0% Interest • Profit-Sharing',
    maxLimit: 'Zero Minimum Balance',
    tenureOrFeature: 'Instant Fawran Credit',
    badge: 'Zero Forex Hidden Markup',
    corridorRole: 'QIB Doha Remittance Rail ↔ Indian Partner Bank',
    highlights: [
      'Preferential QAR→INR corridor exchange rate',
      '100% ring-fenced from interest-bearing instruments',
      'Seamless NACH link for 0% loan repayments'
    ]
  },
  {
    id: 'misk-india',
    category: 'accounts',
    title: 'Misk India Ethical Savings',
    subtitle: 'Rewarding participatory savings with monthly ethical prize draws',
    shariaStructure: 'Unrestricted Mudarabah',
    interestRate: 'Halal Profit Share',
    maxLimit: '₹5,000 Opening Deposit',
    tenureOrFeature: 'Monthly Community Draws',
    badge: 'QIB Signature Model',
    corridorRole: 'Partner Bank Mudarabah Pool → Ethical Sukuk & Assets',
    highlights: [
      'Inspired by QIB Qatar’s flagship Misk account',
      'Earn Sharia-compliant profit shares without Riba',
      'Automatic Zakat tracking built into dashboard'
    ]
  },
  {
    id: 'hajj-umrah-goal',
    category: 'accounts',
    title: 'Hajj & Umrah Goal Savings Vault',
    subtitle: 'Dedicated ring-fenced pilgrimage savings for Indian families',
    shariaStructure: 'Mudarabah Goal Trust',
    interestRate: '0% Riba • Halal Yield',
    maxLimit: 'Flexible SIP from ₹1,000/mo',
    tenureOrFeature: '1 – 5 Year Milestones',
    badge: 'Automated UPI AutoPay',
    corridorRole: 'Partner Custodian → Sharia-Screened Liquid Assets',
    highlights: [
      'Track progress in INR & Saudi Riyal (SAR) / QAR',
      'Zero penalty for partial withdrawal in emergencies',
      'Priority Qard Hasan top-up if shortfall arises'
    ]
  },

  // CARDS
  {
    id: 'rupay-amanah-debit',
    category: 'cards',
    title: 'Amanah RuPay / Visa Ethical Debit',
    subtitle: 'Interest-free everyday spending with MCC ethical merchant filtering',
    shariaStructure: 'Wadiah Card Access',
    interestRate: '0% Overdraft / No Riba',
    maxLimit: '₹2,00,000 Daily POS/UPI',
    tenureOrFeature: 'Zero Annual Fee (Digital)',
    badge: 'Halal MCC Guard',
    corridorRole: 'Linked directly to Indian Ethical Account',
    highlights: [
      'Automatic block on gambling & alcohol MCC codes',
      'Free domestic airport lounge access (4x/year)',
      'Works seamlessly with UPI, RuPay & Visa India'
    ]
  },
  {
    id: 'qard-charge-card',
    category: 'cards',
    title: 'Zero-Interest Ethical Charge Card',
    subtitle: 'Covered monthly spending with fixed Ujrah — zero revolving interest',
    shariaStructure: 'Qard + Ujrah Service Fee',
    interestRate: '0% Revolving Interest',
    maxLimit: '₹3,00,000 Limit',
    tenureOrFeature: '3–12 Mo 0% Easy Payment Plan',
    badge: 'No Compounding Late Fee',
    corridorRole: 'Partner Card Issuer (RE) under QIB-India LSP',
    highlights: [
      'Never charges 36–42% APR revolving credit card interest',
      'Convert medical/education bills into 0% monthly EPP',
      'Absher-style ethical loyalty points redeemable in INR'
    ]
  },

  // TAKAFUL
  {
    id: 'family-shield-takaful',
    category: 'takaful',
    title: 'Qatar–India Family Shield Takaful',
    subtitle: 'Cooperative Sharia-compliant protection for NRI families in India',
    shariaStructure: 'Tabarru Cooperative Pool',
    interestRate: 'Zero Conventional Interest',
    maxLimit: 'Cover up to ₹1 Crore',
    tenureOrFeature: 'Annual / Monthly Contribution',
    badge: 'Surplus Shared Back',
    corridorRole: 'IRDAI-Compliant Partner Insurer (Sharia Window)',
    highlights: [
      'Covers loan repayment obligations in case of disability/loss',
      'Surplus from Tabarru fund redistributed to members or charity',
      'Cashless hospital network across 6,500+ Indian clinics'
    ]
  },
  {
    id: 'walady-education-takaful',
    category: 'takaful',
    title: 'Walady Child Education Takaful',
    subtitle: 'Guaranteed university milestone protection for children in India',
    shariaStructure: 'Wakalah + Mudarabah Takaful',
    interestRate: 'Halal Equity/Sukuk Mix',
    maxLimit: 'Flexible Milestone Payouts',
    tenureOrFeature: '5 – 18 Year Plans',
    badge: 'Sharia Audited Annually',
    corridorRole: 'Partner Indian Life Takaful Desk',
    highlights: [
      'Waiver of future contributions if Qatar sponsor faces loss',
      '100% invested in Nifty50 Shariah & Sovereign Sukuk equivalents',
      'Multilingual policy documents in 7 Indian languages'
    ]
  }
];

export const REGIONAL_HUBS: RegionalHub[] = [
  {
    city: 'Chennai',
    state: 'Tamil Nadu',
    language: 'தமிழ் (Tamil)',
    langCode: 'ta',
    hubCode: 'MAA-LSP-01',
    focus: 'MSME Trade, Education Qard & Gulf NRI Family Corridor',
    partnerRE: 'Southern Ethical NBFC & AD-I Desk'
  },
  {
    city: 'Kochi & Kozhikode',
    state: 'Kerala',
    language: 'മലയാളം (Malayalam)',
    langCode: 'ml',
    hubCode: 'COK-LSP-02',
    focus: 'Qatar NRI Home Murabaha, Medical Qard & Fawran-to-UPI',
    partnerRE: 'Malabar Regulated Partner Bank Desk'
  },
  {
    city: 'Hyderabad',
    state: 'Telangana & AP',
    language: 'తెలుగు & اردو',
    langCode: 'te',
    hubCode: 'HYD-LSP-03',
    focus: 'Tech Education Qard, Healthcare & Deccan MSME Finance',
    partnerRE: 'Deccan RBI-Licensed RE Partner'
  },
  {
    city: 'Bengaluru',
    state: 'Karnataka',
    language: 'ಕನ್ನಡ (Kannada)',
    langCode: 'kn',
    hubCode: 'BLR-LSP-04',
    focus: 'Account Aggregator Tech, EV Ijarah & Startup Equipment',
    partnerRE: 'Karnataka Digital NBFC Partner'
  },
  {
    city: 'Mumbai & Lucknow',
    state: 'Maharashtra & UP',
    language: 'हिन्दी & اردو',
    langCode: 'hi',
    hubCode: 'BOM-LSP-05',
    focus: 'FEMA Cross-Border Settlement, Housing & Artisan Micro-Qard',
    partnerRE: 'National AD-I Bank & Housing RE'
  },
  {
    city: 'Doha Liaison Desk',
    state: 'State of Qatar',
    language: 'English & 7 Indian Languages',
    langCode: 'en',
    hubCode: 'DOH-COR-00',
    focus: 'QID Expat Origination, QAR Escrow & Fawran Rail Coordination',
    partnerRE: 'QIB Corridor Origination Desk'
  }
];
