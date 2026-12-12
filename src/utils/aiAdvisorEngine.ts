import { QAR_TO_INR_RATE, REGIONAL_HUBS } from '../data/lspData';
import type { SupportedLangCode } from '../data/aiAssistantLocales';

export interface AdvisorContextMemory {
  amountInr: number;
  tenureMonths: number;
  role: 'nri' | 'resident';
  hubCode: string;
}

export interface AdvisorReply {
  text: string;
  speechSummary: string;
  actionLink?: string;
  actionLabel?: string;
  updatedMemory: AdvisorContextMemory;
}

/**
 * Extracts INR/QAR amounts from natural user text/speech such as
 * "5 lakh", "2.5 lakhs", "500000", "50k", "1 crore", "4000 qar".
 */
function parseAmountAndTenure(
  input: string,
  prev: AdvisorContextMemory
): { amountInr: number; amountFound: boolean; isQarQuery: boolean; rawQar: number; tenureMonths: number; tenureFound: boolean } {
  const q = input.toLowerCase().replace(/,/g, '');
  let amountInr = prev.amountInr;
  let amountFound = false;
  let isQarQuery = false;
  let rawQar = 0;

  const qarMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:qar|riyal|riyals|qr)\b/);
  if (qarMatch) {
    rawQar = parseFloat(qarMatch[1]);
    amountInr = Math.round(rawQar * QAR_TO_INR_RATE);
    amountFound = true;
    isQarQuery = true;
  } else {
    const croreMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:crore|crores|cr)\b/);
    const lakhMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:lakh|lakhs|lac|lacs|லட்சம்|लाख|ലക്ഷം|లక్ష|لاکھ|ಲಕ್ಷ)\b/);
    const kMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:k|thousand|ஆயிரம்|हज़ार|आയിരം|వేల|ہزار|ಸಾವಿರ)\b/);
    const plainNumMatch = q.match(/(?:₹|rs\.?|inr)?\s*(\d{4,8})\b/);

    if (croreMatch) {
      amountInr = Math.round(parseFloat(croreMatch[1]) * 10000000);
      amountFound = true;
    } else if (lakhMatch) {
      amountInr = Math.round(parseFloat(lakhMatch[1]) * 100000);
      amountFound = true;
    } else if (kMatch) {
      amountInr = Math.round(parseFloat(kMatch[1]) * 1000);
      amountFound = true;
    } else if (plainNumMatch) {
      const val = parseInt(plainNumMatch[1], 10);
      if (val >= 5000) {
        amountInr = val;
        amountFound = true;
      }
    }
  }

  let tenureMonths = prev.tenureMonths;
  let tenureFound = false;
  const yearMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:year|years|yr|yrs|ஆண்டு|साल|വർഷം|సంవత్సరం|سال|ವರ್ಷ)\b/);
  const monthMatch = q.match(/(\d+)\s*(?:month|months|mo|மாதம்|महीने|മാസം|నెల|مہینے|ತಿಂಗಳು)\b/);

  if (yearMatch) {
    tenureMonths = Math.max(6, Math.min(180, Math.round(parseFloat(yearMatch[1]) * 12)));
    tenureFound = true;
  } else if (monthMatch) {
    tenureMonths = Math.max(3, Math.min(180, parseInt(monthMatch[1], 10)));
    tenureFound = true;
  }

  return { amountInr, amountFound, isQarQuery, rawQar, tenureMonths, tenureFound };
}

function calcComparison(amountInr: number, tenureMonths: number, isMurabaha: boolean) {
  const r = 0.115 / 12;
  const bankEmi = (amountInr * r * Math.pow(1 + r, tenureMonths)) / (Math.pow(1 + r, tenureMonths) - 1);
  const bankTotal = Math.round(bankEmi * tenureMonths);
  const totalRepayable = isMurabaha
    ? Math.round(amountInr * (1 + 0.045 * (tenureMonths / 12)))
    : amountInr;
  const emi = Math.round(totalRepayable / tenureMonths);
  const saved = Math.max(0, bankTotal - totalRepayable);
  const qar = Math.round(amountInr / QAR_TO_INR_RATE);
  return { emi, totalRepayable, bankTotal, saved, qar };
}

