import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NotificationCenter from './NotificationCenter';

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);
  const [hasNewNotification, setHasNewNotification] = useState(false);

  useEffect(() => {
    // Simulate new notifications
    const interval = setInterval(() => {
      setHasNewNotification(true);
      setUnreadCount(prev => prev + 1);
      
      // Reset animation after 2 seconds
      setTimeout(() => setHasNewNotification(false), 2000);
    }, 45000); // Every 45 seconds

    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setIsOpen(true);
    setHasNewNotification(false);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleClick}
        className="relative p-2 text-gray-400 hover:text-white transition-colors duration-200"
        animate={hasNewNotification ? { 
          rotate: [0, -10, 10, -10, 10, 0],
          scale: [1, 1.1, 1]
        } : {}}
        transition={{ duration: 0.6 }}
      >
        {/* Bell Icon */}
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
          />
        </svg>

        {/* Unread Count Badge */}
        {unreadCount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-medium"
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </motion.span>
        )}

        {/* Pulse Animation for New Notifications */}
        {hasNewNotification && (
          <motion.div
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 1, repeat: Infinity }}
            className="absolute inset-0 bg-red-500 rounded-full"
          />
        )}
      </motion.button>

      {/* Notification Center Modal */}
      <NotificationCenter 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};

export default NotificationBell;