import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const LoadingSpinner = ({ 
  size = 'md', 
  color = 'primary',
  className = '',
  text = '',
  fullScreen = false 
}) => {
  const { isDark, colors } = useTheme();

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };

  const getColor = () => {
    switch (color) {
      case 'primary':
        return colors.primary;
      case 'secondary':
        return colors.secondary;
      case 'accent':
        return colors.accent;
      case 'white':
        return '#FFFFFF';
      default:
        return colors.primary;
    }
  };

  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const dotVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.1, 1],
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const SpinnerContent = () => (
    <div className={`flex flex-col items-center justify-center gap-4 ${className}`}>
      {/* Main Spinner */}
      <div className="relative">
        <motion.div
          className={`${sizeClasses[size]} border-4 border-transparent rounded-full`}
          style={{
            borderTopColor: getColor(),
            borderRightColor: getColor() + '40',
          }}
          variants={spinnerVariants}
          animate="animate"
        />
        
        {/* Inner spinning ring */}
        <motion.div
          className={`absolute inset-2 border-2 border-transparent rounded-full`}
          style={{
            borderBottomColor: getColor(),
            borderLeftColor: getColor() + '60',
          }}
          variants={spinnerVariants}
          animate="animate"
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Animated dots */}
      <div className="flex gap-1">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: getColor() }}
            variants={dotVariants}
            animate="animate"
            transition={{ delay: index * 0.2 }}
          />
        ))}
      </div>

      {/* Loading text */}
      {text && (
        <motion.p
          className={`text-sm font-medium ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
          variants={pulseVariants}
          animate="animate"
        >
          {text}
        </motion.p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <motion.div
        className={`fixed inset-0 z-50 flex items-center justify-center ${
          isDark ? 'bg-slate-900/80' : 'bg-white/80'
        } backdrop-blur-sm`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className={`p-8 rounded-2xl ${
            isDark ? 'bg-slate-800/90' : 'bg-white/90'
          } backdrop-blur-md shadow-2xl border ${
            isDark ? 'border-slate-700' : 'border-slate-200'
          }`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <SpinnerContent />
        </motion.div>
      </motion.div>
    );
  }

  return <SpinnerContent />;
};

export default LoadingSpinner;