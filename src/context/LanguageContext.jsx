import { useCallback, useEffect, useState } from 'react';
import { LanguageContext } from './useLanguage';

const LANG_STORAGE_KEY = 'amma_exercise_lang_v1';

function readStoredLang() {
  try {
    const val = window.localStorage.getItem(LANG_STORAGE_KEY);
    return val === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => readStoredLang());

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';
  }, [lang]);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang === 'ta' ? 'ta' : 'en');
  }, []);

  const pick = useCallback(
    (enText, taText) => (lang === 'ta' && taText ? taText : enText),
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        isTamil: lang === 'ta',
        pick,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
