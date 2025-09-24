import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TouchOptimizedCard = ({ 
  children, 
  className = '', 
  onTap, 
  onLongPress,
  swipeActions = null,
  expandable = false,
  title,
  subtitle,
  icon
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState(null);

  const handleTouchStart = () => {
    setIsPressed(true);
    
    if (onLongPress) {
      const timer = setTimeout(() => {
        onLongPress();
        setIsPressed(false);
      }, 500); // 500ms for long press
      
      setLongPressTimer(timer);
    }
  };

  const handleTouchEnd = () => {
    setIsPressed(false);
    
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleTap = () => {
    if (onTap) {
      onTap();
    }
    
    if (expandable) {
      setIsExpanded(!isExpanded);
    }
  };

  const cardVariants = {
    initial: { scale: 1 },
    pressed: { scale: 0.98 },
    hover: { scale: 1.02 }
  };

  const contentVariants = {
    collapsed: { height: 'auto', opacity: 1 },
    expanded: { height: 'auto', opacity: 1 }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate={isPressed ? 'pressed' : 'initial'}
      whileHover="hover"
      whileTap="pressed"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleTap}
      className={`
        bg-gradient-to-br from-gray-800/50 to-gray-900/50 
        backdrop-blur-sm border border-gray-700/50 
        rounded-xl p-4 md:p-6 
        cursor-pointer select-none
        transition-all duration-200
        hover:border-gray-600/50 hover:shadow-lg hover:shadow-cyan-500/10
        active:border-cyan-500/30
        ${isPressed ? 'shadow-inner' : 'shadow-lg'}
        ${className}
      `}
    >
      {/* Header */}
      {(title || subtitle || icon) && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            {icon && (
              <div className="text-2xl text-cyan-400">
                {icon}
              </div>
            )}
            <div>
              {title && (
                <h3 className="text-lg font-semibold text-white">{title}</h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-400">{subtitle}</p>
              )}
            </div>
          </div>
          
          {expandable && (
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-gray-400"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          )}
        </div>
      )}

      {/* Content */}
      <motion.div
        variants={contentVariants}
        initial="collapsed"
        animate={isExpanded ? 'expanded' : 'collapsed'}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>

      {/* Swipe Actions */}
      {swipeActions && (
        <div className="flex justify-end space-x-2 mt-4 pt-4 border-t border-gray-700/50">
          {swipeActions.map((action, index) => (
            <motion.button
              key={index}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                action.onAction();
              }}
              className={`
                px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-200
                ${action.variant === 'danger' 
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30' 
                  : action.variant === 'success'
                  ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30 border border-green-500/30'
                  : 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 border border-cyan-500/30'
                }
              `}
            >
              {action.icon && <span className="mr-2">{action.icon}</span>}
              {action.label}
            </motion.button>
          ))}
        </div>
      )}

      {/* Touch Feedback Indicator */}
      {isPressed && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          exit={{ scale: 0, opacity: 0 }}
          className="absolute inset-0 bg-cyan-400 rounded-xl pointer-events-none"
        />
      )}
    </motion.div>
  );
};

export default TouchOptimizedCard;