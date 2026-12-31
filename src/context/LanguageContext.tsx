
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LangCode, translateText } from '../services/translateService';

interface LanguageContextType {
  language: LangCode;
  setLanguage: (lang: LangCode) => Promise<void>;
  t: (englishText: string) => Promise<string>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
const STORAGE_KEY = '@karyatrack_lang';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLangState] = useState<LangCode>('en');

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved) setLangState(saved as LangCode);
    });
  }, []);

  const setLanguage = async (lang: LangCode) => {
    setLangState(lang);
    await AsyncStorage.setItem(STORAGE_KEY, lang);
  };

  const t = async (englishText: string) => translateText(englishText, language);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
};
