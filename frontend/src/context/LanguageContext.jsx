import { createContext, useContext, useState, useEffect } from 'react';
import te from '../translations/te';
import en from '../translations/en';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'Telugu';
  });

  const translations = language === 'Telugu' ? te : en;

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key) => translations[key] || key;

  const value = {
    language,
    setLanguage,
    t,
    isTelugu: language === 'Telugu'
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};