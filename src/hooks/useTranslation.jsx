import { useContext } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../utils/translations';

const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key, params = {}) => {
    // Get the translation for the current language
    const translation = translations[language] && translations[language][key] 
      ? translations[language][key] 
      : key; // fallback to the key if no translation exists

    // Replace parameters in the translation
    let translated = translation;
    Object.keys(params).forEach(param => {
      translated = translated.replace(`{${param}}`, params[param]);
    });

    return translated;
  };

  return { t, currentLanguage: language };
};

export default useTranslation;