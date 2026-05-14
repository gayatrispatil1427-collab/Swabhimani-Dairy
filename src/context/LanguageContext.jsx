import React, { createContext, useState, useContext, useEffect } from 'react';
import en from '../locales/en.json';
import mr from '../locales/mr.json';

const LanguageContext = createContext();

const translations = {
  EN: en,
  MR: mr
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('site_language');
    return (saved === 'EN' || saved === 'MR') ? saved : 'EN';
  });

  useEffect(() => {
    localStorage.setItem('site_language', language);
  }, [language]);

  const t = (key) => {
    if (!key) return '';
    
    // Support nested keys like 'admin.welcome'
    const keys = key.split('.');
    let value = translations[language];
    
    for (const k of keys) {
      if (value && value[k]) {
        value = value[k];
      } else {
        // Fallback to English if key missing in MR
        let fallback = translations['EN'];
        for (const fk of keys) {
          if (fallback && fallback[fk]) {
            fallback = fallback[fk];
          } else {
            return key; // Return the key itself if not found anywhere
          }
        }
        return fallback;
      }
    }
    
    return value;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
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
