import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ResponsiveGrid = ({ children, className = '', minItemWidth = 300, gap = 4 }) => {
  const [columns, setColumns] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      const isMobileView = width < 768;
      setIsMobile(isMobileView);

      if (isMobileView) {
        setColumns(1);
      } else if (width < 1024) {
        setColumns(2);
      } else if (width < 1366) {
        setColumns(3);
      } else if (width < 1920) {
        setColumns(4);
      } else {
        setColumns(5);
      }
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const getGridClass = () => {
    if (isMobile) {
      return 'grid grid-cols-1 gap-4';
    }
    
    const gapClass = `gap-${gap} lg:gap-6 xl:gap-8`;
    return `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 ${gapClass}`;
  };

  return (
    <motion.div
      layout
      className={`${getGridClass()} ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          layout
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className={isMobile ? 'w-full' : ''}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ResponsiveGrid;