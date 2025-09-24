import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  WalletIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CurrencyRupeeIcon,
  BanknotesIcon
} from '@heroicons/react/24/outline';

const WalletOverview = ({ walletData, onRefresh }) => {
  const [showBalances, setShowBalances] = useState(true);
  const [conversionRate, setConversionRate] = useState(83.25); // INR to USD rate

  // Mock wallet data if not provided
  const defaultWalletData = {
    inrBalance: 15420.50,
    usdtBalance: 185.75,
    totalEarnings: 28650.25,
    pendingCommissions: 2340.80,
    totalWithdrawals: 12000.00,
    lastUpdated: new Date()
  };

  const wallet = walletData || defaultWalletData;

  const formatCurrency = (amount, currency = 'INR') => {
    if (!showBalances) return '****';
    
    if (currency === 'INR') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2
      }).format(amount);
    } else {
      return `${amount.toFixed(2)} USDT`;
    }
  };

  const calculateUSDTtoINR = (usdtAmount) => {
    return usdtAmount * conversionRate;
  };

  const totalBalanceINR = wallet.inrBalance + calculateUSDTtoINR(wallet.usdtBalance);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center">
            <WalletIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Wallet Overview</h2>
            <p className="text-gray-400 text-sm">Manage your earnings and balances</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowBalances(!showBalances)}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            title={showBalances ? 'Hide Balances' : 'Show Balances'}
          >
            {showBalances ? (
              <EyeSlashIcon className="w-5 h-5 text-gray-400" />
            ) : (
              <EyeIcon className="w-5 h-5 text-gray-400" />
            )}
          </button>
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Total Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="crypto-card p-6 bg-gradient-to-r from-cyan-900/20 to-purple-900/20 border-cyan-500/30"
      >
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-2">Total Balance (INR Equivalent)</p>
          <h3 className="text-3xl font-bold text-white mb-2">
            {formatCurrency(totalBalanceINR, 'INR')}
          </h3>
          <p className="text-cyan-400 text-sm">
            Last updated: {wallet.lastUpdated.toLocaleString()}
          </p>
        </div>
      </motion.div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* INR Balance */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <CurrencyRupeeIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white">INR Balance</h4>
                <p className="text-gray-400 text-sm">Indian Rupees</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-2xl font-bold text-white">
              {formatCurrency(wallet.inrBalance, 'INR')}
            </p>
            <div className="flex items-center space-x-2">
              <ArrowTrendingUpIcon className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm">Available for withdrawal</span>
            </div>
          </div>
        </motion.div>

        {/* USDT Balance */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="crypto-card p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                <BanknotesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white">USDT Balance</h4>
                <p className="text-gray-400 text-sm">Tether USD</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-2xl font-bold text-white">
              {formatCurrency(wallet.usdtBalance, 'USDT')}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ArrowTrendingUpIcon className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm">Available for withdrawal</span>
              </div>
              <span className="text-gray-400 text-xs">
                ≈ {formatCurrency(calculateUSDTtoINR(wallet.usdtBalance), 'INR')}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="crypto-card p-4"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <ArrowTrendingUpIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total Earnings</p>
              <p className="text-white font-semibold">
                {formatCurrency(wallet.totalEarnings, 'INR')}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="crypto-card p-4"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
              <WalletIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Pending Commissions</p>
              <p className="text-white font-semibold">
                {formatCurrency(wallet.pendingCommissions, 'INR')}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="crypto-card p-4"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <ArrowTrendingDownIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total Withdrawals</p>
              <p className="text-white font-semibold">
                {formatCurrency(wallet.totalWithdrawals, 'INR')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Conversion Rate Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="crypto-card p-4 bg-gray-800/50"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
            <span className="text-gray-400 text-sm">Current Exchange Rate</span>
          </div>
          <div className="text-right">
            <p className="text-white font-medium">1 USDT = ₹{conversionRate}</p>
            <p className="text-gray-400 text-xs">Updated every 5 minutes</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WalletOverview;