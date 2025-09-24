import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedButton = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  ...props
}) => {
  const { isDark, gradients } = useTheme();

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl'
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return `${gradients.primary} text-white shadow-lg`;
      case 'secondary':
        return `${gradients.secondary} text-white shadow-lg`;
      case 'accent':
        return `${gradients.accent} text-white shadow-lg`;
      case 'outline':
        return isDark
          ? 'border-2 border-slate-600 text-slate-300 hover:bg-slate-700'
          : 'border-2 border-slate-300 text-slate-700 hover:bg-slate-50';
      case 'ghost':
        return isDark
          ? 'text-slate-300 hover:bg-slate-800'
          : 'text-slate-700 hover:bg-slate-100';
      case 'danger':
        return 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg';
      case 'success':
        return 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg';
      default:
        return `${gradients.primary} text-white shadow-lg`;
    }
  };

  const buttonVariants = {
    rest: { 
      scale: 1,
      boxShadow: variant.includes('gradient') || variant === 'primary' || variant === 'secondary' || variant === 'accent'
        ? '0 4px 14px 0 rgba(0, 0, 0, 0.1)'
        : '0 2px 4px 0 rgba(0, 0, 0, 0.1)'
    },
    hover: { 
      scale: disabled ? 1 : 1.02,
      boxShadow: disabled 
        ? '0 2px 4px 0 rgba(0, 0, 0, 0.1)'
        : '0 8px 25px 0 rgba(0, 0, 0, 0.15)',
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: { 
      scale: disabled ? 1 : 0.98,
      transition: {
        duration: 0.1
      }
    }
  };

  const rippleVariants = {
    start: {
      scale: 0,
      opacity: 1
    },
    end: {
      scale: 4,
      opacity: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.button
      className={`
        relative overflow-hidden rounded-lg font-medium transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
        ${sizeClasses[size]}
        ${getVariantClasses()}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      variants={buttonVariants}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
      {...props}
    >
      {/* Ripple Effect */}
      <motion.span
        className="absolute inset-0 bg-white/20 rounded-full"
        variants={rippleVariants}
        initial="start"
        animate="start"
        whileTap="end"
      />
      
      {/* Button Content */}
      <span className="relative flex items-center justify-center gap-2">
        {loading && (
          <motion.div
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        )}
        {children}
      </span>
      
      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      />
    </motion.button>
  );
};

export default AnimatedButton;