import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative flex items-center justify-center w-12 h-6 rounded-full transition-colors duration-300 ${
        isDark ? 'bg-slate-700' : 'bg-slate-200'
      } ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      {/* Toggle Background */}
      <motion.div
        className={`absolute w-5 h-5 rounded-full transition-colors duration-300 ${
          isDark ? 'bg-slate-900' : 'bg-white'
        } shadow-lg`}
        animate={{
          x: isDark ? 24 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30
        }}
      />
      
      {/* Sun Icon */}
      <motion.div
        className={`absolute left-1 transition-opacity duration-300 ${
          isDark ? 'opacity-0' : 'opacity-100'
        }`}
        animate={{
          rotate: isDark ? 180 : 0,
          scale: isDark ? 0.8 : 1
        }}
      >
        <SunIcon className="w-4 h-4 text-yellow-500" />
      </motion.div>
      
      {/* Moon Icon */}
      <motion.div
        className={`absolute right-1 transition-opacity duration-300 ${
          isDark ? 'opacity-100' : 'opacity-0'
        }`}
        animate={{
          rotate: isDark ? 0 : -180,
          scale: isDark ? 1 : 0.8
        }}
      >
        <MoonIcon className="w-4 h-4 text-slate-300" />
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;