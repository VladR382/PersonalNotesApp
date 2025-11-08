import React, { createContext, useContext, useReducer, useEffect } from 'react';

const LanguageContext = createContext();

const languageReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return {
        ...state,
        language: action.payload,
      };
    default:
      return state;
  }
};

export const LanguageProvider = ({ children }) => {
  const [state, dispatch] = useReducer(languageReducer, {
    language: localStorage.getItem('language') || 'id',
  });

  useEffect(() => {
    localStorage.setItem('language', state.language);
  }, [state.language]);

  const toggleLanguage = () => {
    const newLanguage = state.language === 'id' ? 'en' : 'id';
    dispatch({ type: 'SET_LANGUAGE', payload: newLanguage });
  };

  const setLanguage = (language) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
  };

  const value = {
    language: state.language,
    toggleLanguage,
    setLanguage,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};