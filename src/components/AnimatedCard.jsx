import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const AnimatedCard = ({ 
  children, 
  className = '', 
  hoverScale = 1.02,
  hoverY = -4,
  clickScale = 0.98,
  onClick,
  delay = 0,
  ...props 
}) => {
  const { isDark } = useTheme();

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    hover: {
      scale: hoverScale,
      y: hoverY,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    tap: {
      scale: clickScale,
      transition: {
        duration: 0.1
      }
    }
  };

  const shadowVariants = {
    rest: {
      boxShadow: isDark 
        ? '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)'
        : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
    },
    hover: {
      boxShadow: isDark
        ? '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)'
        : '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
    }
  };

  return (
    <motion.div
      className={`
        rounded-xl backdrop-blur-sm border transition-all duration-300
        ${isDark 
          ? 'bg-slate-800/50 border-slate-700/50 hover:border-slate-600/50' 
          : 'bg-white/70 border-slate-200/50 hover:border-slate-300/50'
        }
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap={onClick ? "tap" : undefined}
      onClick={onClick}
      {...props}
    >
      <motion.div
        className="w-full h-full"
        variants={shadowVariants}
        initial="rest"
        whileHover="hover"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default AnimatedCard;