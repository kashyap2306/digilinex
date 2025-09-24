import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { collection, getDocs, query, where, orderBy, addDoc, updateDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import '../styles/crypto-theme.css';

const Rewards = () => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const [rewards, setRewards] = useState({
    totalEarned: 0,
    availableBalance: 0,
    totalWithdrawn: 0,
    dailyReward: 0,
    lastClaim: null,
    canClaim: false
  });
  const [rewardHistory, setRewardHistory] = useState([]);
  const [withdrawalHistory, setWithdrawalHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');

  useEffect(() => {
    if (currentUser) {
      fetchRewardsData();
    }
  }, [currentUser]);

  const fetchRewardsData = async () => {
    try {
      setLoading(true);
      
      // Fetch user rewards data
      const rewardsQuery = query(
        collection(db, 'rewards'),
        where('userId', '==', currentUser.uid),
        orderBy('createdAt', 'desc')
      );
      
      const rewardsSnapshot = await getDocs(rewardsQuery);
      const rewardsData = rewardsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date()
      }));
      
      // Fetch withdrawal history
      const withdrawalsQuery = query(
        collection(db, 'withdrawals'),
        where('userId', '==', currentUser.uid),
        orderBy('createdAt', 'desc')
      );
      
      const withdrawalsSnapshot = await getDocs(withdrawalsQuery);
      const withdrawalsData = withdrawalsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date()
      }));
      
      // Calculate totals
      const totalEarned = rewardsData.reduce((sum, reward) => sum + (reward.amount || 0), 0);
      const totalWithdrawn = withdrawalsData.reduce((sum, withdrawal) => sum + (withdrawal.amount || 0), 0);
      const availableBalance = totalEarned - totalWithdrawn;
      
      // Check if can claim daily reward
      const today = new Date().toDateString();
      const lastClaim = rewardsData.find(r => r.type === 'daily')?.createdAt;
      const canClaim = !lastClaim || lastClaim.toDateString() !== today;
      
      setRewards({
        totalEarned,
        availableBalance,
        totalWithdrawn,
        dailyReward: 10, // Base daily reward
        lastClaim,
        canClaim
      });
      
      setRewardHistory(rewardsData);
      setWithdrawalHistory(withdrawalsData);
    } catch (error) {
      console.error('Error fetching rewards data:', error);
      addNotification('Failed to fetch rewards data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDailyClaim = async () => {
    if (!rewards.canClaim || claiming) return;
    
    try {
      setClaiming(true);
      
      // Add daily reward to database
      await addDoc(collection(db, 'rewards'), {
        userId: currentUser.uid,
        type: 'daily',
        amount: rewards.dailyReward,
        description: 'Daily login reward',
        createdAt: new Date()
      });
      
      addNotification(`Claimed ${rewards.dailyReward} coins!`, 'success');
      await fetchRewardsData(); // Refresh data
    } catch (error) {
      console.error('Error claiming daily reward:', error);
      addNotification('Failed to claim daily reward', 'error');
    } finally {
      setClaiming(false);
    }
  };

  const handleWithdrawal = async () => {
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0 || amount > rewards.availableBalance || withdrawing) return;
    
    try {
      setWithdrawing(true);
      
      // Add withdrawal request to database
      await addDoc(collection(db, 'withdrawals'), {
        userId: currentUser.uid,
        amount: amount,
        status: 'pending',
        method: 'crypto',
        createdAt: new Date()
      });
      
      addNotification(`Withdrawal request for ${amount} coins submitted!`, 'success');
      setWithdrawAmount('');
      await fetchRewardsData(); // Refresh data
    } catch (error) {
      console.error('Error submitting withdrawal:', error);
      addNotification('Failed to submit withdrawal request', 'error');
    } finally {
      setWithdrawing(false);
    }
  };

  const getRewardIcon = (type) => {
    const icons = {
      daily: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      referral: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      bonus: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    };
    return icons[type] || icons.bonus;
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      completed: 'status-badge status-success',
      pending: 'status-badge status-warning',
      failed: 'status-badge status-danger',
      cancelled: 'status-badge status-info'
    };
    
    return (
      <span className={statusClasses[status] || 'status-badge status-info'}>
        {status}
      </span>
    );
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
          <span className="ml-3 text-gray-400">Loading rewards...</span>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white text-glow">Rewards Center</h1>
            <p className="text-gray-400 mt-1">Claim daily rewards and manage your earnings</p>
          </div>
        </div>

        {/* Rewards Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="crypto-card crypto-card-glow p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Available Balance</p>
                <p className="text-3xl font-bold text-neon">{rewards.availableBalance.toFixed(2)}</p>
                <p className="text-xs text-gray-500 mt-1">DLX Coins</p>
              </div>
              <div className="p-3 rounded-full bg-cyan-500/20">
                <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="crypto-card p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Earned</p>
                <p className="text-2xl font-bold text-white">{rewards.totalEarned.toFixed(2)}</p>
                <p className="text-xs text-gray-500 mt-1">DLX Coins</p>
              </div>
              <div className="p-3 rounded-full bg-green-500/20">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="crypto-card p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Withdrawn</p>
                <p className="text-2xl font-bold text-white">{rewards.totalWithdrawn.toFixed(2)}</p>
                <p className="text-xs text-gray-500 mt-1">DLX Coins</p>
              </div>
              <div className="p-3 rounded-full bg-purple-500/20">
                <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Daily Claim & Withdrawal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Claim */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="crypto-card p-6"
          >
            <h3 className="text-xl font-bold text-white mb-4">Daily Reward</h3>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <p className="text-2xl font-bold text-white mb-2">{rewards.dailyReward} DLX</p>
              <p className="text-gray-400 mb-4">Daily login reward</p>
              <button
                onClick={handleDailyClaim}
                disabled={!rewards.canClaim || claiming}
                className={`btn-neon w-full ${!rewards.canClaim ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {claiming ? 'Claiming...' : rewards.canClaim ? 'Claim Now' : 'Already Claimed Today'}
              </button>
              {rewards.lastClaim && (
                <p className="text-xs text-gray-500 mt-2">
                  Last claimed: {rewards.lastClaim.toLocaleDateString()}
                </p>
              )}
            </div>
          </motion.div>

          {/* Withdrawal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="crypto-card p-6"
          >
            <h3 className="text-xl font-bold text-white mb-4">Withdraw Rewards</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Amount (DLX)</label>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder="Enter amount"
                  max={rewards.availableBalance}
                  className="crypto-input w-full"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Available: {rewards.availableBalance.toFixed(2)} DLX
                </p>
              </div>
              <button
                onClick={handleWithdrawal}
                disabled={!withdrawAmount || parseFloat(withdrawAmount) > rewards.availableBalance || withdrawing}
                className="btn-warning w-full"
              >
                {withdrawing ? 'Processing...' : 'Request Withdrawal'}
              </button>
              <p className="text-xs text-gray-500">
                Minimum withdrawal: 50 DLX • Processing time: 1-3 business days
              </p>
            </div>
          </motion.div>
        </div>

        {/* Rewards History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="crypto-table"
        >
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-xl font-bold text-white">Rewards History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Description</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {rewardHistory.map((reward, index) => (
                  <motion.tr
                    key={reward.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td>
                      <div className="flex items-center space-x-2">
                        <div className="text-cyan-400">
                          {getRewardIcon(reward.type)}
                        </div>
                        <span className="capitalize text-gray-300">{reward.type}</span>
                      </div>
                    </td>
                    <td className="text-green-400 font-medium">+{reward.amount} DLX</td>
                    <td className="text-gray-300">{reward.description}</td>
                    <td className="text-gray-400">{reward.createdAt.toLocaleDateString()}</td>
                  </motion.tr>
                ))}
                {rewardHistory.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-gray-500 py-8">
                      No rewards history found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Withdrawal History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="crypto-table"
        >
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-xl font-bold text-white">Withdrawal History</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {withdrawalHistory.map((withdrawal, index) => (
                  <motion.tr
                    key={withdrawal.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <td className="text-red-400 font-medium">-{withdrawal.amount} DLX</td>
                    <td className="text-gray-300 capitalize">{withdrawal.method}</td>
                    <td>{getStatusBadge(withdrawal.status)}</td>
                    <td className="text-gray-400">{withdrawal.createdAt.toLocaleDateString()}</td>
                  </motion.tr>
                ))}
                {withdrawalHistory.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center text-gray-500 py-8">
                      No withdrawal history found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Rewards;