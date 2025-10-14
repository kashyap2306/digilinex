import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SignupSuccess = ({ duration = 2500, onComplete }) => {
  useEffect(() => {
    const id = setTimeout(() => {
      if (typeof onComplete === 'function') onComplete();
    }, duration);
    return () => clearTimeout(id);
  }, [duration, onComplete]);

  const overlayVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const circleVariants = {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.98, opacity: 0 }
  };

  const tickVariants = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
  };

  const tickTransition = {
    duration: (duration / 1000) * 0.6,
    ease: 'easeInOut',
    delay: (duration / 1000) * 0.2,
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-sm"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={overlayVariants}
        transition={{ duration: 0.25 }}
        style={{
          background: 'linear-gradient(135deg, rgba(0, 102, 255, 0.1), rgba(0, 255, 204, 0.2))'
        }}
      >
        <motion.div
          className="flex flex-col items-center justify-center"
          variants={circleVariants}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="w-28 h-28 rounded-full bg-white shadow-xl flex items-center justify-center">
            <svg width="72" height="72" viewBox="0 0 100 100">
              <motion.path
                d="M30 55 L45 70 L75 40"
                fill="transparent"
                stroke="#16a34a"
                strokeWidth="8"
                strokeLinecap="round"
                variants={tickVariants}
                initial="initial"
                animate="animate"
                transition={tickTransition}
              />
            </svg>
          </div>
          <motion.div
            className="mt-4 font-bold text-white text-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            style={{ fontFamily: 'Inter, Poppins, sans-serif' }}
          >
            Account Created Successfully!
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SignupSuccess;