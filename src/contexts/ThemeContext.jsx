import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Save theme preference to localStorage
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Update document class for Tailwind dark mode
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const theme = {
    isDark,
    toggleTheme,
    colors: {
      primary: isDark ? '#3B82F6' : '#2563EB',
      secondary: isDark ? '#10B981' : '#059669',
      accent: isDark ? '#F59E0B' : '#D97706',
      background: isDark ? '#0F172A' : '#FFFFFF',
      surface: isDark ? '#1E293B' : '#F8FAFC',
      text: {
        primary: isDark ? '#F1F5F9' : '#0F172A',
        secondary: isDark ? '#CBD5E1' : '#64748B',
        muted: isDark ? '#94A3B8' : '#94A3B8'
      },
      border: isDark ? '#334155' : '#E2E8F0',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6'
    },
    gradients: {
      primary: isDark 
        ? 'bg-gradient-to-r from-blue-600 to-purple-600' 
        : 'bg-gradient-to-r from-blue-500 to-purple-500',
      secondary: isDark
        ? 'bg-gradient-to-r from-emerald-600 to-teal-600'
        : 'bg-gradient-to-r from-emerald-500 to-teal-500',
      accent: isDark
        ? 'bg-gradient-to-r from-orange-600 to-red-600'
        : 'bg-gradient-to-r from-orange-500 to-red-500',
      background: isDark
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
        : 'bg-gradient-to-br from-slate-50 via-white to-slate-100'
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};