const LANG_PREFIX: Record<SupportedLangCode, {
  advisorTag: string;
  emiTitle: string;
  zakatTitle: string;
  qarTitle: string;
  aboutLabel: string;
  whoLabel: string;
  contactLabel: string;
  lspLabel: string;
  applyLabel: string;
  calcLabel: string;
}> = {
  en: {
    advisorTag: 'Amanah Logical Advisor',
    emiTitle: 'Personalized 0% Financing Breakdown',
    zakatTitle: 'Logical Zakat Calculation',
    qarTitle: 'Qatar–India Corridor Conversion',
    aboutLabel: 'Read About Us & History',
    whoLabel: 'View Who We Are',
    contactLabel: 'Open Contact & Hubs',
    lspLabel: 'Explore 6-Step LSP Flow',
    applyLabel: 'Apply with These Numbers',
    calcLabel: 'Open Full Calculators'
  },
  ta: {
    advisorTag: 'அமானா நிதி ஆலோசகர்',
    emiTitle: 'உங்களுக்கான 0% வட்டி திட்ட விவரம்',
    zakatTitle: 'ஜகாத் கணக்கீடு',
    qarTitle: 'கத்தார்–இந்தியா நாணய மாற்றம்',
    aboutLabel: 'எங்களைப் பற்றி & வரலாறு',
    whoLabel: 'நாம் யார்',
    contactLabel: 'தொடர்பு கொள்ள',
    lspLabel: 'LSP செயல்முறை பார்க்க',
    applyLabel: 'இந்த தொகைக்கு விண்ணப்பிக்க',
    calcLabel: 'கணிப்பான் திறக்க'
  },
  hi: {
    advisorTag: 'अमाना वित्तीय सलाहकार',
    emiTitle: 'आपके लिए 0% ब्याज ऋण विश्लेषण',
    zakatTitle: 'तार्किक ज़कात गणना',
    qarTitle: 'क़तर–भारत मुद्रा रूपांतरण',
    aboutLabel: 'हमारे बारे में और इतिहास',
    whoLabel: 'हम कौन हैं',
    contactLabel: 'संपर्क करें',
    lspLabel: 'LSP प्रक्रिया देखें',
    applyLabel: 'इस राशि के साथ आवेदन करें',
    calcLabel: 'कैलकुलेटर खोलें'
  },
  ml: {
    advisorTag: 'അമാന സാമ്പത്തിക ഉപദേഷ്ടാവ്',
    emiTitle: 'നിങ്ങൾക്കുള്ള 0% വായ്പാ വിശകലനം',
    zakatTitle: 'സകാത്ത് കണക്കുകൂട്ടൽ',
    qarTitle: 'ഖത്തർ–ഇന്ത്യ വിനിമയ നിരക്ക്',
    aboutLabel: 'ഞങ്ങളെക്കുറിച്ച് & ചരിത്രം',
    whoLabel: 'ഞങ്ങൾ ആരാണ്',
    contactLabel: 'ബന്ധപ്പെടുക',
    lspLabel: 'LSP പ്രവർത്തനം കാണുക',
    applyLabel: 'ഈ തുകയ്ക്ക് അപേക്ഷിക്കുക',
    calcLabel: 'കാൽക്കുലേറ്റർ തുറക്കുക'
  },
  te: {
    advisorTag: 'అమానా ఆర్థిక సలహాదారు',
    emiTitle: 'మీ 0% వడ్డీ రుణ విశ్లేషణ',
    zakatTitle: 'జకాత్ గణన',
    qarTitle: 'ఖతార్–భారత్ కరెన్సీ మార్పిడి',
    aboutLabel: 'మా గురించి & చరిత్ర',
    whoLabel: 'మేము ఎవరం',
    contactLabel: 'సంప్రదించండి',
    lspLabel: 'LSP విధానం చూడండి',
    applyLabel: 'ఈ మొత్తంతో దరఖాస్తు చేయండి',
    calcLabel: 'కాలిక్యులేటర్ తెరవండి'
  },
  ur: {
    advisorTag: 'امانہ مالیاتی مشیر',
    emiTitle: 'آپ کے لیے 0% بلاسود قرض تجزیہ',
    zakatTitle: 'زکوٰۃ کا منطقی حساب',
    qarTitle: 'قطر–بھارت کرنسی تبدیلی',
    aboutLabel: 'ہمارے بارے میں اور تاریخ',
    whoLabel: 'ہم کون ہیں',
    contactLabel: 'رابطہ کریں',
    lspLabel: 'LSP طریقہ کار دیکھیں',
    applyLabel: 'اس رقم کے ساتھ درخواست دیں',
    calcLabel: 'کیلکولیٹر کھولیں'
  },
  kn: {
    advisorTag: 'ಅಮಾನಾ ಆರ್ಥಿಕ ಸಲಹೆಗಾರ',
    emiTitle: 'ನಿಮ್ಮ 0% ಬಡ್ಡಿರಹಿತ ಸಾಲ ವಿಶ್ಲೇಷಣೆ',
    zakatTitle: 'ಜಕಾತ್ ಲೆಕ್ಕಾಚಾರ',
    qarTitle: 'ಕತಾರ್–ಭಾರತ ಕರೆನ್ಸಿ ಪರಿವರ್ತನೆ',
    aboutLabel: 'ನಮ್ಮ ಬಗ್ಗೆ ಮತ್ತು ಇತಿಹಾಸ',
    whoLabel: 'ನಾವು ಯಾರು',
    contactLabel: 'ಸಂಪರ್ಕಿಸಿ',
    lspLabel: 'LSP ಪ್ರಕ್ರಿಯೆ ನೋಡಿ',
    applyLabel: 'ಈ ಮೊತ್ತದೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    calcLabel: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್ ತೆರೆಯಿರಿ'
  }
};

