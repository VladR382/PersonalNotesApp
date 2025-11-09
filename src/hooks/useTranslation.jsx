import { useContext } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../utils/translations';

const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key, params = {}) => {
    const translation = translations[language] && translations[language][key] 
      ? translations[language][key] 
      : key; 

    let translated = translation;
    Object.keys(params).forEach(param => {
      translated = translated.replace(`{${param}}`, params[param]);
    });

    return translated;
  };

  return { t, currentLanguage: language };
};

export default useTranslation;