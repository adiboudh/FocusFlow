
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
  // Always initialize with the default theme on the server and for the first client render
  const [currentThemeState, setCurrentThemeStateInternal] = useState<Theme>(defaultTheme);

  // This effect runs only on the client, after hydration
  useEffect(() => {
    const storedTheme = localStorage.getItem('focusflow-theme') as Theme | null;
    if (storedTheme && availableThemes.some(t => t.id === storedTheme)) {
      setCurrentThemeStateInternal(storedTheme);
    }
  }, []);

  const setTheme = useCallback((newTheme: Theme) => {
    if (availableThemes.some(t => t.id === newTheme)) {
      localStorage.setItem('focusflow-theme', newTheme);
      setCurrentThemeStateInternal(newTheme);
    } else {
      console.warn(`Attempted to set an invalid theme: ${newTheme}`);
    }
  }, []);

  // This effect applies the theme class to the document whenever the state changes.
  useEffect(() => {
    const root = document.documentElement;
    availableThemes.forEach(t => root.classList.remove(t.id));
    root.classList.add(currentThemeState);
  }, [currentThemeState]);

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
