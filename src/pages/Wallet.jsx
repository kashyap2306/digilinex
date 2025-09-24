import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { doc, getDoc, collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import { getStatCardConfig } from '../utils/statusUtils';
import {
  WalletIcon,
  CurrencyRupeeIcon,
  BanknotesIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ClockIcon,
  EyeIcon,
  EyeSlashIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

// Import wallet components
import WalletOverview from '../components/Wallet/WalletOverview';
import WithdrawForm from '../components/Wallet/WithdrawForm';
import TransactionHistory from '../components/Wallet/TransactionHistory';

const Wallet = () => {
  const { user } = useAuth();
  const { addNotification } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [walletData, setWalletData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBalances, setShowBalances] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch wallet data from Firebase
  const fetchWalletData = async (showRefreshLoader = false) => {
    if (!user?.uid) {
      setIsLoading(false);
      return;
    }

    if (showRefreshLoader) {
      setRefreshing(true);
    } else {
      setIsLoading(true);
    }
    
    setError(null);

    try {
      // Fetch user document for wallet balance
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (!userDoc.exists()) {
        throw new Error('User wallet data not found');
      }

      const userData = userDoc.data();
      const wallet = userData.wallet || {};

      // Fetch recent transactions
      const transactionsRef = collection(db, 'transactions');
      const transactionsQuery = query(
        transactionsRef,
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const transactionsSnapshot = await getDocs(transactionsQuery);
      const transactions = transactionsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Calculate earnings and commissions
      const totalEarnings = transactions
        .filter(t => t.type === 'credit' && t.category === 'commission')
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const pendingCommissions = transactions
        .filter(t => t.status === 'pending' && t.category === 'commission')
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const monthlyEarnings = transactions
        .filter(t => {
          const transactionDate = new Date(t.createdAt?.seconds * 1000);
          const currentMonth = new Date().getMonth();
          const currentYear = new Date().getFullYear();
          return transactionDate.getMonth() === currentMonth && 
                 transactionDate.getFullYear() === currentYear &&
                 t.type === 'credit' && t.category === 'commission';
        })
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const totalWithdrawals = transactions
        .filter(t => t.type === 'debit' && t.category === 'withdrawal')
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      setWalletData({
        inrBalance: wallet.inrBalance || 0,
        usdtBalance: wallet.usdtBalance || 0,
        totalEarnings: {
          inr: totalEarnings,
          usdt: 0 // Calculate USDT earnings if needed
        },
        pendingCommissions: {
          inr: pendingCommissions,
          usdt: 0
        },
        totalWithdrawals: {
          inr: totalWithdrawals,
          usdt: 0
        },
        monthlyEarnings: {
          inr: monthlyEarnings,
          usdt: 0
        },
        conversionRate: 83.25, // This should come from an API
        minWithdrawal: { INR: 500, USDT: 10 },
        maxWithdrawal: { INR: 50000, USDT: 1000 },
        lastUpdated: new Date(),
        transactions: transactions.slice(0, 10) // Latest 10 transactions
      });

    } catch (error) {
      console.error('Error fetching wallet data:', error);
      setError(error.message || 'Failed to load wallet data');
      addNotification('Failed to load wallet data. Please try again.', 'error');
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchWalletData();
  }, [user?.uid]);

  const handleWithdrawRequest = (withdrawalData) => {
    console.log('Withdrawal request submitted:', withdrawalData);
    // In real app, this would make an API call to submit withdrawal request
    // For now, we'll just show a success message (handled in WithdrawForm)
  };

  const refreshWalletData = async () => {
    await fetchWalletData(true);
  };

  const tabs = [
    {
      id: 'overview',
      name: 'Balance Overview',
      icon: WalletIcon,
      description: 'View your wallet balances and earnings'
    },
    {
      id: 'transactions',
      name: 'Transactions',
      icon: ClockIcon,
      description: 'Track your transaction history'
    },
    {
      id: 'withdraw',
      name: 'Withdraw',
      icon: ArrowUpIcon,
      description: 'Request withdrawals from your wallet'
    }
  ];

  if (isLoading && !walletData) {
    return (
      <DashboardLayout>
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-500 mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold text-white mb-2">Loading Wallet</h2>
            <p className="text-gray-400">Fetching your latest balance...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-900 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                <WalletIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">My Wallet</h1>
                <p className="text-gray-400">Manage your earnings and withdrawals</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowBalances(!showBalances)}
                className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                {showBalances ? (
                  <EyeSlashIcon className="w-5 h-5" />
                ) : (
                  <EyeIcon className="w-5 h-5" />
                )}
                <span className="hidden md:inline">
                  {showBalances ? 'Hide' : 'Show'} Balances
                </span>
              </button>

              <button
                onClick={refreshWalletData}
                disabled={isLoading}
                className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <ArrowPathIcon className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                <span className="hidden md:inline">Refresh</span>
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <CurrencyRupeeIcon className={`w-5 h-5 ${getStatCardConfig('completed').textColor}`} />
                <span className="text-gray-400 text-sm">INR Balance</span>
              </div>
              <p className="text-xl font-bold text-white">
                {showBalances ? `₹${walletData?.inrBalance.toLocaleString('en-IN')}` : '••••••'}
              </p>
            </div>

            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <BanknotesIcon className={`w-5 h-5 ${getStatCardConfig('total').textColor}`} />
                <span className="text-gray-400 text-sm">USDT Balance</span>
              </div>
              <p className="text-xl font-bold text-white">
                {showBalances ? `${walletData?.usdtBalance.toFixed(2)} USDT` : '••••••'}
              </p>
            </div>

            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <ArrowDownIcon className={`w-5 h-5 ${getStatCardConfig('completed').textColor}`} />
                <span className="text-gray-400 text-sm">This Month</span>
              </div>
              <p className={`text-xl font-bold ${getStatCardConfig('completed').textColor}`}>
                {showBalances ? `₹${walletData?.monthlyEarnings.inr.toLocaleString('en-IN')}` : '••••••'}
              </p>
            </div>

            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <ClockIcon className={`w-5 h-5 ${getStatCardConfig('pending').textColor}`} />
                <span className="text-gray-400 text-sm">Pending</span>
              </div>
              <p className={`text-xl font-bold ${getStatCardConfig('pending').textColor}`}>
                {showBalances ? `₹${walletData?.pendingCommissions.inr.toLocaleString('en-IN')}` : '••••••'}
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="crypto-card p-1">
            <div className="flex space-x-1 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <WalletOverview 
                walletData={walletData} 
                showBalances={showBalances}
                onRefresh={refreshWalletData}
                isLoading={isLoading}
              />
            )}

            {activeTab === 'transactions' && (
              <TransactionHistory />
            )}

            {activeTab === 'withdraw' && (
              <WithdrawForm 
                walletData={walletData}
                onWithdrawRequest={handleWithdrawRequest}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer Info */}
        <div className="mt-8 crypto-card p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-white font-semibold mb-2">Commission Rates</h4>
              <div className="space-y-1 text-sm text-gray-400">
                <p>Web Development: 25%</p>
                <p>Digital Marketing: 20%</p>
                <p>SEO Services: 30%</p>
                <p>E-commerce: 22%</p>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-2">Withdrawal Limits</h4>
              <div className="space-y-1 text-sm text-gray-400">
                <p>INR: ₹500 - ₹50,000</p>
                <p>USDT: 10 - 1,000 USDT</p>
                <p>Processing: 1-3 business days</p>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-2">Support</h4>
              <div className="space-y-1 text-sm text-gray-400">
                <p>Email: wallet@digilinex.com</p>
                <p>Phone: +91 9876543210</p>
                <p>Hours: 9 AM - 6 PM IST</p>
              </div>
            </div>
          </div>

          {walletData?.lastUpdated && (
            <div className="mt-4 pt-4 border-t border-gray-700">
              <p className="text-xs text-gray-500 text-center">
                Last updated: {walletData.lastUpdated.toLocaleString('en-IN')}
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Wallet;