export function generateAdvisorReply(
  rawInput: string,
  lang: SupportedLangCode,
  memory: AdvisorContextMemory
): AdvisorReply {
  const q = rawInput.toLowerCase();
  const labels = LANG_PREFIX[lang];
  const parsed = parseAmountAndTenure(rawInput, memory);

  // Detect hub mention and update memory
  let detectedHub = memory.hubCode;
  if (/chennai|tamil|சென்னை|चेन्नई|ചെന്നൈ|చెన్నై|چنئی|ಚೆನ್ನೈ/.test(q)) detectedHub = 'MAA-LSP-01';
  else if (/kochi|kerala|kozhikode|கொச்சி|कोच्चि|കൊച്ചി|കൊച്ചി|కొచ్చి|کوچی|ಕೊಚ್ಚಿ/.test(q)) detectedHub = 'COK-LSP-02';
  else if (/hyderabad|telangana|andhra|ஹைதராபாத்|हैदराबाद|ഹൈദരാബാദ്|హైదరాబాద్|حیدرآباد|ಹೈದರಾಬಾದ್/.test(q)) detectedHub = 'HYD-LSP-03';
  else if (/bengaluru|bangalore|karnataka|பெங்களூரு|बेंगलुरु|ബെംഗളൂരു|బెంగళూరు|بنگلورو|ಬೆಂಗಳೂರು/.test(q)) detectedHub = 'BLR-LSP-04';
  else if (/mumbai|lucknow|delhi|maharashtra|up|மும்பை|मुंबई|മുംബൈ|ముంబై|ممبئی|ಮುಂಬೈ/.test(q)) detectedHub = 'BOM-LSP-05';

  const detectedRole: 'nri' | 'resident' =
    /nri|expat|qatar|doha|sponsor|family/.test(q)
      ? 'nri'
      : /resident|myself|india only/.test(q)
      ? 'resident'
      : memory.role;

  const updatedMemory: AdvisorContextMemory = {
    amountInr: parsed.amountInr,
    tenureMonths: parsed.tenureMonths,
    role: detectedRole,
    hubCode: detectedHub
  };
  const hubObj = REGIONAL_HUBS.find((h) => h.hubCode === detectedHub) || REGIONAL_HUBS[0];

  // 1. Zakat calculation with numbers
  if (/zakat|charity|nisab|ஜகாத்|ज़कात|സകാത്ത്|జకాత్|زکوٰۃ|زکوۃ|ಜಕಾತ್/.test(q)) {
    const wealth = parsed.amountFound ? parsed.amountInr : 500000;
    const nisab = 65000;
    const zakat = wealth >= nisab ? Math.round(wealth * 0.025) : 0;
    const text = [
      `[${labels.advisorTag} — ${labels.zakatTitle}]`,
      `• Net Zakatable Assets Evaluated: ₹${wealth.toLocaleString('en-IN')}`,
      `• Indicative Silver Nisab Threshold: ₹${nisab.toLocaleString('en-IN')}`,
      `• Status: ${wealth >= nisab ? 'Above Nisab — 2.5% Zakat applies' : 'Below Nisab — ₹0 obligatory Zakat (voluntary Sadaqah optional)'}`,
      `• Calculated Annual Zakat: ₹${zakat.toLocaleString('en-IN')}`,
      `Advisor Logic: Subtract immediate short-term debts from cash, gold, silver, and Sharia-compliant investments held for 1 lunar year before applying 2.5%.`
    ].join('\n');
    return {
      text,
      speechSummary: `On ₹${wealth.toLocaleString('en-IN')} net assets, your annual 2.5% Zakat is ₹${zakat.toLocaleString('en-IN')}.`,
      actionLink: '/calculators',
      actionLabel: labels.calcLabel,
      updatedMemory
    };
  }

  // 2. QAR <-> INR Conversion
  if (parsed.isQarQuery || /convert|exchange rate|qar to inr|riyal/.test(q)) {
    const qarVal = parsed.rawQar > 0 ? parsed.rawQar : Math.round(updatedMemory.amountInr / QAR_TO_INR_RATE);
    const inrVal = Math.round(qarVal * QAR_TO_INR_RATE);
    const text = [
      `[${labels.advisorTag} — ${labels.qarTitle}]`,
      `• Indicative Corridor Rate: 1 QAR = ₹${QAR_TO_INR_RATE}`,
      `• ${qarVal.toLocaleString()} QAR = ₹${inrVal.toLocaleString('en-IN')}`,
      `Advisor Logic: Through QIB Amanah's AD-I banking rail & Fawran-to-UPI settlement, Qatar NRI sponsors avoid hidden 3–4% forex spreads and route capital directly to our RBI-licensed Indian partner (${hubObj.partnerRE}).`
    ].join('\n');
    return {
      text,
      speechSummary: `${qarVal.toLocaleString()} Qatari Riyals equals approximately ₹${inrVal.toLocaleString('en-IN')} at ₹${QAR_TO_INR_RATE} per Riyal.`,
      actionLink: `/apply?amount=${inrVal}&hub=${hubObj.hubCode}&type=qard`,
      actionLabel: labels.applyLabel,
      updatedMemory: { ...updatedMemory, amountInr: inrVal }
    };
  }

  // 2b. How This Website Works + Terms PDF & Approval
  if (/how.*website|how it works|guide|guidance|pdf|terms.*approv|approve.*terms|எப்படி செயல்படுகிறது|कैसे काम करता है|പ്രവർത്തന രീതി|ఎలా పనిచేస్తుంది|کیسے کام کرتا|ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ/.test(q)) {
    const text = [
      `[${labels.advisorTag} — How This Website Works & Terms PDF]`,
      `1. Pick one of 7 languages (English, Tamil, Hindi, Malayalam, Telugu, Urdu, Kannada) or launch the AI Voice Guide.`,
      `2. Choose your Corridor Role (Qatar NRI Sponsoring Family OR Indian Resident) and facility (0% Qard Hasan, Home Murabaha, or Auto Ijarah).`,
      `3. Simulate exact monthly INR installments and QAR backing in Calculators.`,
      `4. Read the 7-step operational guide and review the official 2-page Terms & Conditions PDF on our How It Works page.`,
      `5. Approve the Terms & Conditions digitally to unlock your 4-step e-KYC & Key Fact Statement (KFS) application.`
    ].join('\n');
    return {
      text,
      speechSummary: 'Our How It Works page walks you through all 7 steps from picking your language and simulating 0% EMIs to reading the official Terms and Conditions PDF and signing your digital approval.',
      actionLink: '/how-it-works',
      actionLabel: 'Open How It Works & PDF',
      updatedMemory
    };
  }

  // 3. About Us & History of Creation of This Idea
  if (/about|history|origin|story|created|idea|started|founded|why.*built|எங்களை|வரலாறு|हमारे बारे में|इतिहास|ചരിത്രം|చరిత్ర|تاریخ|ಇತಿಹಾಸ/.test(q)) {
    const text = [
      `[${labels.advisorTag} — History & About Us]`,
      `• Why This Idea Was Created (2021–2026): Millions of Indian expatriates in Qatar send steady remittances home, yet when their families in India face medical emergencies, college fees, or home needs, conventional banks charge 11%–24% compounding interest (Riba).`,
      `• How We Solved It: We combined QIB-aligned ethical QAR liquidity in Doha with India's 2022 RBI Digital Lending Framework—acting as a strict Lending Service Provider (LSP) so funds clear transparently via AD-I banks into RBI-regulated Indian NBFCs/Banks.`,
      `• Result: 0% Riba Qard Hasan & transparent Murabaha across 7 Indian languages (Tamil, Hindi, Malayalam, Telugu, Urdu, Kannada, English).`
    ].join('\n');
    return {
      text,
      speechSummary: 'QIB Amanah India was born to stop Qatar expat families in India from paying 12 to 24 percent interest, bridging Doha ethical capital with RBI-regulated Indian lenders at 0% interest.',
      actionLink: '/about',
      actionLabel: labels.aboutLabel,
      updatedMemory
    };
  }

  // 4. Who We Are
  if (/who we are|team|leadership|organization|company|நாம் யார்|हम कौन|ഞങ്ങൾ ആരാണ്|మేము ఎవరం|ہم کون|ನಾವು ಯಾರು/.test(q)) {
    const text = [
      `[${labels.advisorTag} — Who We Are]`,
      `QIB Amanah India operates on 4 verified pillars:`,
      `1. Doha Origination Desk: Coordinates ethical QAR liquidity pools & QID NRI sponsorships.`,
      `2. Independent Sharia Supervisory Board: Audits every Qard Hasan, Murabaha, and Ijarah contract (AAOIFI standards).`,
      `3. RBI-Licensed Indian Regulated Entities (REs): Hold escrow, verify Aadhaar/PAN e-KYC, and disburse INR directly.`,
      `4. 7-Language Vernacular Advisory Team: Serves Chennai, Kochi, Hyderabad, Bengaluru, Mumbai, and Lucknow.`
    ].join('\n');
    return {
      text,
      speechSummary: 'We are a regulated Qatar-to-India interest-free Lending Service Provider built on four pillars: Doha capital origination, an independent Sharia board, RBI-licensed Indian partner lenders, and 7-language customer hubs.',
      actionLink: '/who-we-are',
      actionLabel: labels.whoLabel,
      updatedMemory
    };
  }

  // 5. Contact Us / Grievance / Branches
  if (/contact|phone|number|email|address|office|branch|help|support|grievance|தொடர்பு|संपर्क|ബന്ധപ്പെടുക|సంప్రదించండి|رابطہ|ಸಂಪರ್ಕ/.test(q)) {
    const text = [
      `[${labels.advisorTag} — Contact & Support Desks]`,
      `• India Toll-Free Helpline: 1800-120-0786 (7 Indian languages)`,
      `• Doha Qatar Liaison Desk: +974 4444-8444 (Al Sadd / West Bay Desk)`,
      `• Nodal Grievance Officer (RBI Mandated): Mr. Salman Farooqui — grievance@qibamanah.in`,
      `• Regional Hubs: Chennai (${REGIONAL_HUBS[0].hubCode}), Kochi (${REGIONAL_HUBS[1].hubCode}), Hyderabad (${REGIONAL_HUBS[2].hubCode}), Bengaluru (${REGIONAL_HUBS[3].hubCode}), Mumbai/Lucknow (${REGIONAL_HUBS[4].hubCode}).`
    ].join('\n');
    return {
      text,
      speechSummary: 'You can reach our India toll-free desk at 1800-120-0786, our Doha desk at +974 4444-8444, or use our Contact Us page to book a callback in your native language.',
      actionLink: '/contact',
      actionLabel: labels.contactLabel,
      updatedMemory
    };
  }

  // 6. Dynamic Financial Advisor (Numbers, EMI, Loan Advice, Bank Comparison)
  if (
    parsed.amountFound ||
    parsed.tenureFound ||
    /emi|installment|loan|borrow|eligib|compare|bank|sbi|hdfc|icici|home|medical|education|auto|car|ev|msme|business|கடன்|ऋण|വായ്പ|రుణం|قرض|ಸಾಲ/.test(q)
  ) {
    const isMurabaha = /home|house|land|property|auto|car|ev|msme|business|machinery|murabaha|ijarah|வீடு|घर|വീട്|ఇల్లు|گھر|ಮನೆ/.test(q);
    const isEducation = /edu|college|university|tuition|study|கல்வி|शिक्षा|വിദ്യാഭ്യാസ|విద్య|تعلیم|ಶಿಕ್ಷಣ/.test(q);
    const facilityName = isMurabaha
      ? 'Amanah Asset Murabaha / Ijarah'
      : isEducation
      ? 'Ilm Education Qard Hasan (0%)'
      : 'Qard Hasan Benevolent Loan (0%)';

    const calc = calcComparison(updatedMemory.amountInr, updatedMemory.tenureMonths, isMurabaha);
    const reason = isMurabaha
      ? `Advisor Recommendation: Since this is for a physical asset (home/vehicle/equipment), Sharia mandates an asset-backed Murabaha/Ijarah contract rather than cash lending—giving you fixed, non-compounding installments.`
      : `Advisor Recommendation: For personal, medical, or education liquidity, Qard Hasan ensures 0.00% interest—you pay back strictly ₹${updatedMemory.amountInr.toLocaleString('en-IN')} with zero markup.`;

    const text = [
      `[${labels.advisorTag} — ${labels.emiTitle}]`,
      `• Recommended Structure: ${facilityName}`,
      `• Principal Amount: ₹${updatedMemory.amountInr.toLocaleString('en-IN')} (${calc.qar.toLocaleString()} QAR backing)`,
      `• Tenure & Hub: ${updatedMemory.tenureMonths} Months via ${hubObj.city} (${hubObj.partnerRE})`,
      `• Monthly Installment: ₹${calc.emi.toLocaleString('en-IN')}/month`,
      `• Conventional Bank (11.5% p.a.) Total: ₹${calc.bankTotal.toLocaleString('en-IN')}`,
      `• Total Interest You Save: ₹${calc.saved.toLocaleString('en-IN')}!`,
      reason
    ].join('\n');

    return {
      text,
      speechSummary: `For ₹${updatedMemory.amountInr.toLocaleString('en-IN')} over ${updatedMemory.tenureMonths} months under ${facilityName}, your installment is ₹${calc.emi.toLocaleString('en-IN')} per month, saving ₹${calc.saved.toLocaleString('en-IN')} compared to an 11.5% bank loan.`,
      actionLink: `/apply?amount=${updatedMemory.amountInr}&hub=${hubObj.hubCode}&type=${isMurabaha ? 'murabaha' : isEducation ? 'education' : 'qard'}`,
      actionLabel: labels.applyLabel,
      updatedMemory
    };
  }

  // 7. LSP Working Process
  if (/lsp|qatar|doha|corridor|fema|rbi|how.*work|process|flow|கத்தார்|செயல்படு|क़तर|कैसे काम|ഖത്തർ|എങ്ങനെ|ఖతార్|ఎలా|قطر|کیسے|ಕತಾರ್|ಹೇಗೆ/.test(q)) {
    const text = [
      `[${labels.advisorTag} — Qatar-to-India LSP Working Process]`,
      `1. Doha Origination: Ethical QAR capital is pledged by QIB-aligned pools or Qatar NRI sponsors.`,
      `2. Sharia Structuring: Classified as 0% Qard Hasan or transparent Murabaha/Ijarah.`,
      `3. FEMA AD-I → RBI RE Escrow: Funds settle into RBI-regulated Indian NBFC/Bank escrow.`,
      `4. 7-Language e-KYC & KFS: Borrower signs mandatory Key Fact Statement (3-day cooling-off).`,
      `5. Direct INR Disbursal: Sent straight to borrower's Indian bank/hospital/university/seller.`,
      `6. 0% UPI/NACH Repayment: Any willful late deterrence fee goes 100% to verified Waqf charity.`
    ].join('\n');
    return {
      text,
      speechSummary: 'Our Qatar to India LSP originates QAR in Doha, structures it under Sharia, settles through FEMA and RBI regulated Indian partners, and disburses INR directly with a 0% Key Fact Statement.',
      actionLink: '/lsp-process',
      actionLabel: labels.lspLabel,
      updatedMemory
    };
  }

  // 8. KYC & Eligibility
  if (/kyc|aadhaar|pan|qid|doc|passport|eligib|ஆதார்|आधार|दस्तावेज़|ആധാർ|ఆధార్|آدھار|ಆಧಾರ್/.test(q)) {
    const text = [
      `[${labels.advisorTag} — Eligibility & KYC Checklist]`,
      `• For Indian Borrowers: Aadhaar (UIDAI e-KYC), PAN card, and active Indian Bank/UPI account.`,
      `• For Qatar NRI Sponsors: Valid 11-digit Qatar ID (QID), Doha salary/employment proof, and Indian beneficiary bank details.`,
      `• Credit Check: Account Aggregator cashflow verification (no predatory CIBIL traps).`,
      `• Mandatory Protection: You receive a bilingual Key Fact Statement (KFS) with 0.00% interest before signing.`
    ].join('\n');
    return {
      text,
      speechSummary: 'Indian applicants need Aadhaar, PAN, and an Indian bank account. Qatar NRI sponsors also provide their 11-digit QID and salary verification.',
      actionLink: `/apply?amount=${updatedMemory.amountInr}&hub=${hubObj.hubCode}&type=qard`,
      actionLabel: labels.applyLabel,
      updatedMemory
    };
  }

  // 9. Sharia Contracts / Cards / Accounts / Takaful
  if (/qard|murabaha|ijarah|mudarabah|musharakah|sukuk|card|account|misk|hajj|takaful|sharia|riba|interest/.test(q)) {
    const text = [
      `[${labels.advisorTag} — Sharia Product Architecture]`,
      `• Qard Hasan: Strictly 0.00% interest benevolent cash loan (medical, education, emergency).`,
      `• Murabaha / Diminishing Musharakah: Asset-backed home & business equipment financing with upfront cost disclosure.`,
      `• Ijarah: Lease-to-own auto & EV financing with Takaful protection included.`,
      `• Misk & Hajj Goal Savings: Mudarabah profit-sharing savings without Riba.`,
      `• Ethical Cards: RuPay/Visa cards that block gambling/alcohol MCCs and charge 0% revolving interest.`
    ].join('\n');
    return {
      text,
      speechSummary: 'We offer Qard Hasan at 0% interest for emergencies and education, Murabaha for homes, Ijarah for vehicles, plus Misk savings and Takaful protection.',
      actionLink: '/loans',
      actionLabel: 'Explore All Products',
      updatedMemory
    };
  }

  // 10. Clever Proactive Fallback Advisor Response
  const text = [
    `[${labels.advisorTag}]`,
    `I can act as your personal Qatar–India interest-free financial advisor! Try asking me:`,
    `• "Calculate 5 lakh loan for 36 months for home"`,
    `• "Convert 4000 QAR to INR"`,
    `• "Calculate zakat on 8 lakh"`,
    `• "Tell me the history & about us of this idea"`,
    `• "Who are you and how can I contact the Kochi or Doha desk?"`
  ].join('\n');
  return {
    text,
    speechSummary: 'Ask me to calculate any loan EMI, convert QAR to INR, compute Zakat, or explain our history, who we are, and how to contact our Doha and India desks.',
    updatedMemory
  };
}
