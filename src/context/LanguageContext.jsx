import React, { createContext, useContext, useState, useEffect } from 'react';
import { CONFIG } from '../data/config';
import { CONFIG_TELUGU } from '../data/configTelugu';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('rakhi_lang') || 'en';
  });

  const setLanguage = (lang) => {
    setLanguageState(lang);
    localStorage.setItem('rakhi_lang', lang);
  };

  const toggleLanguage = () => {
    const nextLang = language === 'en' ? 'te' : 'en';
    setLanguage(nextLang);
  };

  const activeConfig = language === 'te' ? CONFIG_TELUGU : CONFIG;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, config: activeConfig }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return { language: 'en', setLanguage: () => {}, toggleLanguage: () => {}, config: CONFIG };
  }
  return context;
}
