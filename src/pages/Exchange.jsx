import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaExchangeAlt } from 'react-icons/fa';
import {
  SiBinance,
  SiOkx,
  SiCoinbase
} from 'react-icons/si';

const exchanges = [
  { id: 'binance', name: 'Binance', icon: SiBinance },
  { id: 'kraken', name: 'Kraken', icon: FaExchangeAlt },
  { id: 'bitmart', name: 'Bitmart', icon: FaExchangeAlt },
  { id: 'coinbase', name: 'Coinbase', icon: SiCoinbase, comingSoon: true },
  { id: 'mexc', name: 'Mexc', icon: FaExchangeAlt, comingSoon: true, link: 'https://www.mexc.com/' },
  { id: 'okx', name: 'Okx', icon: SiOkx, comingSoon: true }
];

const angles = [270, 330, 30, 90, 150, 210];

const Exchange = () => {
  const positioned = useMemo(() => {
    const radius = 38; // percent of container size
    return exchanges.map((ex, i) => {
      const angle = angles[i] * (Math.PI / 180);
      const x = 50 + radius * Math.cos(angle);
      const y = 50 + radius * Math.sin(angle);
      return { ...ex, x, y };
    });
  }, []);

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] pt-16 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Supports Multiple Exchanges</h1>
          <p className="mt-3 text-sm sm:text-base text-gray-300">Trade smarter with seamless integrations across leading platforms</p>
        </div>

        {/* Orbit container */}
        <motion.div
          className="relative mx-auto w-[92vw] max-w-[780px] aspect-square rounded-full"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 80, ease: 'linear' }}
        >
          {/* Outer dotted orbit */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-purple-400/40"></div>

          {/* Center radial glow */}
          <div className="absolute inset-[22%] rounded-full" style={{
            background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.35) 0%, rgba(124,58,237,0.15) 35%, transparent 70%)'
          }}></div>

          {/* Center core */}
          <div className="absolute inset-[36%] rounded-full bg-purple-900/20 backdrop-blur-sm border border-white/10 shadow-[0_0_60px_rgba(124,58,237,0.35)]"></div>

          {/* Exchange icons placed around the orbit */}
          {positioned.map(({ id, name, icon: Icon, x, y, comingSoon }) => (
            <motion.div
              key={id}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              style={{ left: `${x}%`, top: `${y}%` }}
              whileHover={{ scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/5 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_25px_rgba(124,58,237,0.35)] hover:shadow-[0_0_40px_rgba(124,58,237,0.55)] transition-all duration-300">
                <Icon className="text-3xl sm:text-4xl text-white" />
              </div>
              <div className="mt-2 text-center">
                <div className="text-white text-sm sm:text-base font-medium">{name}</div>
                {comingSoon && (
                  <div className="text-gray-400 text-xs opacity-75">Coming Soon</div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Exchange;