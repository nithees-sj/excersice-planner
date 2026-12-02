import { createContext, useContext } from 'react';

export const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  isTamil: false,
  pick: (en) => en,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

