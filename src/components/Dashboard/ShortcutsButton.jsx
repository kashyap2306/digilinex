import React from 'react';
import { motion } from 'framer-motion';
import { Squares2X2Icon } from '@heroicons/react/24/outline';

const ShortcutsButton = ({ onClick, isActive }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative p-2 rounded-lg transition-all duration-200 ${
        isActive
          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
      }`}
      title="Quick Shortcuts (Alt + S)"
    >
      <Squares2X2Icon className="w-5 h-5" />
      
      {/* Active indicator */}
      {isActive && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"
        />
      )}
      
      {/* Keyboard shortcut hint */}
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 dark:bg-gray-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
        Alt + S
      </div>
    </motion.button>
  );
};

export default ShortcutsButton;