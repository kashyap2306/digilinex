import React from 'react';
import { motion } from 'framer-motion';

const SummaryCard = ({ 
  title, 
  value, 
  change, 
  changeType = 'positive', 
  icon, 
  color = 'cyan',
  subtitle,
  loading = false 
}) => {
  // Color schemes for different card types
  const colorSchemes = {
    cyan: {
      gradient: 'from-cyan-500 to-blue-500',
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/30',
      text: 'text-cyan-400',
      glow: 'shadow-cyan-500/20'
    },
    purple: {
      gradient: 'from-purple-500 to-pink-500',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/30',
      text: 'text-purple-400',
      glow: 'shadow-purple-500/20'
    },
    green: {
      gradient: 'from-green-500 to-emerald-500',
      bg: 'bg-green-500/10',
      border: 'border-green-500/30',
      text: 'text-green-400',
      glow: 'shadow-green-500/20'
    },
    orange: {
      gradient: 'from-orange-500 to-red-500',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/30',
      text: 'text-orange-400',
      glow: 'shadow-orange-500/20'
    },
    yellow: {
      gradient: 'from-yellow-500 to-amber-500',
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/30',
      text: 'text-yellow-400',
      glow: 'shadow-yellow-500/20'
    }
  };

  const scheme = colorSchemes[color] || colorSchemes.cyan;

  // Format large numbers
  const formatValue = (val) => {
    if (typeof val !== 'number') return val;
    
    if (val >= 1000000) {
      return (val / 1000000).toFixed(1) + 'M';
    } else if (val >= 1000) {
      return (val / 1000).toFixed(1) + 'K';
    }
    return val.toLocaleString();
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-gray-700 animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="h-4 bg-gray-700 rounded w-24"></div>
          <div className="h-8 w-8 bg-gray-700 rounded-lg"></div>
        </div>
        <div className="h-8 bg-gray-700 rounded w-32 mb-2"></div>
        <div className="h-3 bg-gray-700 rounded w-20"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`bg-gray-800/50 backdrop-blur-md rounded-2xl p-4 sm:p-6 border ${scheme.border} hover:${scheme.glow} hover:shadow-lg transition-all duration-300 cursor-pointer group`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <h3 className="text-xs sm:text-sm font-medium text-gray-400 uppercase tracking-wide">
          {title}
        </h3>
        
        {/* Icon */}
        <div className={`p-1.5 sm:p-2 rounded-xl ${scheme.bg} group-hover:scale-110 transition-transform duration-300`}>
          {icon ? (
            <div className={`w-5 h-5 sm:w-6 sm:h-6 ${scheme.text}`}>
              {icon}
            </div>
          ) : (
            <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r ${scheme.gradient}`}></div>
          )}
        </div>
      </div>

      {/* Value */}
      <div className="mb-2">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl sm:text-3xl font-bold text-white mb-1"
        >
          {formatValue(value)}
        </motion.div>
        
        {subtitle && (
          <div className="text-sm text-gray-400">
            {subtitle}
          </div>
        )}
      </div>

      {/* Change indicator */}
      {change !== undefined && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center space-x-1"
        >
          {/* Arrow icon */}
          <div className={`${
            changeType === 'positive' ? 'text-green-400' : 
            changeType === 'negative' ? 'text-red-400' : 
            'text-gray-400'
          }`}>
            {changeType === 'positive' && (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            )}
            {changeType === 'negative' && (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
            {changeType === 'neutral' && (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            )}
          </div>
          
          <span className={`text-sm font-medium ${
            changeType === 'positive' ? 'text-green-400' : 
            changeType === 'negative' ? 'text-red-400' : 
            'text-gray-400'
          }`}>
            {typeof change === 'number' ? `${change > 0 ? '+' : ''}${change}%` : change}
          </span>
          
          <span className="text-xs text-gray-500">vs last period</span>
        </motion.div>
      )}

      {/* Glow effect on hover */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${scheme.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
    </motion.div>
  );
};

export default SummaryCard;