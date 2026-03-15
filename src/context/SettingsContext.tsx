import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'th' | 'en';
export type ViewMode = 'single' | 'dual';

interface SettingsContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('th');
  const [viewMode, setViewMode] = useState<ViewMode>('dual');

  useEffect(() => {
    const savedLang = localStorage.getItem('app_language') as Language;
    const savedMode = localStorage.getItem('app_viewMode') as ViewMode;
    if (savedLang) setLanguage(savedLang);
    if (savedMode) setViewMode(savedMode);
  }, []);

  useEffect(() => {
    localStorage.setItem('app_language', language);
    localStorage.setItem('app_viewMode', viewMode);
  }, [language, viewMode]);

  return (
    <SettingsContext.Provider value={{ language, setLanguage, viewMode, setViewMode }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
};
