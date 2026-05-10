import { useTranslation } from 'react-i18next';

export const useAppTranslation = () => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'ta' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const isTamil = i18n.language === 'ta';

  return {
    t,
    i18n,
    toggleLanguage,
    isTamil,
    currentLanguage: i18n.language,
  };
};
