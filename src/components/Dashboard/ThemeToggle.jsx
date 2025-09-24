import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const [theme, setTheme] = useState('system');
  const [isDark, setIsDark] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Theme options
  const themeOptions = [
    {
      id: 'light',
      name: 'Light',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      id: 'dark',
      name: 'Dark',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      )
    },
    {
      id: 'system',
      name: 'System',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  // Get system preference
  const getSystemPreference = () => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  // Apply theme to document
  const applyTheme = (themeMode, systemDark = false) => {
    const root = document.documentElement;
    
    // Remove existing theme classes
    root.classList.remove('light', 'dark');
    
    // Determine if dark mode should be applied
    let shouldBeDark = false;
    if (themeMode === 'dark') {
      shouldBeDark = true;
    } else if (themeMode === 'system') {
      shouldBeDark = systemDark;
    }
    
    // Apply theme class with smooth transition
    root.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    
    if (shouldBeDark) {
      root.classList.add('dark');
      // Update CSS custom properties for dark theme
      root.style.setProperty('--bg-primary', '#0f172a');
      root.style.setProperty('--bg-secondary', '#1e293b');
      root.style.setProperty('--text-primary', '#f8fafc');
      root.style.setProperty('--text-secondary', '#cbd5e1');
      root.style.setProperty('--border-color', '#334155');
    } else {
      root.classList.add('light');
      // Update CSS custom properties for light theme
      root.style.setProperty('--bg-primary', '#ffffff');
      root.style.setProperty('--bg-secondary', '#f8fafc');
      root.style.setProperty('--text-primary', '#0f172a');
      root.style.setProperty('--text-secondary', '#475569');
      root.style.setProperty('--border-color', '#e2e8f0');
    }
    
    setIsDark(shouldBeDark);
    
    // Remove transition after animation completes
    setTimeout(() => {
      root.style.transition = '';
    }, 300);
  };

  // Initialize theme on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'system';
    const systemDark = getSystemPreference();
    
    setTheme(savedTheme);
    applyTheme(savedTheme, systemDark);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e) => {
      if (theme === 'system') {
        applyTheme('system', e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [theme]);

  // Handle theme change
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    
    const systemDark = getSystemPreference();
    applyTheme(newTheme, systemDark);
    
    setIsDropdownOpen(false);
  };

  // Get current theme icon
  const getCurrentThemeIcon = () => {
    if (theme === 'system') {
      return isDark ? themeOptions[1].icon : themeOptions[0].icon;
    }
    return themeOptions.find(option => option.id === theme)?.icon || themeOptions[0].icon;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.theme-toggle')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative theme-toggle">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="p-2 text-gray-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-gray-700/50"
        title={`Current theme: ${theme === 'system' ? `System (${isDark ? 'Dark' : 'Light'})` : theme}`}
      >
        <motion.div
          key={theme + isDark}
          initial={{ rotate: -180, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {getCurrentThemeIcon()}
        </motion.div>
      </motion.button>

      {/* Theme Dropdown */}
      {isDropdownOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
        >
          <div className="px-3 py-2 border-b border-gray-200 dark:border-gray-700">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              Theme Settings
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Choose your preferred theme
            </p>
          </div>

          <div className="py-1">
            {themeOptions.map((option) => (
              <motion.button
                key={option.id}
                whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                onClick={() => handleThemeChange(option.id)}
                className={`w-full flex items-center px-3 py-2 text-sm transition-colors ${
                  theme === option.id
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                    : 'text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span className="mr-3">{option.icon}</span>
                <span className="flex-1 text-left">{option.name}</span>
                {theme === option.id && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-blue-600 dark:text-blue-400"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </motion.span>
                )}
              </motion.button>
            ))}
          </div>

          <div className="px-3 py-2 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">
                System: {getSystemPreference() ? 'Dark' : 'Light'}
              </span>
              <div className={`w-2 h-2 rounded-full ${getSystemPreference() ? 'bg-gray-600' : 'bg-yellow-400'}`} />
            </div>
          </div>
        </motion.div>
      )}

      {/* Theme transition overlay */}
      <motion.div
        initial={false}
        animate={{
          opacity: 0,
          scale: 20,
        }}
        transition={{
          duration: 0.6,
          ease: "easeInOut"
        }}
        className="fixed inset-0 pointer-events-none z-40"
        style={{
          background: isDark 
            ? 'radial-gradient(circle, #0f172a 0%, transparent 70%)'
            : 'radial-gradient(circle, #ffffff 0%, transparent 70%)',
          transformOrigin: 'center'
        }}
      />
    </div>
  );
};

export default ThemeToggle;