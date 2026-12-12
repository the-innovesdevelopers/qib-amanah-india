export type SupportedLangCode = 'en' | 'ta' | 'hi' | 'ml' | 'te' | 'ur' | 'kn';

export interface AssistantLocalePack {
  speechLang: string;
  fallbackSpeechLangs: string[];
  title: string;
  subtitle: string;
  launcherLabel: string;
  welcome: string;
  modeGuided: string;
  modeChat: string;
  speakOn: string;
  speakOff: string;
  micListen: string;
  micListening: string;
  inputPlaceholder: string;
  sendBtn: string;
  replayAudio: string;
  restartInterview: string;
  applyWithAnswers: string;
  q1Prompt: string;
  q1Options: { label: string; value: 'nri' | 'resident' }[];
  q2Prompt: string;
  q2Options: { label: string; value: 'qard' | 'education' | 'murabaha' | 'ijarah' }[];
  q3Prompt: string;
  q3Options: { label: string; amount: number; tenure: number }[];
  q4Prompt: string;
  q4Options: { label: string; hubCode: string }[];
  summaryPrefix: string;
  suggestedTitle: string;
  suggestedQuestions: { label: string; intent: 'lsp' | 'zero' | 'kyc' | 'qard_vs_murabaha' | 'zakat' }[];
  answers: {
    lsp: string;
    zero: string;
    kyc: string;
    qard_vs_murabaha: string;
    zakat: string;
    fallback: string;
  };
}

