import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './locales/en/translation.json';
import ta from './locales/ta/translation.json';
import hi from './locales/hi/translation.json';
import ml from './locales/ml/translation.json';
import te from './locales/te/translation.json';
import ur from './locales/ur/translation.json';
import kn from './locales/kn/translation.json';

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'EN', nativeName: 'English', region: 'All India & Doha', dir: 'ltr' as const },
  { code: 'ta', label: 'தமிழ்', nativeName: 'தமிழ் (Tamil)', region: 'Tamil Nadu & Puducherry', dir: 'ltr' as const },
  { code: 'hi', label: 'हिन्दी', nativeName: 'हिन्दी (Hindi)', region: 'North & Central India', dir: 'ltr' as const },
  { code: 'ml', label: 'മലയാളം', nativeName: 'മലയാളം (Malayalam)', region: 'Kerala & Lakshadweep', dir: 'ltr' as const },
  { code: 'te', label: 'తెలుగు', nativeName: 'తెలుగు (Telugu)', region: 'Telangana & Andhra', dir: 'ltr' as const },
  { code: 'ur', label: 'اردو', nativeName: 'اردو (Urdu)', region: 'Pan-India (RTL)', dir: 'rtl' as const },
  { code: 'kn', label: 'ಕನ್ನಡ', nativeName: 'ಕನ್ನಡ (Kannada)', region: 'Karnataka', dir: 'ltr' as const }
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ta: { translation: ta },
      hi: { translation: hi },
      ml: { translation: ml },
      te: { translation: te },
      ur: { translation: ur },
      kn: { translation: kn }
    },
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

const syncDocumentDirection = (lng: string) => {
  const baseLng = lng?.split('-')[0] || 'en';
  document.documentElement.lang = baseLng;
  document.documentElement.dir = baseLng === 'ur' ? 'rtl' : 'ltr';
};

syncDocumentDirection(i18n.language);
i18n.on('languageChanged', syncDocumentDirection);

export default i18n;
