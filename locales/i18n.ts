import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import { I18nManager } from 'react-native';

import en from './en.json';
import ar from './ar.json';

const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

// Default language is English as requested
const defaultLanguage = 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: defaultLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // react already safes from xss
    },
  });

export const toggleLanguage = async (lang: 'en' | 'ar') => {
  await i18n.changeLanguage(lang);
  const isRTL = lang === 'ar';
  
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
    // Note: requires app reload to take effect fully in Expo, which we might handle later
  }
};

export default i18n;
