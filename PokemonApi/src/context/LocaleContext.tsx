import React from 'react';

interface LocaleContextType {
  language: string;
  setLanguage: (language: string) => void;
}

const LocaleContext = React.createContext<LocaleContextType | null>(null);

export const LocaleProvider = LocaleContext.Provider;

export const useLocale = () => {
  const locale = React.useContext(LocaleContext);

  if (locale === null) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }

  return locale;
};