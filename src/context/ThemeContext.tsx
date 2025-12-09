'use client';

import React, { createContext, useContext } from 'react';
import { getTheme, ThemeColors, siteConfig } from '@/config/theme';

interface ThemeContextType {
  theme: ThemeColors;
  siteConfig: typeof siteConfig;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = getTheme();

  return (
    <ThemeContext.Provider value={{ theme, siteConfig }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
