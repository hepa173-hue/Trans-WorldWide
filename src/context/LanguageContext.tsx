import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';
import { safeGetStorageItem, safeSetStorageItem } from '../utils/storage';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'ca',
  setLanguage: () => {},
});

const STORAGE_KEY = 'tw_language';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = safeGetStorageItem(STORAGE_KEY);
    if (saved === 'ca' || saved === 'es' || saved === 'en') {
      return saved;
    }
    return 'ca';
  });

  useEffect(() => {
    safeSetStorageItem(STORAGE_KEY, language);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
