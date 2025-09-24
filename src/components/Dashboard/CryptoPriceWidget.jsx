import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CryptoPriceWidget = () => {
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCrypto, setSelectedCrypto] = useState(0);

  // Mock cryptocurrency data
  const mockCryptoData = [
    {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      price: 43250.75,
      change24h: 2.45,
      changePercent: 5.67,
      icon: '₿',
      color: 'orange',
      sparkline: [42000, 42500, 43000, 42800, 43200, 43250]
    },
    {
      id: 'ethereum',
      name: 'Ethereum',
      symbol: 'ETH',
      price: 2650.30,
      change24h: -45.20,
      changePercent: -1.68,
      icon: 'Ξ',
      color: 'blue',
      sparkline: [2700, 2680, 2650, 2670, 2640, 2650]
    },
    {
      id: 'cardano',
      name: 'Cardano',
      symbol: 'ADA',
      price: 0.485,
      change24h: 0.025,
      changePercent: 5.43,
      icon: '₳',
      color: 'cyan',
      sparkline: [0.460, 0.470, 0.480, 0.475, 0.485, 0.485]
    },
    {
      id: 'solana',
      name: 'Solana',
      symbol: 'SOL',
      price: 98.75,
      change24h: 3.25,
      changePercent: 3.40,
      icon: '◎',
      color: 'purple',
      sparkline: [95.50, 96.00, 97.50, 98.00, 98.50, 98.75]
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchCryptoData = async () => {
      try {
        setLoading(true);
        // In a real app, you would call a crypto API here (CoinGecko, CoinMarketCap, etc.)
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCryptoData(mockCryptoData);
      } catch (error) {
        console.error('Failed to fetch crypto data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCryptoData();
    
    // Update prices every 30 seconds
    const interval = setInterval(fetchCryptoData, 30000);
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price) => {
    if (price < 1) {
      return `$${price.toFixed(4)}`;
    }
    return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatChange = (change) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}%`;
  };

  const getChangeColor = (change) => {
    return change >= 0 ? 'text-green-400' : 'text-red-400';
  };

  const generateSparkline = (data, color) => {
    const width = 60;
    const height = 20;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    let path = '';
    data.forEach((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      
      if (index === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    });

    const colorMap = {
      orange: '#f97316',
      blue: '#3b82f6',
      cyan: '#06b6d4',
      purple: '#a855f7',
      green: '#10b981'
    };

    return (
      <svg width={width} height={height} className="inline-block">
        <path
          d={path}
          stroke={colorMap[color] || '#06b6d4'}
          strokeWidth="1.5"
          fill="none"
          className="opacity-80"
        />
      </svg>
    );
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 h-full"
      >
        <div className="animate-pulse">
          <div className="h-4 bg-gray-700 rounded w-1/2 mb-4"></div>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex justify-between items-center mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
                <div>
                  <div className="h-3 bg-gray-700 rounded w-16 mb-1"></div>
                  <div className="h-2 bg-gray-700 rounded w-12"></div>
                </div>
              </div>
              <div className="h-3 bg-gray-700 rounded w-20"></div>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 h-full hover:shadow-lg hover:shadow-gray-500/10 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Crypto Prices</h3>
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-gray-400">Live</span>
        </div>
      </div>

      {/* Featured Crypto */}
      <div className="mb-6 p-4 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 border border-orange-500/20 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{cryptoData[selectedCrypto]?.icon}</div>
            <div>
              <div className="font-semibold text-white">{cryptoData[selectedCrypto]?.name}</div>
              <div className="text-sm text-gray-400">{cryptoData[selectedCrypto]?.symbol}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-white">
              {formatPrice(cryptoData[selectedCrypto]?.price || 0)}
            </div>
            <div className={`text-sm font-medium ${getChangeColor(cryptoData[selectedCrypto]?.changePercent || 0)}`}>
              {formatChange(cryptoData[selectedCrypto]?.changePercent || 0)}
            </div>
          </div>
        </div>
        <div className="mt-3 flex justify-center">
          {cryptoData[selectedCrypto] && generateSparkline(
            cryptoData[selectedCrypto].sparkline, 
            cryptoData[selectedCrypto].color
          )}
        </div>
      </div>

      {/* Crypto List */}
      <div className="space-y-3">
        {cryptoData.map((crypto, index) => (
          <motion.div
            key={crypto.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedCrypto(index)}
            className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200 ${
              selectedCrypto === index 
                ? 'bg-gray-700/50 border border-gray-600/50' 
                : 'hover:bg-gray-800/30'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="text-lg">{crypto.icon}</div>
              <div>
                <div className="text-sm font-medium text-white">{crypto.symbol}</div>
                <div className="text-xs text-gray-400">{crypto.name}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-white">
                {formatPrice(crypto.price)}
              </div>
              <div className={`text-xs ${getChangeColor(crypto.changePercent)}`}>
                {formatChange(crypto.changePercent)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-gray-700/50">
        <div className="text-xs text-gray-400 text-center">
          Powered by CoinGecko API
        </div>
      </div>
    </motion.div>
  );
};

export default CryptoPriceWidget;