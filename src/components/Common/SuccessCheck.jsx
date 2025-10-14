import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SuccessCheck = ({
  duration = 1500,
  onComplete,
  title = 'Success!',
  buttonText = '',
  onButtonClick,
}) => {
  useEffect(() => {
    const id = setTimeout(() => {
      if (typeof onComplete === 'function') onComplete();
    }, duration);
    return () => clearTimeout(id);
  }, [duration, onComplete]);

  const circleVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.9, opacity: 0 }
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
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="flex flex-col items-center justify-center"
          variants={circleVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <motion.div className="w-28 h-28 rounded-full bg-blue-600/90 shadow-xl flex items-center justify-center border border-white/20">
            <svg width="72" height="72" viewBox="0 0 100 100">
              <motion.path
                d="M30 55 L45 70 L75 40"
                fill="transparent"
                stroke="#ffffff"
                strokeWidth="8"
                strokeLinecap="round"
                variants={tickVariants}
                initial="initial"
                animate="animate"
                transition={tickTransition}
              />
            </svg>
          </motion.div>
          <motion.div
            className="mt-4 text-white font-medium text-center"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
          >
            {title}
          </motion.div>
          {buttonText ? (
            <motion.button
              onClick={onButtonClick}
              className="mt-3 px-5 py-2 rounded-xl bg-white/15 border border-white/30 text-white hover:bg-white/25 transition-all"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.25 }}
            >
              {buttonText}
            </motion.button>
          ) : null}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SuccessCheck;