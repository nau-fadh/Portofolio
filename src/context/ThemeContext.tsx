'use client';

import React, { createContext, useContext, useEffect } from 'react';

export type Theme = 'light';

interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme: Theme = 'light';

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('ocean', 'dark-mode');
    root.classList.add('light');
    try {
      localStorage.setItem('theme', 'light');
    } catch {}
  }, []);

  const setTheme = () => {
    document.documentElement.classList.remove('ocean', 'dark-mode');
    document.documentElement.classList.add('light');
  };

  const toggleTheme = () => {
    setTheme();
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};