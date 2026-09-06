import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import en from './en';
import hi from './hi';

const languages = { en, hi };
const LanguageContext = createContext(null);

/**
 * LanguageProvider — wraps the app and provides language switching.
 * Stores preference in localStorage so it persists across sessions.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('dhaan-lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const toggleLanguage = useCallback(() => {
    setLang(prev => {
      const next = prev === 'en' ? 'hi' : 'en';
      try { localStorage.setItem('dhaan-lang', next); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const setLanguage = useCallback((code) => {
    if (languages[code]) {
      setLang(code);
      try { localStorage.setItem('dhaan-lang', code); } catch { /* ignore */ }
    }
  }, []);

  const t = useMemo(() => languages[lang] || en, [lang]);

  const value = useMemo(() => ({
    lang,
    t,
    toggleLanguage,
    setLanguage,
    isHindi: lang === 'hi',
  }), [lang, t, toggleLanguage, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * useLanguage — hook to access translations and language controls.
 *
 * Usage:
 *   const { t, lang, toggleLanguage, isHindi } = useLanguage();
 *   <h1>{t.dashboard.welcome.replace('{name}', user.name)}</h1>
 *   <button onClick={toggleLanguage}>{t.common.language}</button>
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