export const AI_ASSISTANT_LOCALES: Record<SupportedLangCode, AssistantLocalePack> = {
  en: {
    speechLang: 'en-IN',
    fallbackSpeechLangs: ['en-GB', 'en-US'],
    title: 'Amanah AI Voice Assistant',
    subtitle: 'Qatar–India 0% Loan Guide • 7 Languages',
    launcherLabel: 'AI Voice Guide',
    welcome: 'Assalamu Alaikum! I am your QIB Amanah AI Voice Assistant. I can ask you 4 quick questions to match you with a 0% interest loan, or answer any question by voice or text.',
    modeGuided: 'Guided Questions',
    modeChat: 'Ask AI Anything',
    speakOn: 'Voice: ON',
    speakOff: 'Voice: OFF',
    micListen: 'Speak',
    micListening: 'Listening...',
    inputPlaceholder: 'Ask by typing or tap Speak...',
    sendBtn: 'Send',
    replayAudio: 'Listen',
    restartInterview: 'Restart Questions',
    applyWithAnswers: 'Apply 0% Loan with These Details',
    q1Prompt: 'Question 1 of 4: Are you applying as a Qatar NRI sponsoring family in India, or as an Indian resident?',
    q1Options: [
      { label: 'Qatar NRI Sponsoring Family', value: 'nri' },
      { label: 'Indian Resident Borrower', value: 'resident' }
    ],
    q2Prompt: 'Question 2 of 4: What is the main purpose of your interest-free financing?',
    q2Options: [
      { label: 'Medical / Emergency (0% Qard)', value: 'qard' },
      { label: 'Education Fee (0% Qard)', value: 'education' },
      { label: 'Home / Land (Murabaha)', value: 'murabaha' },
      { label: 'Auto / EV (Ijarah)', value: 'ijarah' }
    ],
    q3Prompt: 'Question 3 of 4: Select your target INR amount & repayment tenure (or say/type an amount like "3 lakh"): ',
    q3Options: [
      { label: '₹1,00,000 • 12 Months', amount: 100000, tenure: 12 },
      { label: '₹3,00,000 • 24 Months', amount: 300000, tenure: 24 },
      { label: '₹5,00,000 • 36 Months', amount: 500000, tenure: 36 },
      { label: '₹15,00,000 • 60 Months', amount: 1500000, tenure: 60 }
    ],
    q4Prompt: 'Question 4 of 4: Which Indian city hub should process & disburse your INR loan?',
    q4Options: [
      { label: 'Chennai (Tamil Nadu)', hubCode: 'MAA-LSP-01' },
      { label: 'Kochi (Kerala)', hubCode: 'COK-LSP-02' },
      { label: 'Hyderabad (Telangana)', hubCode: 'HYD-LSP-03' },
      { label: 'Bengaluru (Karnataka)', hubCode: 'BLR-LSP-04' },
      { label: 'Mumbai / Lucknow (North/West)', hubCode: 'BOM-LSP-05' }
    ],
    summaryPrefix: 'Here is your personalized Qatar–India 0% LSP Match:',
    suggestedTitle: 'Quick Questions to Ask:',
    suggestedQuestions: [
      { label: 'How does Qatar-to-India LSP work?', intent: 'lsp' },
      { label: 'Is it truly 0% interest?', intent: 'zero' },
      { label: 'What KYC documents are required?', intent: 'kyc' },
      { label: 'Qard Hasan vs Murabaha?', intent: 'qard_vs_murabaha' },
      { label: 'How do I calculate Zakat?', intent: 'zakat' }
    ],
    answers: {
      lsp: 'As a Qatar-to-India Lending Service Provider (LSP), QIB Amanah originates QAR liquidity in Doha, validates Sharia compliance, routes funds via FEMA AD-I rails into RBI-registered Indian Regulated Entities (NBFC/Banks), and disburses INR directly to the Indian borrower or institution with a mandatory Key Fact Statement (KFS).',
      zero: 'Yes! Qard Hasan loans carry strictly 0.00% interest (Riba) — you repay only the principal. For Home, Vehicle, or Equipment financing, we use Murabaha or Ijarah with a transparent fixed asset cost disclosed upfront and zero compounding interest.',
      kyc: 'Indian residents need Aadhaar (UIDAI e-KYC), PAN card, and an active Indian bank account/UPI. If sponsored by a Qatar NRI, the Doha sponsor provides their 11-digit Qatar ID (QID) and QAR salary verification.',
      qard_vs_murabaha: 'Qard Hasan is a benevolent 0% interest cash loan for medical, education, or family needs. Murabaha is an asset-backed purchase (like a home or equipment) where the lender buys the asset and sells it to you in fixed installments with full cost transparency.',
      zakat: 'Zakat is 2.5% of your net eligible wealth (cash, gold, silver, and Sharia-compliant investments minus short-term debts) held for one lunar year above the Nisab threshold. Open our Calculators page to compute it in INR.',
      fallback: 'I can guide you on Qatar-to-India 0% loans, Qard Hasan, Murabaha, Aadhaar/QID KYC, or calculate your monthly installment. Try asking about "LSP process", "0% interest", or switch to "Guided Questions" so I can match a plan for you!'
    }
  },

  ta: {
    speechLang: 'ta-IN',
    fallbackSpeechLangs: ['ta', 'en-IN'],
    title: 'அமானா AI குரல் உதவியாளர்',
    subtitle: 'கத்தார்–இந்தியா 0% கடன் வழிகாட்டி • தமிழ்',
    launcherLabel: 'AI குரல் உதவி',
    welcome: 'வணக்கம் / அஸ்ஸலாமு அலைக்கும்! நான் உங்கள் QIB அமானா AI குரல் உதவியாளர். 4 எளிய கேள்விகள் மூலம் உங்களுக்கான வட்டியில்லா கடனைத் தேர்ந்தெடுக்க உதவுவேன்.',
    modeGuided: 'வழிகாட்டும் கேள்விகள்',
    modeChat: 'AI-யிடம் கேளுங்கள்',
    speakOn: 'குரல்: இயக்கம்',
    speakOff: 'குரல்: நிறுத்தம்',
    micListen: 'பேசுங்கள்',
    micListening: 'கேட்கிறது...',
    inputPlaceholder: 'தமிழில் தட்டச்சு செய்யவும் அல்லது பேசவும்...',
    sendBtn: 'அனுப்பு',
    replayAudio: 'கேட்க',
    restartInterview: 'மீண்டும் தொடங்கு',
    applyWithAnswers: 'இந்த விவரங்களுடன் 0% கடன் விண்ணப்பிக்கவும்',
    q1Prompt: 'கேள்வி 1 / 4: நீங்கள் கத்தாரில் வசிக்கும் NRI (குடும்பத்திற்காக விண்ணப்பிப்பவர்) அல்லது இந்தியாவில் வசிப்பவரா?',
    q1Options: [
      { label: 'கத்தார் NRI (குடும்பத்திற்காக)', value: 'nri' },
      { label: 'இந்திய குடியிருப்பாளர்', value: 'resident' }
    ],
    q2Prompt: 'கேள்வி 2 / 4: உங்களுக்கு எந்தத் தேவைக்காக வட்டியில்லா கடன் தேவை?',
    q2Options: [
      { label: 'மருத்துவம் / அவசரம் (0% கர்த்)', value: 'qard' },
      { label: 'கல்வி கட்டணம் (0% கர்த்)', value: 'education' },
      { label: 'வீடு / நிலம் (முராபஹா)', value: 'murabaha' },
      { label: 'வாகனம் / EV (இஜாரா)', value: 'ijarah' }
    ],
    q3Prompt: 'கேள்வி 3 / 4: தேவையான கடன் தொகை மற்றும் தவணைக் காலத்தைத் தேர்ந்தெடுக்கவும்:',
    q3Options: [
      { label: '₹1,00,000 • 12 மாதங்கள்', amount: 100000, tenure: 12 },
      { label: '₹3,00,000 • 24 மாதங்கள்', amount: 300000, tenure: 24 },
      { label: '₹5,00,000 • 36 மாதங்கள்', amount: 500000, tenure: 36 },
      { label: '₹15,00,000 • 60 மாதங்கள்', amount: 1500000, tenure: 60 }
    ],
    q4Prompt: 'கேள்வி 4 / 4: இந்தியாவில் எந்த நகர மையம் மூலம் INR கடன் வழங்கப்பட வேண்டும்?',
    q4Options: [
      { label: 'சென்னை (தமிழ்நாடு)', hubCode: 'MAA-LSP-01' },
      { label: 'கொச்சி (கேரளா)', hubCode: 'COK-LSP-02' },
      { label: 'ஹைதராபாத் (தெலுங்கானா)', hubCode: 'HYD-LSP-03' },
      { label: 'பெங்களூரு (கர்நாடகா)', hubCode: 'BLR-LSP-04' },
      { label: 'மும்பை / லக்னோ', hubCode: 'BOM-LSP-05' }
    ],
    summaryPrefix: 'உங்களுக்கான கத்தார்–இந்தியா 0% LSP கடன் விவரம்:',
    suggestedTitle: 'விரைவு கேள்விகள்:',
    suggestedQuestions: [
      { label: 'கத்தார்-இந்தியா LSP எப்படி செயல்படுகிறது?', intent: 'lsp' },
      { label: 'இது உண்மையிலேயே 0% வட்டியா?', intent: 'zero' },
      { label: 'என்ன KYC ஆவணங்கள் தேவை?', intent: 'kyc' },
      { label: 'கர்த் ஹசன் vs முராபஹா?', intent: 'qard_vs_murabaha' },
      { label: 'ஜகாத் கணக்கிடுவது எப்படி?', intent: 'zakat' }
    ],
    answers: {
      lsp: 'கத்தார்-இந்தியா கடன் சேவை வழங்குநராக (LSP), தோஹாவில் QAR மூலதனம் ஒதுக்கப்பட்டு, FEMA AD-I வழியாக RBI பதிவு செய்யப்பட்ட இந்திய NBFC/வங்கிக்கு மாற்றப்பட்டு, நேரடியாக பயனாளியின் வங்கிக்கணக்கில் INR வழங்கப்படுகிறது.',
      zero: 'ஆம்! கர்த் ஹசன் கடன்களுக்கு 0.00% வட்டி மட்டுமே — அசல் தொகையை மட்டும் திருப்பிச் செலுத்தினால் போதும். வீடு மற்றும் வாகனத்திற்கு வெளிப்படையான முராபஹா/இஜாரா முறை பயன்படுத்தப்படுகிறது.',
      kyc: 'இந்திய பயனாளிகளுக்கு ஆதார், PAN கார்டு மற்றும் வங்கிக்கணக்கு/UPI தேவை. கத்தார் NRI ஆதரவாளருக்கு 11 இலக்க QID மற்றும் சம்பளச் சான்று தேவை.',
      qard_vs_murabaha: 'கர்த் ஹசன் என்பது மருத்துவம் மற்றும் கல்விக்கான 0% வட்டி நலக் கடன். முராபஹா என்பது வீடு அல்லது உபகரணங்களை வாங்கி வெளிப்படையான தவணையில் வழங்கும் ஷரியா ஒப்பந்தம்.',
      zakat: 'நிகர சொத்து மதிப்பில் (பணம், தங்கம், பங்குகள் கழித்து கடன்கள்) நிசாப் அளவைத் தாண்டினால் 2.5% ஜகாத் கடமையாகும். எங்கள் கணிப்பானில் INR-இல் கணக்கிடலாம்.',
      fallback: 'கத்தார்-இந்தியா 0% கடன், LSP செயல்முறை, ஆதார்/QID ஆவணங்கள் அல்லது ஜகாத் பற்றி தமிழில் கேளுங்கள், அல்லது "வழிகாட்டும் கேள்விகள்" பகுதியைத் தொடங்குங்கள்.'
    }
  },

  hi: {
    speechLang: 'hi-IN',
    fallbackSpeechLangs: ['hi', 'en-IN'],
    title: 'अमाना AI वॉइस असिस्टेंट',
    subtitle: 'क़तर–भारत 0% ऋण गाइड • हिन्दी',
    launcherLabel: 'AI वॉइस गाइड',
    welcome: 'नमस्ते / अस्सलामु अलैकुम! मैं आपका QIB अमाना AI वॉइस असिस्टेंट हूँ। मैं आपसे 4 आसान सवाल पूछकर आपके लिए 0% ब्याज-मुक्त ऋण प्लान चुन सकता हूँ।',
    modeGuided: 'मार्गदर्शक प्रश्न',
    modeChat: 'AI से पूछें',
    speakOn: 'आवाज़: चालू',
    speakOff: 'आवाज़: बंद',
    micListen: 'बोलें',
    micListening: 'सुन रहा हूँ...',
    inputPlaceholder: 'हिन्दी में टाइप करें या बोलें...',
    sendBtn: 'भेजें',
    replayAudio: 'सुनें',
    restartInterview: 'फिर से शुरू करें',
    applyWithAnswers: 'इन विवरणों के साथ 0% आवेदन करें',
    q1Prompt: 'प्रश्न 1 / 4: क्या आप क़तर में रहने वाले NRI (परिवार को प्रायोजित करने वाले) हैं या भारत में रहने वाले आवेदक हैं?',
    q1Options: [
      { label: 'क़तर NRI (परिवार के लिए)', value: 'nri' },
      { label: 'भारतीय निवासी आवेदक', value: 'resident' }
    ],
    q2Prompt: 'प्रश्न 2 / 4: आपको ब्याज-मुक्त ऋण किस उद्देश्य के लिए चाहिए?',
    q2Options: [
      { label: 'चिकित्सा / आपातकाल (0% कर्ज़)', value: 'qard' },
      { label: 'शिक्षा शुल्क (0% कर्ज़)', value: 'education' },
      { label: 'घर / जमीन (मुराबाहा)', value: 'murabaha' },
      { label: 'वाहन / EV (इजारा)', value: 'ijarah' }
    ],
    q3Prompt: 'प्रश्न 3 / 4: अपनी अनुमानित INR राशि और अवधि चुनें:',
    q3Options: [
      { label: '₹1,00,000 • 12 महीने', amount: 100000, tenure: 12 },
      { label: '₹3,00,000 • 24 महीने', amount: 300000, tenure: 24 },
      { label: '₹5,00,000 • 36 महीने', amount: 500000, tenure: 36 },
      { label: '₹15,00,000 • 60 महीने', amount: 1500000, tenure: 60 }
    ],
    q4Prompt: 'प्रश्न 4 / 4: भारत में कौन सा क्षेत्रीय केंद्र आपके INR वितरण को संभालेगा?',
    q4Options: [
      { label: 'मुंबई / लखनऊ (उत्तर व पश्चिम)', hubCode: 'BOM-LSP-05' },
      { label: 'चेन्नई (तमिलनाडु)', hubCode: 'MAA-LSP-01' },
      { label: 'कोच्चि (केरल)', hubCode: 'COK-LSP-02' },
      { label: 'हैदराबाद (तेलंगाना)', hubCode: 'HYD-LSP-03' },
      { label: 'बेंगलुरु (कर्नाटक)', hubCode: 'BLR-LSP-04' }
    ],
    summaryPrefix: 'आपका व्यक्तिगत क़तर–भारत 0% LSP मिलान तैयार है:',
    suggestedTitle: 'त्वरित प्रश्न पूछें:',
    suggestedQuestions: [
      { label: 'क़तर-भारत LSP कैसे काम करता है?', intent: 'lsp' },
      { label: 'क्या यह सच में 0% ब्याज है?', intent: 'zero' },
      { label: 'कौन से KYC दस्तावेज़ चाहिए?', intent: 'kyc' },
      { label: 'कर्ज़-ए-हसन बनाम मुराबाहा?', intent: 'qard_vs_murabaha' },
      { label: 'ज़कात की गणना कैसे करें?', intent: 'zakat' }
    ],
    answers: {
      lsp: 'क़तर-से-भारत LSP के रूप में, दोहा में QAR पूंजी आवंटित होती है, FEMA AD-I बैंक के ज़रिए RBI-पंजीकृत भारतीय NBFC/बैंक एस्क्रो में आती है, और KFS के साथ सीधे भारतीय उधारकर्ता के खाते में INR वितरित होता है।',
      zero: 'जी हाँ! कर्ज़-ए-हसन ऋण पर 0.00% ब्याज है — आपको केवल मूलधन लौटाना होता है। घर और वाहन के लिए पारदर्शी मुराबाहा/इजारा अनुबंध का उपयोग होता है।',
      kyc: 'भारतीय आवेदकों को आधार e-KYC, पैन कार्ड और बैंक/UPI विवरण देना होगा। क़तर NRI प्रायोजक के लिए 11-अंकीय QID और वेतन प्रमाण आवश्यक है।',
      qard_vs_murabaha: 'कर्ज़-ए-हसन चिकित्सा या शिक्षा के लिए 0% ब्याज नकद ऋण है। मुराबाहा संपत्ति-आधारित वित्तपोषण है जिसमें संस्था संपत्ति खरीदकर निश्चित पारदर्शी किस्तों पर देती है।',
      zakat: 'निसाब सीमा से ऊपर एक वर्ष तक रखी शुद्ध संपत्ति पर 2.5% ज़कात देय होती है। आप हमारे कैलकुलेटर पेज पर INR में गणना कर सकते हैं।',
      fallback: 'आप क़तर-भारत 0% ऋण, LSP प्रक्रिया, KYC दस्तावेज़ या ज़कात के बारे में पूछ सकते हैं, या ऊपर "मार्गदर्शक प्रश्न" टैब चुनें।'
    }
  },

  ml: {
    speechLang: 'ml-IN',
    fallbackSpeechLangs: ['ml', 'en-IN'],
    title: 'അമാന AI വോയ്‌സ് അസിസ്റ്റന്റ്',
    subtitle: 'ഖത്തർ–ഇന്ത്യ 0% വായ്പാ ഗൈഡ് • മലയാളം',
    launcherLabel: 'AI വോയ്‌സ് ഗൈഡ്',
    welcome: 'നമസ്കാരം / അസ്സലാമു അലൈക്കും! ഞാൻ QIB അമാന AI വോയ്‌സ് അസിസ്റ്റന്റാണ്. 4 ലളിതമായ ചോദ്യങ്ങളിലൂടെ നിങ്ങൾക്ക് അനുയോജ്യമായ 0% പലിശരഹിത വായ്പ കണ്ടെത്താം.',
    modeGuided: 'വഴികാട്ടി ചോദ്യങ്ങൾ',
    modeChat: 'AI-യോട് ചോദിക്കൂ',
    speakOn: 'ശബ്ദം: ഓൺ',
    speakOff: 'ശബ്ദം: ഓഫ്',
    micListen: 'സംസാരിക്കൂ',
    micListening: 'കേൾക്കുന്നു...',
    inputPlaceholder: 'മലയാളത്തിൽ ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ സംസാരിക്കുക...',
    sendBtn: 'അയയ്ക്കുക',
    replayAudio: 'കേൾക്കുക',
    restartInterview: 'വീണ്ടും തുടങ്ങുക',
    applyWithAnswers: 'ഈ വിവരങ്ങളുമായി 0% വായ്പയ്ക്ക് അപേക്ഷിക്കുക',
    q1Prompt: 'ചോദ്യം 1 / 4: നിങ്ങൾ ഖത്തറിലെ പ്രവാസി (കുടുംബത്തിനായി സ്പോൺസർ ചെയ്യുന്നത്) ആണോ അതോ ഇന്ത്യയിലെ താമസക്കാരനാണോ?',
    q1Options: [
      { label: 'ഖത്തർ NRI (കുടുംബത്തിന് വേണ്ടി)', value: 'nri' },
      { label: 'ഇന്ത്യൻ താമസക്കാരൻ', value: 'resident' }
    ],
    q2Prompt: 'ചോദ്യം 2 / 4: ഏത് ആവശ്യത്തിനാണ് പലിശരഹിത വായ്പ വേണ്ടത്?',
    q2Options: [
      { label: 'ചികിത്സ / അടിയന്തരം (0% ഖർദ്)', value: 'qard' },
      { label: 'വിദ്യാഭ്യാസം (0% ഖർദ്)', value: 'education' },
      { label: 'വീട് / ഭൂമി (മുറാബഹ)', value: 'murabaha' },
      { label: 'വാഹനം / EV (ഇജാറ)', value: 'ijarah' }
    ],
    q3Prompt: 'ചോദ്യം 3 / 4: ആവശ്യമായ തുകയും തിരിച്ചടവ് കാലാവധിയും തിരഞ്ഞെടുക്കുക:',
    q3Options: [
      { label: '₹1,00,000 • 12 മാസം', amount: 100000, tenure: 12 },
      { label: '₹3,00,000 • 24 മാസം', amount: 300000, tenure: 24 },
      { label: '₹5,00,000 • 36 മാസം', amount: 500000, tenure: 36 },
      { label: '₹15,00,000 • 60 മാസം', amount: 1500000, tenure: 60 }
    ],
    q4Prompt: 'ചോദ്യം 4 / 4: ഇന്ത്യയിലെ ഏത് കേന്ദ്രം വഴിയാണ് INR വിതരണം നടക്കേണ്ടത്?',
    q4Options: [
      { label: 'കൊച്ചി / കോഴിക്കോട് (കേരളം)', hubCode: 'COK-LSP-02' },
      { label: 'ചെന്നൈ (തമിഴ്നാട്)', hubCode: 'MAA-LSP-01' },
      { label: 'ഹൈദരാബാദ് (തെലങ്കാന)', hubCode: 'HYD-LSP-03' },
      { label: 'ബെംഗളൂരു (കർണാടക)', hubCode: 'BLR-LSP-04' },
      { label: 'മുംബൈ / ലഖ്‌നൗ', hubCode: 'BOM-LSP-05' }
    ],
    summaryPrefix: 'നിങ്ങൾക്കുള്ള ഖത്തർ–ഇന്ത്യ 0% LSP നിർദ്ദേശം:',
    suggestedTitle: 'വേഗത്തിലുള്ള ചോദ്യങ്ങൾ:',
    suggestedQuestions: [
      { label: 'ഖത്തർ-ഇന്ത്യ LSP എങ്ങനെ പ്രവർത്തിക്കുന്നു?', intent: 'lsp' },
      { label: 'ഇത് ശരിക്കും 0% പലിശയാണോ?', intent: 'zero' },
      { label: 'എന്തൊക്കെ KYC രേഖകൾ വേണം?', intent: 'kyc' },
      { label: 'ഖർദ് ഹസനും മുറാബഹയും തമ്മിലുള്ള വ്യത്യാസം?', intent: 'qard_vs_murabaha' },
      { label: 'സകാത്ത് എങ്ങനെ കണക്കാക്കാം?', intent: 'zakat' }
    ],
    answers: {
      lsp: 'ഖത്തർ-ഇന്ത്യ LSP വഴി ദോഹയിൽ നിന്ന് QAR ഫണ്ട് FEMA AD-I ബാങ്കിംഗ് വഴി RBI-രജിസ്റ്റർ ചെയ്ത ഇന്ത്യൻ NBFC/ബാങ്കിൽ എത്തുകയും, KFS രേഖയോടെ നേരിട്ട് ഗുണഭോക്താവിന്റെ അക്കൗണ്ടിലേക്ക് INR നൽകുകയും ചെയ്യുന്നു.',
      zero: 'അതെ! ഖർദ് ഹസൻ വായ്പകൾക്ക് 0.00% പലിശ മാത്രമാണ്. വീട്, വാഹനം എന്നിവയ്ക്ക് സുതാര്യമായ മുറാബഹ/ഇജാറ കരാറുകൾ ഉപയോഗിക്കുന്നു.',
      kyc: 'ഇന്ത്യൻ അപേക്ഷകർക്ക് ആധാർ, പാൻ കാർഡ്, ബാങ്ക്/UPI എന്നിവയും ഖത്തർ NRI സ്പോൺസർക്ക് 11-അക്ക QID-യും ശമ്പള രേഖയും ആവശ്യമാണ്.',
      qard_vs_murabaha: 'ഖർദ് ഹസൻ ചികിത്സയ്ക്കും വിദ്യാഭ്യാസത്തിനുമുള്ള 0% പലിശ വായ്പയാണ്. മുറാബഹ എന്നത് ആസ്തി വാങ്ങി സുതാര്യമായ തവണകളായി കൈമാറുന്ന കരാറാണ്.',
      zakat: 'നിസാബ് പരിധിക്ക് മുകളിലുള്ള അർഹമായ ആസ്തിയുടെ 2.5% ആണ് വാർഷിക സകാത്ത്. കാൽക്കുലേറ്റർ പേജിൽ ഇത് കൃത്യമായി കണക്കാക്കാം.',
      fallback: 'ഖത്തർ-ഇന്ത്യ 0% വായ്പ, LSP പ്രക്രിയ, KYC അല്ലെങ്കിൽ സകാത്ത് എന്നിവയെക്കുറിച്ച് ചോദിക്കാം, അല്ലെങ്കിൽ വഴികാട്ടി ചോദ്യങ്ങൾ ഉപയോഗിക്കാം.'
    }
  },

  te: {
    speechLang: 'te-IN',
    fallbackSpeechLangs: ['te', 'en-IN'],
    title: 'అమానా AI వాయిస్ అసిస్టెంట్',
    subtitle: 'ఖతార్–భారత్ 0% రుణ గైడ్ • తెలుగు',
    launcherLabel: 'AI వాయిస్ గైడ్',
    welcome: 'నమస్కారం / అస్సలాము అలైకుమ్! నేను మీ QIB అమానా AI వాయిస్ అసిస్టెంట్. 4 చిన్న ప్రశ్నల ద్వారా మీకు సరైన వడ్డీ లేని రుణాన్ని సూచిస్తాను.',
    modeGuided: 'మార్గదర్శక ప్రశ్నలు',
    modeChat: 'AI ని అడగండి',
    speakOn: 'వాయిస్: ఆన్',
    speakOff: 'వాయిస్: ఆఫ్',
    micListen: 'మాట్లాడండి',
    micListening: 'వింటున్నాను...',
    inputPlaceholder: 'తెలుగులో టైప్ చేయండి లేదా మాట్లాడండి...',
    sendBtn: 'పంపండి',
    replayAudio: 'వినండి',
    restartInterview: 'మళ్లీ ప్రారంభించండి',
    applyWithAnswers: 'ఈ వివరాలతో 0% దరఖాస్తు చేయండి',
    q1Prompt: 'ప్రశ్న 1 / 4: మీరు ఖతార్‌లోని NRI (కుటుంబానికి స్పాన్సర్ చేసేవారు) లేదా భారతీయ నివాసియా?',
    q1Options: [
      { label: 'ఖతార్ NRI (కుటుంబం కోసం)', value: 'nri' },
      { label: 'భారతీయ నివాసి', value: 'resident' }
    ],
    q2Prompt: 'ప్రశ్న 2 / 4: మీకు వడ్డీ లేని రుణం ఏ అవసరం కోసం కావాలి?',
    q2Options: [
      { label: 'వైద్యం / అత్యవసరం (0% ఖర్ద్)', value: 'qard' },
      { label: 'విద్య ఫీజు (0% ఖర్ద్)', value: 'education' },
      { label: 'ఇల్లు / భూమి (మురాబహా)', value: 'murabaha' },
      { label: 'వాహనం / EV (ఇజారా)', value: 'ijarah' }
    ],
    q3Prompt: 'ప్రశ్న 3 / 4: మీకు కావలసిన INR మొత్తం మరియు కాలపరిమితిని ఎంచుకోండి:',
    q3Options: [
      { label: '₹1,00,000 • 12 నెలలు', amount: 100000, tenure: 12 },
      { label: '₹3,00,000 • 24 నెలలు', amount: 300000, tenure: 24 },
      { label: '₹5,00,000 • 36 నెలలు', amount: 500000, tenure: 36 },
      { label: '₹15,00,000 • 60 నెలలు', amount: 1500000, tenure: 60 }
    ],
    q4Prompt: 'ప్రశ్న 4 / 4: భారతదేశంలో ఏ నగర కేంద్రం ద్వారా INR చెల్లింపు జరగాలి?',
    q4Options: [
      { label: 'హైదరాబాద్ (తెలంగాణ)', hubCode: 'HYD-LSP-03' },
      { label: 'చెన్నై (తమిళనాడు)', hubCode: 'MAA-LSP-01' },
      { label: 'కొచ్చి (కేరళ)', hubCode: 'COK-LSP-02' },
      { label: 'బెంగళూరు (కర్ణాటక)', hubCode: 'BLR-LSP-04' },
      { label: 'ముంబై / లక్నో', hubCode: 'BOM-LSP-05' }
    ],
    summaryPrefix: 'మీ ఖతార్–భారత్ 0% LSP సిఫార్సు:',
    suggestedTitle: 'త్వరిత ప్రశ్నలు:',
    suggestedQuestions: [
      { label: 'ఖతార్-భారత్ LSP ఎలా పనిచేస్తుంది?', intent: 'lsp' },
      { label: 'ఇది నిజంగా 0% వడ్డీయేనా?', intent: 'zero' },
      { label: 'ఏ KYC పత్రాలు అవసరం?', intent: 'kyc' },
      { label: 'ఖర్ద్ హసన్ vs మురాబహా?', intent: 'qard_vs_murabaha' },
      { label: 'జకాత్ ఎలా లెక్కించాలి?', intent: 'zakat' }
    ],
    answers: {
      lsp: 'ఖతార్-భారత్ LSP ద్వారా దోహాలో QAR నిధులు సమీకరించి, FEMA AD-I ద్వారా RBI నమోదిత భారతీయ NBFC/బ్యాంకుకు పంపి, KFS పత్రంతో నేరుగా భారతీయ ఖాతాకు INR అందిస్తాము.',
      zero: 'అవును! ఖర్ద్ హసన్ రుణాలకు 0.00% వడ్డీ మాత్రమే. ఇల్లు మరియు వాహనాలకు పారదర్శక మురాబహా/ఇజారా ఒప్పందం ఉంటుంది.',
      kyc: 'భారతీయ దరఖాస్తుదారులకు ఆధార్, పాన్ కార్డ్, బ్యాంక్/UPI వివరాలు మరియు ఖతార్ NRI స్పాన్సర్‌కు 11-అంకెల QID అవసరం.',
      qard_vs_murabaha: 'ఖర్ద్ హసన్ అనేది వైద్యం, విద్య కోసం 0% వడ్డీ సహాయ రుణం. మురాబహా అంటే ఆస్తిని కొనుగోలు చేసి స్పష్టమైన వాయిదాలలో ఇచ్చే షరియా ఒప్పందం.',
      zakat: 'నిసాబ్ పరిమితి కంటే ఎక్కువ ఉన్న నికర ఆస్తిపై 2.5% వార్షిక జకాత్ చెల్లించాలి. కాలిక్యులేటర్ పేజీలో INR లో లెక్కించవచ్చు.',
      fallback: 'ఖతార్-భారత్ 0% రుణం, LSP విధానం, KYC పత్రాలు లేదా జకాత్ గురించి అడగండి లేదా "మార్గదర్శక ప్రశ్నలు" ఎంచుకోండి.'
    }
  },

  ur: {
    speechLang: 'ur-IN',
    fallbackSpeechLangs: ['ur-PK', 'ur', 'hi-IN', 'en-IN'],
    title: 'امانہ AI وائس اسسٹنٹ',
    subtitle: 'قطر–بھارت 0% قرض گائیڈ • اردو',
    launcherLabel: 'AI وائس گائیڈ',
    welcome: 'السلام علیکم! میں آپ کا QIB امانہ AI وائس اسسٹنٹ ہوں۔ میں آپ سے 4 آسان سوالات پوچھ کر آپ کے لیے بہترین بلاسود قرض پلان تجویز کروں گا۔',
    modeGuided: 'رہنما سوالات',
    modeChat: 'AI سے پوچھیں',
    speakOn: 'آواز: آن',
    speakOff: 'آواز: آف',
    micListen: 'بولیں',
    micListening: 'سن رہا ہوں...',
    inputPlaceholder: 'اردو میں لکھیں یا بولیں...',
    sendBtn: 'بھیجیں',
    replayAudio: 'سنیں',
    restartInterview: 'دوبارہ شروع کریں',
    applyWithAnswers: 'ان تفصیلات کے ساتھ 0% درخواست دیں',
    q1Prompt: 'سوال 1 / 4: کیا آپ قطر میں مقیم NRI (خاندان کی کفالت کرنے والے) ہیں یا بھارت میں مقیم درخواست گزار ہیں؟',
    q1Options: [
      { label: 'قطر NRI (خاندان کے لیے)', value: 'nri' },
      { label: 'بھارتی مقیم درخواست گزار', value: 'resident' }
    ],
    q2Prompt: 'سوال 2 / 4: آپ کو بلاسود قرض کس مقصد کے لیے درکار ہے؟',
    q2Options: [
      { label: 'علاج / ایمرجنسی (0% قرضِ حسنہ)', value: 'qard' },
      { label: 'تعلیمی فیس (0% قرضِ حسنہ)', value: 'education' },
      { label: 'گھر / زمین (مرابحہ)', value: 'murabaha' },
      { label: 'گاڑی / EV (اجارہ)', value: 'ijarah' }
    ],
    q3Prompt: 'سوال 3 / 4: مطلوبہ INR رقم اور واپسی کی مدت منتخب کریں:',
    q3Options: [
      { label: '₹1,00,000 • 12 ماہ', amount: 100000, tenure: 12 },
      { label: '₹3,00,000 • 24 ماہ', amount: 300000, tenure: 24 },
      { label: '₹5,00,000 • 36 ماہ', amount: 500000, tenure: 36 },
      { label: '₹15,00,000 • 60 ماہ', amount: 1500000, tenure: 60 }
    ],
    q4Prompt: 'سوال 4 / 4: بھارت میں کون سا علاقائی مرکز آپ کی INR ادائیگی سنبھالے گا؟',
    q4Options: [
      { label: 'حیدرآباد (تلنگانہ)', hubCode: 'HYD-LSP-03' },
      { label: 'ممبئی / لکھنؤ (شمال و مغرب)', hubCode: 'BOM-LSP-05' },
      { label: 'چنئی (تمل ناڈو)', hubCode: 'MAA-LSP-01' },
      { label: 'کوچی (کیرالہ)', hubCode: 'COK-LSP-02' },
      { label: 'بنگلورو (کرناٹک)', hubCode: 'BLR-LSP-04' }
    ],
    summaryPrefix: 'آپ کے لیے قطر–بھارت 0% LSP تجویز:',
    suggestedTitle: 'فوری سوالات:',
    suggestedQuestions: [
      { label: 'قطر سے بھارت LSP کیسے کام کرتا ہے؟', intent: 'lsp' },
      { label: 'کیا واقعی 0% سود ہے؟', intent: 'zero' },
      { label: 'کون سے KYC کاغذات درکار ہیں؟', intent: 'kyc' },
      { label: 'قرضِ حسنہ بمقابلہ مرابحہ؟', intent: 'qard_vs_murabaha' },
      { label: 'زکوٰۃ کا حساب کیسے لگائیں؟', intent: 'zakat' }
    ],
    answers: {
      lsp: 'قطر–بھارت LSP کے تحت دوحہ میں QAR سرمایہ مختص ہوتا ہے، FEMA AD-I بینکنگ کے ذریعے RBI رجسٹرڈ بھارتی NBFC/بینک میں منتقل ہو کر KFS کے ساتھ براہِ راست بھارتی کھاتے میں INR دیا جاتا ہے۔',
      zero: 'جی ہاں! قرضِ حسنہ پر 0.00% سود ہے — صرف اصل رقم واپس کرنی ہوتی ہے۔ گھر اور گاڑی کے لیے شفاف مرابحہ/اجارہ معاہدہ ہوتا ہے۔',
      kyc: 'بھارتی صارفین کے لیے آدھار، پین کارڈ اور بینک/UPI تفصیلات درکار ہیں، جبکہ قطر NRI کفیل کے لیے 11 ہندسوں کا QID اور تنخواہ کا ثبوت ضروری ہے۔',
      qard_vs_murabaha: 'قرضِ حسنہ علاج اور تعلیم کے لیے 0% بلاسود نقد قرض ہے، جبکہ مرابحہ میں ادارہ اثاثہ خرید کر طے شدہ اقساط میں شفاف طور پر فراہم کرتا ہے۔',
      zakat: 'نصاب سے زائد خالص اثاثوں پر سالانہ 2.5% زکوٰۃ واجب ہوتی ہے۔ آپ ہمارے کیلکولیٹر صفحہ پر INR میں حساب لگا سکتے ہیں۔',
      fallback: 'آپ قطر–بھارت 0% قرض، LSP طریقہ کار، KYC یا زکوٰۃ کے بارے میں پوچھ سکتے ہیں، یا "رہنما سوالات" کا انتخاب کریں۔'
    }
  },

  kn: {
    speechLang: 'kn-IN',
    fallbackSpeechLangs: ['kn', 'en-IN'],
    title: 'ಅಮಾನಾ AI ಧ್ವನಿ ಸಹಾಯಕ',
    subtitle: 'ಕತಾರ್–ಭಾರತ 0% ಸಾಲ ಮಾರ್ಗದರ್ಶಿ • ಕನ್ನಡ',
    launcherLabel: 'AI ಧ್ವನಿ ಸಹಾಯ',
    welcome: 'ನಮಸ್ಕಾರ / ಅಸ್ಸಲಾಮು ಅಲೈಕುಂ! ನಾನು ನಿಮ್ಮ QIB ಅಮಾನಾ AI ಧ್ವನಿ ಸಹಾಯಕ. 4 ಸರಳ ಪ್ರಶ್ನೆಗಳ ಮೂಲಕ ನಿಮಗೆ ಸೂಕ್ತವಾದ ಬಡ್ಡಿರಹಿತ ಸಾಲವನ್ನು ಸೂಚಿಸುತ್ತೇನೆ.',
    modeGuided: 'ಮಾರ್ಗದರ್ಶಿ ಪ್ರಶ್ನೆಗಳು',
    modeChat: 'AI ಗೆ ಕೇಳಿ',
    speakOn: 'ಧ್ವನಿ: ಆನ್',
    speakOff: 'ಧ್ವನಿ: ಆಫ್',
    micListen: 'ಮಾತನಾಡಿ',
    micListening: 'ಕೇಳುತ್ತಿದೆ...',
    inputPlaceholder: 'ಕನ್ನಡದಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ...',
    sendBtn: 'ಕಳುಹಿಸಿ',
    replayAudio: 'ಕೇಳಿ',
    restartInterview: 'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ',
    applyWithAnswers: 'ಈ ವಿವರಗಳೊಂದಿಗೆ 0% ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
    q1Prompt: 'ಪ್ರಶ್ನೆ 1 / 4: ನೀವು ಕತಾರ್‌ನಲ್ಲಿರುವ NRI (ಕುಟುಂಬವನ್ನು ಪ್ರಾಯೋಜಿಸುವವರು) ಅಥವಾ ಭಾರತೀಯ ನಿವಾಸಿಯೇ?',
    q1Options: [
      { label: 'ಕತಾರ್ NRI (ಕುಟುಂಬಕ್ಕಾಗಿ)', value: 'nri' },
      { label: 'ಭಾರತೀಯ ನಿವಾಸಿ', value: 'resident' }
    ],
    q2Prompt: 'ಪ್ರಶ್ನೆ 2 / 4: ನಿಮಗೆ ಬಡ್ಡಿರಹಿತ ಸಾಲ ಯಾವ ಉದ್ದೇಶಕ್ಕಾಗಿ ಬೇಕು?',
    q2Options: [
      { label: 'ವೈದ್ಯಕೀಯ / ತುರ್ತು (0% ಖರ್ದ್)', value: 'qard' },
      { label: 'ಶಿಕ್ಷಣ ಶುಲ್ಕ (0% ಖರ್ದ್)', value: 'education' },
      { label: 'ಮನೆ / ಭೂಮಿ (ಮುರಾಬಹಾ)', value: 'murabaha' },
      { label: 'ವಾಹನ / EV (ಇಜಾರಾ)', value: 'ijarah' }
    ],
    q3Prompt: 'ಪ್ರಶ್ನೆ 3 / 4: ನಿಮಗೆ ಬೇಕಾದ INR ಮೊತ್ತ ಮತ್ತು ಅವಧಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:',
    q3Options: [
      { label: '₹1,00,000 • 12 ತಿಂಗಳು', amount: 100000, tenure: 12 },
      { label: '₹3,00,000 • 24 ತಿಂಗಳು', amount: 300000, tenure: 24 },
      { label: '₹5,00,000 • 36 ತಿಂಗಳು', amount: 500000, tenure: 36 },
      { label: '₹15,00,000 • 60 ತಿಂಗಳು', amount: 1500000, tenure: 60 }
    ],
    q4Prompt: 'ಪ್ರಶ್ನೆ 4 / 4: ಭಾರತದ ಯಾವ ನಗರ ಕೇಂದ್ರದ ಮೂಲಕ INR ವಿತರಣೆಯಾಗಬೇಕು?',
    q4Options: [
      { label: 'ಬೆಂಗಳೂರು (ಕರ್ನಾಟಕ)', hubCode: 'BLR-LSP-04' },
      { label: 'ಚೆನ್ನೈ (ತಮಿಳುನಾಡು)', hubCode: 'MAA-LSP-01' },
      { label: 'ಕೊಚ್ಚಿ (ಕೇರಳ)', hubCode: 'COK-LSP-02' },
      { label: 'ಹೈದರಾಬಾದ್ (ತೆಲಂಗಾಣ)', hubCode: 'HYD-LSP-03' },
      { label: 'ಮುಂಬೈ / ಲಕ್ನೋ', hubCode: 'BOM-LSP-05' }
    ],
    summaryPrefix: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕತಾರ್–ಭಾರತ 0% LSP ಸಲಹೆ:',
    suggestedTitle: 'ತ್ವರಿತ ಪ್ರಶ್ನೆಗಳು:',
    suggestedQuestions: [
      { label: 'ಕತಾರ್-ಭಾರತ LSP ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?', intent: 'lsp' },
      { label: 'ಇದು ನಿಜವಾಗಿಯೂ 0% ಬಡ್ಡಿಯೇ?', intent: 'zero' },
      { label: 'ಯಾವ KYC ದಾಖಲೆಗಳು ಬೇಕು?', intent: 'kyc' },
      { label: 'ಖರ್ದ್ ಹಸನ್ vs ಮುರಾಬಹಾ?', intent: 'qard_vs_murabaha' },
      { label: 'ಜಕಾತ್ ಲೆಕ್ಕಹಾಕುವುದು ಹೇಗೆ?', intent: 'zakat' }
    ],
    answers: {
      lsp: 'ಕತಾರ್-ಭಾರತ LSP ಮೂಲಕ ದೋಹಾದಿಂದ QAR ನಿಧಿಯು FEMA AD-I ಮೂಲಕ RBI-ನೋಂದಾಯಿತ ಭಾರತೀಯ NBFC/ಬ್ಯಾಂಕ್‌ಗೆ ಬಂದು, KFS ಜೊತೆಗೆ ನೇರವಾಗಿ ಭಾರತೀಯ ಖಾತೆಗೆ INR ವಿತರಿಸಲಾಗುತ್ತದೆ.',
      zero: 'ಹೌದು! ಖರ್ದ್ ಹಸನ್ ಸಾಲಗಳಿಗೆ 0.00% ಬಡ್ಡಿ ಮಾತ್ರ. ಮನೆ ಮತ್ತು ವಾಹನಗಳಿಗೆ ಪಾರದರ್ಶಕ ಮುರಾಬಹಾ/ಇಜಾರಾ ಒಪ್ಪಂದವಿರುತ್ತದೆ.',
      kyc: 'ಭಾರತೀಯರಿಗೆ ಆಧಾರ್, ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಮತ್ತು ಬ್ಯಾಂಕ್/UPI ವಿವರಗಳು ಬೇಕು. ಕತಾರ್ NRI ಪ್ರಾಯೋಜಕರಿಗೆ 11-ಅಂಕಿಯ QID ಮತ್ತು ವೇತನ ಪ್ರಮಾಣ ಬೇಕಾಗುತ್ತದೆ.',
      qard_vs_murabaha: 'ಖರ್ದ್ ಹಸನ್ ವೈದ್ಯಕೀಯ ಮತ್ತು ಶಿಕ್ಷಣಕ್ಕಾಗಿ 0% ಬಡ್ಡಿ ಸಾಲವಾಗಿದೆ. ಮುರಾಬಹಾ ಎಂದರೆ ಆಸ್ತಿಯನ್ನು ಖರೀದಿಸಿ ಪಾರದರ್ಶಕ ಕಂತುಗಳಲ್ಲಿ ನೀಡುವ ಶರಿಯಾ ಒಪ್ಪಂದ.',
      zakat: 'ನಿಸಾಬ್ ಮಿತಿಗಿಂತ ಹೆಚ್ಚಿನ ನಿವ್ವಳ ಆಸ್ತಿಯ ಮೇಲೆ ವಾರ್ಷಿಕ 2.5% ಜಕಾತ್ ಪಾವತಿಸಬೇಕು. ಕ್ಯಾಲ್ಕುಲೇಟರ್ ಪುಟದಲ್ಲಿ INR ನಲ್ಲಿ ಲೆಕ್ಕಹಾಕಬಹುದು.',
      fallback: 'ಕತಾರ್-ಭಾರತ 0% ಸಾಲ, LSP ಪ್ರಕ್ರಿಯೆ, KYC ಅಥವಾ ಜಕಾತ್ ಬಗ್ಗೆ ಕೇಳಿ ಅಥವಾ "ಮಾರ್ಗದರ್ಶಿ ಪ್ರಶ್ನೆಗಳು" ವಿಭಾಗವನ್ನು ಬಳಸಿ.'
    }
  }
};
