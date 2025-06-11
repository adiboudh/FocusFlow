
'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type Theme = 'theme-default' | 'theme-day' | 'theme-night';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  availableThemes: { id: Theme; name: string }[];
}

const defaultTheme: Theme = 'theme-default';
const availableThemes: { id: Theme; name: string }[] = [
  { id: 'theme-default', name: 'Default' },
  { id: 'theme-day', name: 'Day' },
  { id: 'theme-night', name: 'Night' },
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [currentThemeState, setCurrentThemeStateInternal] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('focusflow-theme') as Theme | null;
      return storedTheme && availableThemes.some(t => t.id === storedTheme) ? storedTheme : defaultTheme;
    }
    return defaultTheme;
  });

  const applyThemeToDocument = useCallback((themeToApply: Theme) => {
    const root = document.documentElement;
    // Remove all known theme classes before adding the new one
    availableThemes.forEach(t => root.classList.remove(t.id));
    root.classList.add(themeToApply);
  }, []);

  useEffect(() => {
    applyThemeToDocument(currentThemeState);
  }, [currentThemeState, applyThemeToDocument]);

  const setTheme = (newTheme: Theme) => {
    if (availableThemes.some(t => t.id === newTheme)) {
      localStorage.setItem('focusflow-theme', newTheme);
      setCurrentThemeStateInternal(newTheme);
    } else {
      console.warn(`Attempted to set an invalid theme: ${newTheme}`);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme: currentThemeState, setTheme, availableThemes }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
