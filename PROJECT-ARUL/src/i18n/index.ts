import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import en from './translations/en.json';
import ta from './translations/ta.json';
import { SettingsRepo } from '../database/repository/SettingsRepo';

const resources = {
  en: { translation: en },
  ta: { translation: ta },
};

export const initI18n = async () => {
  // Try to load persisted language
  let savedLang = await SettingsRepo.get('language');
  
  // Fallback to system locale
  if (!savedLang) {
    const locale = Localization.getLocales()[0].languageCode;
    savedLang = (locale === 'ta' || locale === 'en') ? locale : 'en';
  }

  await i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: savedLang,
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      }
    });
};

// Listener to persist language changes
i18n.on('languageChanged', (lng) => {
  SettingsRepo.set('language', lng);
});

export default i18n;
