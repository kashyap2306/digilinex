import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { doc, getDoc, updateDoc, addDoc, collection, query, where, orderBy, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/config';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
// Removed old stat helpers in favor of clean redesign
import {
  WalletIcon,
  CurrencyRupeeIcon,
  BanknotesIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

// Import wallet components
import TransactionHistory from '../components/Wallet/TransactionHistory';
import DepositModal from '../components/Wallet/DepositModal';
import WithdrawModal from '../components/Wallet/WithdrawModal';

const Wallet = () => {
  const { user } = useAuth();
  const { addNotification } = useApp();
  const [walletData, setWalletData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showBalances, setShowBalances] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [depositOpen, setDepositOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);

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

      // Fetch DLX rewards, withdrawals, and stakes
      const rewardsRef = collection(db, 'rewards');
      const rewardsQuery = query(rewardsRef, where('userId', '==', user.uid));
      const rewardsSnapshot = await getDocs(rewardsQuery);
      const rewardsData = rewardsSnapshot.docs.map(doc => doc.data());

      const dlxWithdrawalsRef = collection(db, 'withdrawals');
      const dlxWithdrawalsQuery = query(dlxWithdrawalsRef, where('userId', '==', user.uid), where('currency', '==', 'DLX'));
      const dlxWithdrawalsSnapshot = await getDocs(dlxWithdrawalsQuery);
      const dlxWithdrawalsData = dlxWithdrawalsSnapshot.docs.map(doc => doc.data());

      const stakesRef = collection(db, 'stakes');
      const stakesQuery = query(stakesRef, where('userId', '==', user.uid));
      const stakesSnapshot = await getDocs(stakesQuery);
      const stakesData = stakesSnapshot.docs.map(doc => doc.data());

      const totalDLXEarned = rewardsData.reduce((sum, reward) => sum + (reward.amount || 0), 0);
      const totalDLXWithdrawn = dlxWithdrawalsData.reduce((sum, withdrawal) => sum + (withdrawal.amount || 0), 0);
      const totalDLXStaked = stakesData.reduce((sum, stake) => sum + (stake.amount || 0), 0);

      const dlxBalance = totalDLXEarned - totalDLXWithdrawn - totalDLXStaked;

      // Fetch recent transactions
      const transactionsRef = collection(db, 'transactions');
      const transactionsQuery = query(
        transactionsRef,
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const transactionsSnapshot = await getDocs(transactionsQuery);
      const transactions = transactionsSnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          type: data.category || data.type || 'deposit',
          amount: data.amount || 0,
          currency: data.currency || 'INR',
          status: data.status || 'completed',
          date: data.createdAt ? new Date(data.createdAt.seconds * 1000) : new Date(),
          description: data.description || `${data.category || data.type || 'Transaction'}`,
          referralUserId: data.referralUserId,
          serviceName: data.serviceName,
          commissionRate: data.commissionRate,
          usdtAddress: data.usdtAddress,
          bankDetails: data.bankDetails
        };
      });

      // Calculate earnings and commissions
      const totalEarnings = transactions
        .filter(t => t.type === 'commission')
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const monthlyEarnings = transactions
        .filter(t => t.date)
        .filter(t => t.date.getMonth() === new Date().getMonth() && t.date.getFullYear() === new Date().getFullYear())
        .filter(t => t.type === 'commission')
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      const totalWithdrawals = transactions
        .filter(t => t.type === 'withdrawal')
        .reduce((sum, t) => sum + (t.amount || 0), 0);

      setWalletData({
        inrBalance: wallet.inrBalance || 0,
        usdtBalance: wallet.usdtBalance || 0,
        dlxBalance: dlxBalance || 0,
        purchaseBalance: wallet.purchaseBalance || 0,
        dlxUsdPrice: 0.05, // Mock price for now, will integrate dynamic price later
        totalEarnings: {
          inr: totalEarnings,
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
        transactions, // full list for search/filter/pagination
        purchaseTransactions: transactions.filter(t => t.type === 'purchase_wallet_credit').slice(0, 5),
        usdtDepositAddress: wallet.usdtDepositAddress || ''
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

  const handleWithdrawRequest = async (withdrawalData) => {
    try {
      if (!user?.uid) return;
      await addDoc(collection(db, 'withdrawRequests'), {
        userId: user.uid,
        ...withdrawalData,
        createdAt: serverTimestamp(),
        status: 'pending'
      });
      addNotification('Withdrawal request submitted', 'success');
    } catch (err) {
      console.error('Failed to submit withdrawal request', err);
      addNotification('Failed to submit withdrawal request', 'error');
    }
  };

  const handleDepositProceed = async ({ amount, method, currency, txHash, referenceId }) => {
    try {
      if (!user?.uid || !amount) return;
      await addDoc(collection(db, 'transactions'), {
        userId: user.uid,
        type: 'deposit',
        currency: currency || 'USDT',
        amount: Number(amount),
        method,
        txHash: txHash || null,
        referenceId: referenceId || null,
        description: 'Wallet deposit',
        status: 'pending',
        createdAt: serverTimestamp()
      });
      addNotification('Deposit submitted. Awaiting admin approval.', 'success');
      await fetchWalletData();
    } catch (err) {
      console.error('Deposit failed', err);
      addNotification('Deposit failed. Please try again.', 'error');
    }
  };

  const refreshWalletData = async () => {
    await fetchWalletData(true);
  };

  // Tab system removed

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
                onClick={() => setWithdrawOpen(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg shadow-pink-500/30 hover:scale-[1.02] transition-transform"
              >
                Request Withdraw
              </button>
              <button
                onClick={refreshWalletData}
                disabled={isLoading}
                className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-700 text-white px-4 py-2 rounded-xl"
              >
                <ArrowPathIcon className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                <span className="hidden md:inline">Refresh</span>
              </button>
            </div>
          </div>

          {/* Purchase Wallet */}
          <div className="crypto-card p-6 hover:scale-[1.01] transition-transform rounded-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <BanknotesIcon className="w-6 h-6 text-green-400" />
                <span className="text-white font-semibold">Purchase Wallet</span>
              </div>
            </div>
            <p className="text-3xl font-bold text-white">{showBalances ? `${(walletData?.purchaseBalance || 0).toFixed(2)} USDT` : '••••••'}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                onClick={() => setDepositOpen(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg hover:scale-[1.02] transition-transform"
              >
                Add Funds
              </button>
              <button
                onClick={() => (window.location.href = '/services')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg hover:scale-[1.02] transition-transform"
              >
                Spend on Services
              </button>
            </div>
            <div className="mt-4">
              <p className="text-xs text-gray-400 mb-2">Recent Credits</p>
              <div className="space-y-2">
                {(walletData?.purchaseTransactions || []).length > 0 ? (
                  walletData.purchaseTransactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-300">{tx.date?.toLocaleString?.() || ''}</span>
                      <span className="text-green-300 font-medium">+{(tx.amount || 0).toFixed(2)} USDT</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500">No recent credits</p>
                )}
              </div>
            </div>
          </div>

          {/* Total Assets Summary */}
          <div className="crypto-card p-6 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Assets</p>
                <h3 className="text-2xl font-bold text-white">
                  ₹{((walletData?.inrBalance || 0) + (walletData?.usdtBalance || 0) * (walletData?.conversionRate || 83.25)).toLocaleString('en-IN')}
                </h3>
                <p className="text-sm text-gray-400">Includes INR and USDT (converted)</p>
              </div>
            </div>
          </div>

          {/* Balance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="crypto-card p-6 hover:scale-[1.01] transition-transform rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <CurrencyRupeeIcon className="w-6 h-6 text-cyan-400" />
                  <span className="text-white font-semibold">INR Wallet</span>
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{showBalances ? `₹${(walletData?.inrBalance || 0).toLocaleString('en-IN')}` : '••••••'}</p>
            </div>

            <div className="crypto-card p-6 hover:scale-[1.01] transition-transform rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <BanknotesIcon className="w-6 h-6 text-green-400" />
                  <span className="text-white font-semibold">USDT Wallet</span>
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{showBalances ? `${(walletData?.usdtBalance || 0).toFixed(2)} USDT` : '••••••'}</p>
              <div className="mt-4 flex items-center justify-between">
                <button
                  onClick={() => setDepositOpen(true)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:scale-[1.02] transition-transform"
                >
                  Deposit
                </button>
                {walletData?.usdtDepositAddress && (
                  <button
                    onClick={() => navigator.clipboard.writeText(walletData.usdtDepositAddress)}
                    className="text-xs text-gray-300 hover:text-white"
                  >
                    Copy Address
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="crypto-card p-6">
            <TransactionHistory transactions={walletData?.transactions || []} />
          </div>
          </div>
        </div>

        {/* Withdraw Modal */}
        <WithdrawModal
          open={withdrawOpen}
          onClose={() => setWithdrawOpen(false)}
          onSubmit={handleWithdrawRequest}
        />

        {/* Deposit Modal */}
        <DepositModal
          open={depositOpen}
          onClose={() => setDepositOpen(false)}
          onProceed={handleDepositProceed}
        />
      </div>
    </DashboardLayout>
  );
};

export default Wallet;