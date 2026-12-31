import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const PortalContext = createContext(null);

const FONT_SCALES = {
  sm: 0.9,
  md: 1,
  lg: 1.125,
};

export function PortalProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('pmfby_lang') || 'en';
    } catch {
      return 'en';
    }
  });

  const [fontSize, setFontSize] = useState(() => {
    try {
      return localStorage.getItem('pmfby_font') || 'md';
    } catch {
      return 'md';
    }
  });

  const [highContrast, setHighContrast] = useState(() => {
    try {
      return localStorage.getItem('pmfby_contrast') === 'true';
    } catch {
      return false;
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);

  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem('dhaan_favorites_v1');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = useCallback((id) => {
    if (!id) return;
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('dhaan_favorites_v1', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites]);

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
    try {
      localStorage.setItem('pmfby_lang', language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  useEffect(() => {
    const scale = FONT_SCALES[fontSize] || 1;
    document.documentElement.style.setProperty('--portal-scale', String(scale));
    try {
      localStorage.setItem('pmfby_font', fontSize);
    } catch {
      // ignore storage errors
    }
  }, [fontSize]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
    try {
      localStorage.setItem('pmfby_contrast', String(highContrast));
    } catch {
      // ignore storage errors
    }
  }, [highContrast]);

  // Global keyboard shortcut for search (Ctrl+K or /) and Escape
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [searchOpen]);

  const t = useCallback(
    (entry) => {
      if (typeof entry === 'string') return entry;
      if (!entry) return '';
      return entry[language] || entry.en || '';
    },
    [language]
  );

  return (
    <PortalContext.Provider
      value={{
        language,
        setLanguage,
        fontSize,
        setFontSize,
        highContrast,
        setHighContrast,
        searchOpen,
        setSearchOpen,
        favorites,
        toggleFavorite,
        isFavorite,
        t,
      }}
    >
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used inside PortalProvider');
  }
  return ctx;
}
