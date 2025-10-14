import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { doc, getDoc, collection, query, where, orderBy, getDocs, addDoc, serverTimestamp, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase/config';
import { generateReferralLink as genLink, copyToClipboard as copyUtil, shareReferralLink, formatCurrency as fmtCurrency } from '../utils/referralUtils';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import {
  UserGroupIcon,
  CurrencyRupeeIcon,
  ShareIcon,
  TrophyIcon,
  ClipboardDocumentIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Referrals = () => {
  const { user } = useAuth();
  const { addNotification } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [referralData, setReferralData] = useState({
    referralCode: '',
    totalReferrals: 0,
    totalEarnings: 0,
    pendingCommissions: 0,
    level: 1,
    referrals: [],
    commissions: []
  });

  // Tracking for L1/L2 structure, service income split, and DLX rewards
  const [tracking, setTracking] = useState({
    l1Count: 0,
    l2Count: 0,
    serviceIncomeINR: 0,
    serviceIncomeUSDT: 0,
    dlxTotalEarned: 0,
    dlxTodayL1: 0,
    dlxTodayL2: 0,
    l1Referrals: [],
    l2Referrals: []
  });

  // DLX wallet state (for swap functionality)
  const [dlxWallet, setDlxWallet] = useState({
    totalEarned: 0,
    totalWithdrawn: 0,
    totalStaked: 0,
    availableForSwap: 0,
    swaps: []
  });
  const [swapAmount, setSwapAmount] = useState('');
  const [swapOpen, setSwapOpen] = useState(false);
  const DLX_TO_USDT_RATE = 0.1;

  // Helper: compute DLX credited and today's amount for a referral
  const computeDailyDlxProgress = (createdAt, ratePerDay, cap) => {
    const start = createdAt?.toDate?.() || new Date();
    const days = Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24));
    const credited = Math.min(days * ratePerDay, cap);
    const todayCredit = credited < cap ? ratePerDay : 0;
    return { credited, todayCredit, days };
  };

  // Fetch referral data from Firebase
  const fetchReferralData = async (showRefreshLoader = false) => {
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
      // Fetch user document for referral code and stats
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (!userDoc.exists()) {
        throw new Error('User data not found');
      }

      const userData = userDoc.data();
      const referralCode = userData.referralCode || user.uid.substring(0, 8).toUpperCase();

      // Fetch referrals made by this user (Level 1)
      const referralsRef = collection(db, 'users');
      const referralsQuery = query(
        referralsRef,
        where('referredBy', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const referralsSnapshot = await getDocs(referralsQuery);
      const l1Referrals = referralsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Fetch Level 2 referrals (users referred by L1 referrals)
      let l2Referrals = [];
      try {
        const l1Ids = l1Referrals.map(r => r.id);
        for (let i = 0; i < l1Ids.length; i += 10) {
          const batch = l1Ids.slice(i, i + 10);
          if (batch.length === 0) continue;
          const l2Query = query(referralsRef, where('referredBy', 'in', batch));
          const l2Snapshot = await getDocs(l2Query);
          const l2Docs = l2Snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          l2Referrals = [...l2Referrals, ...l2Docs];
        }
      } catch (e) {
        console.warn('Error fetching L2 referrals:', e);
      }

      // Fetch commissions earned by this user
      const commissionsRef = collection(db, 'transactions');
      const commissionsQuery = query(
        commissionsRef,
        where('userId', '==', user.uid),
        where('category', '==', 'commission'),
        orderBy('createdAt', 'desc')
      );
      const commissionsSnapshot = await getDocs(commissionsQuery);
      const commissions = commissionsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Calculate totals
      const totalEarnings = commissions
        .filter(c => c.status === 'completed')
        .reduce((sum, c) => sum + (c.amount || 0), 0);

      const pendingCommissions = commissions
        .filter(c => c.status === 'pending')
        .reduce((sum, c) => sum + (c.amount || 0), 0);

      // Calculate level based on referrals
      let level = 1;
      if (l1Referrals.length >= 50) level = 5;
      else if (l1Referrals.length >= 25) level = 4;
      else if (l1Referrals.length >= 10) level = 3;
      else if (l1Referrals.length >= 5) level = 2;

      setReferralData({
        referralCode,
        totalReferrals: l1Referrals.length,
        totalEarnings,
        pendingCommissions,
        level,
        referrals: l1Referrals.slice(0, 10), // Latest 10 referrals
        commissions: commissions.slice(0, 10) // Latest 10 commissions
      });

      // Compute tracking metrics

      // L1 daily rewards: 2 DLX/day until 10 DLX per referral
      let dlxEarnedL1 = 0;
      let dlxTodayL1 = 0;
      l1Referrals.forEach(r => {
        const { credited, todayCredit } = computeDailyDlxProgress(r.createdAt, 2, 10);
        dlxEarnedL1 += credited;
        dlxTodayL1 += todayCredit;
      });

      // L2 daily rewards: 0.5 DLX/day until 10 DLX per referral
      let dlxEarnedL2 = 0;
      let dlxTodayL2 = 0;
      l2Referrals.forEach(r => {
        const { credited, todayCredit } = computeDailyDlxProgress(r.createdAt, 0.5, 10);
        dlxEarnedL2 += credited;
        dlxTodayL2 += todayCredit;
      });

      // Service income split (INR/USDT)
      const serviceIncomeINR = commissions
        .filter(c => c.status === 'completed')
        .reduce((sum, c) => sum + (c.inrAmount || 0), 0);
      const serviceIncomeUSDT = commissions
        .filter(c => c.status === 'completed')
        .reduce((sum, c) => sum + (c.usdtAmount || 0), 0);

      setTracking({
        l1Count: l1Referrals.length,
        l2Count: l2Referrals.length,
        serviceIncomeINR,
        serviceIncomeUSDT,
        dlxTotalEarned: dlxEarnedL1 + dlxEarnedL2,
        dlxTodayL1,
        dlxTodayL2,
        l1Referrals,
        l2Referrals
      });

    } catch (error) {
      console.error('Error fetching referral data:', error);
      setError(error.message || 'Failed to load referral data');
      addNotification('Failed to load referral data. Please try again.', 'error');
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchReferralData();
  }, [user?.uid]);

  useEffect(() => {
    fetchDlxWalletData();
  }, [user?.uid]);

  const refreshReferralData = async () => {
    await fetchReferralData(true);
  };

  // Generate referral link
  const generateReferralLink = (code) => genLink(code);

  // Copy to clipboard
  const copyToClipboard = async (text) => copyUtil(text);

  // Fetch DLX wallet data for current user
  const fetchDlxWalletData = async () => {
    if (!user?.uid) return;
    try {
      // Rewards earned (DLX)
      const rewardsRef = collection(db, 'rewards');
      const rewardsQuery = query(rewardsRef, where('userId', '==', user.uid));
      const rewardsSnapshot = await getDocs(rewardsQuery);
      const rewardsData = rewardsSnapshot.docs.map(doc => doc.data());
      const totalEarned = rewardsData.reduce((sum, r) => sum + (r.amount || 0), 0);

      // Withdrawals/deductions in DLX (including swaps)
      const withdrawalsRef = collection(db, 'withdrawals');
      const withdrawalsQuery = query(withdrawalsRef, where('userId', '==', user.uid), where('currency', '==', 'DLX'));
      const withdrawalsSnapshot = await getDocs(withdrawalsQuery);
      const withdrawalsData = withdrawalsSnapshot.docs.map(doc => doc.data());
      const totalWithdrawn = withdrawalsData.reduce((sum, w) => sum + (w.amount || 0), 0);

      // Stakes in DLX
      const stakesRef = collection(db, 'stakes');
      const stakesQuery = query(stakesRef, where('userId', '==', user.uid));
      const stakesSnapshot = await getDocs(stakesQuery);
      const stakesData = stakesSnapshot.docs.map(doc => doc.data());
      const totalStaked = stakesData.reduce((sum, s) => sum + (s.amount || 0), 0);

      const availableForSwap = Math.max(0, totalEarned - totalWithdrawn - totalStaked);

      // Swap history
      const swapsRef = collection(db, 'swaps');
      const swapsQuery = query(swapsRef, where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
      const swapsSnapshot = await getDocs(swapsQuery);
      const swaps = swapsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      setDlxWallet({
        totalEarned,
        totalWithdrawn,
        totalStaked,
        availableForSwap,
        swaps
      });
    } catch (e) {
      console.error('Failed to fetch DLX wallet data', e);
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const handleCopyReferralLink = async () => {
    if (!referralData.referralCode) return;
    
    const referralLink = generateReferralLink(referralData.referralCode);
    const success = await copyToClipboard(referralLink);
    
    if (success) {
      setCopied(true);
      addNotification('Referral link copied to clipboard!', 'success');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareReferralLink = async () => {
    if (!referralData.referralCode) return;
    
    const referralLink = generateReferralLink(referralData.referralCode);
    
    const ok = await shareReferralLink(referralLink, 'Join DigiLinex');
    if (!ok) {
      await copyToClipboard(referralLink);
      addNotification('Referral link copied to clipboard!', 'success');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: UserGroupIcon },
    { id: 'tracking', label: 'Tracking Dashboard', icon: TrophyIcon },
    { id: 'tree', label: 'Referral Tree', icon: UserGroupIcon },
    { id: 'referrals', label: 'My Referrals', icon: UserGroupIcon },
  ];

  if (isLoading && !referralData.referralCode) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-white mb-2">Loading Referrals</h2>
          <p className="text-gray-400">Fetching your referral data...</p>
        </div>
      </div>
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
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <UserGroupIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Referral & Earn – Track commissions and DLX mining rewards</h1>
              </div>
            </div>

            <button
              onClick={refreshReferralData}
              disabled={refreshing}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:from-gray-600 disabled:to-gray-600 text-white px-4 py-2 rounded-xl transition-all shadow-lg hover:shadow-purple-500/40 active:scale-[0.98]"
            >
              <ArrowPathIcon className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="crypto-card p-4 sm:p-5 mb-4 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <UserGroupIcon className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400 text-sm">Total Referrals (L1+L2)</span>
              </div>
              <p className="text-base font-semibold text-white">{tracking.l1Count + tracking.l2Count}</p>
              <p className="text-xs text-gray-400">L1: {tracking.l1Count} • L2: {tracking.l2Count}</p>
            </div>

            <div className="crypto-card p-4 sm:p-5 mb-4 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <CurrencyRupeeIcon className="w-5 h-5 text-green-400" />
                <span className="text-gray-400 text-sm">Service Income (INR/USDT)</span>
              </div>
              <p className="text-base font-semibold text-green-400">{fmtCurrency(tracking.serviceIncomeINR)} • {tracking.serviceIncomeUSDT.toFixed(4)} USDT</p>
            </div>

            <div className="crypto-card p-4 sm:p-5 mb-4 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <ClockIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-400 text-sm">Pending</span>
              </div>
              <p className="text-base font-semibold text-yellow-400">
                {fmtCurrency(referralData.pendingCommissions)}
              </p>
            </div>

            <div className="crypto-card p-4 sm:p-5 mb-4 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <TrophyIcon className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400 text-sm">Level</span>
              </div>
              <p className="text-base font-semibold text-purple-400">Level {referralData.level}</p>
            </div>

            <div className="crypto-card p-4 sm:p-5 mb-4 md:mb-0 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                <TrophyIcon className="w-5 h-5 text-cyan-400" />
                <span className="text-gray-400 text-sm">DLX Mining Rewards</span>
              </div>
              <p className="text-base font-semibold text-cyan-400">{tracking.dlxTotalEarned.toFixed(2)} DLX</p>
              <p className="text-xs text-gray-400">Today: {tracking.dlxTodayL1.toFixed(2)} DLX (L1) • {tracking.dlxTodayL2.toFixed(2)} DLX (L2)</p>
            </div>
          </div>

          {/* Referral Link Section */}
          <div className="crypto-card p-6 mb-6 rounded-2xl shadow-2xl shadow-purple-800/30">
            <h2 className="text-xl font-semibold text-white mb-4">Your Referral Link</h2>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex-1 w-full">
                <div className="flex items-center space-x-2 overflow-x-auto">
                  <input
                    type="text"
                    value={generateReferralLink(referralData.referralCode)}
                    readOnly
                    className="flex-1 px-4 py-3 bg-gray-800/80 border border-purple-500/40 focus:border-purple-400 rounded-2xl font-mono text-sm text-white shadow-inner overflow-x-auto whitespace-nowrap"
                  />
                  <button
                    onClick={handleCopyReferralLink}
                    className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-purple-500/40 active:scale-[0.98] ${
                      copied 
                        ? 'bg-green-600 text-white' 
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-500 hover:to-pink-500'
                    }`}
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="w-5 h-5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <ClipboardDocumentIcon className="w-5 h-5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-4 justify-center">
              <button
                onClick={handleShareReferralLink}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500 px-6 py-3 rounded-2xl flex items-center space-x-2 transition-all shadow-lg hover:shadow-blue-500/40 active:scale-[0.98]"
              >
                <ShareIcon className="w-5 h-5" />
                <span>Share</span>
              </button>
              <button
                onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Join DigiLinex and start earning! Use my referral link: ${generateReferralLink(referralData.referralCode)}`)}`)}
                className="bg-green-600 hover:bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-green-500/40 active:scale-[0.98]"
              >
                <span className="text-lg">💬</span>
              </button>
              <button
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Join DigiLinex with my referral link and start earning! ${generateReferralLink(referralData.referralCode)}`)}`)}
                className="bg-blue-500 hover:bg-blue-400 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-blue-500/40 active:scale-[0.98]"
              >
                <span className="text-lg">🐦</span>
              </button>
            </div>
          </div>

          {/* DLX Wallet Card */}
          <div className="crypto-card p-6 mb-6 rounded-2xl border border-purple-500/30 shadow-lg hover:scale-[1.01] transition-transform">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-700 ring-2 ring-purple-400/40 flex items-center justify-center">
                  <span className="text-white font-bold">DLX</span>
                </div>
                <h3 className="text-lg font-semibold text-white">DLX Wallet</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-purple-500/20">
                <p className="text-sm text-gray-400">Total DLX Earned</p>
                <p className="text-base font-semibold text-purple-300">{dlxWallet.totalEarned.toFixed(2)} DLX</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-purple-500/20">
                <p className="text-sm text-gray-400">Available for Swap</p>
                <p className="text-base font-semibold text-purple-300">{dlxWallet.availableForSwap.toFixed(2)} DLX</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-purple-500/20">
                <p className="text-sm text-gray-400">Conversion Rate</p>
                <p className="text-base font-semibold text-white">1 DLX = {DLX_TO_USDT_RATE} USDT</p>
              </div>
            </div>
            <div className="mt-4 flex justify-center">
              <button
                onClick={() => setSwapOpen(true)}
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-transform duration-200 hover:scale-105 shadow-lg shadow-purple-500/30"
              >
                Swap Now
              </button>
            </div>
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white mb-2">Swap History</h4>
              {dlxWallet.swaps.length > 0 ? (
                <>
                  <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full text-sm">
                      <thead>
                        <tr className="text-gray-400">
                          <th className="text-left py-2">Date</th>
                          <th className="text-left py-2">DLX</th>
                          <th className="text-left py-2">USDT</th>
                          <th className="text-left py-2">Rate</th>
                        </tr>
                      </thead>
                      <tbody className="text-white">
                        {dlxWallet.swaps.map(s => (
                          <tr key={s.id} className="border-t border-gray-700/60">
                            <td className="py-2">{s.createdAt?.toDate?.()?.toLocaleString?.() || ''}</td>
                            <td className="py-2">{(s.dlxAmount || 0).toFixed(2)} DLX</td>
                            <td className="py-2">{(s.usdtAmount || 0).toFixed(2)} USDT</td>
                            <td className="py-2">{(s.rate || DLX_TO_USDT_RATE)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="md:hidden space-y-3">
                    {dlxWallet.swaps.map(s => (
                      <div key={s.id} className="p-4 rounded-xl bg-white/5 border border-gray-700/40">
                        <div className="flex justify-between text-xs text-gray-400">
                          <span>Date</span>
                          <span>{s.createdAt?.toDate?.()?.toLocaleString?.() || ''}</span>
                        </div>
                        <div className="flex justify-between text-sm text-white mt-1">
                          <span>DLX</span>
                          <span>{(s.dlxAmount || 0).toFixed(2)} DLX</span>
                        </div>
                        <div className="flex justify-between text-sm text-white mt-1">
                          <span>USDT</span>
                          <span>{(s.usdtAmount || 0).toFixed(2)} USDT</span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-400 mt-1">
                          <span>Rate</span>
                          <span>{(s.rate || DLX_TO_USDT_RATE)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-xs text-gray-400">No swaps yet</p>
              )}
            </div>
          </div>

          {/* Swap Modal */}
          {swapOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
              <div className="w-full max-w-md rounded-xl bg-gray-900 border border-purple-500/30 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Swap DLX → USDT</h3>
                <p className="text-sm text-gray-400 mb-2">Rate: 1 DLX = {DLX_TO_USDT_RATE} USDT • Min: 10 DLX</p>
                <input
                  type="number"
                  min={10}
                  step={1}
                  value={swapAmount}
                  onChange={(e) => setSwapAmount(e.target.value)}
                  placeholder="Enter DLX amount"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <div className="flex items-center justify-between mt-3 text-sm">
                  <span className="text-gray-400">You will receive</span>
                  <span className="text-white font-semibold">{Math.max(0, Number(swapAmount || 0) * DLX_TO_USDT_RATE).toFixed(2)} USDT</span>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setSwapOpen(false)}
                    className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={async () => {
                      try {
                        const amt = Number(swapAmount || 0);
                        if (isNaN(amt) || amt < 10) {
                          addNotification('Minimum swap is 10 DLX', 'error');
                          return;
                        }
                        if (amt > dlxWallet.availableForSwap) {
                          addNotification('Insufficient DLX balance to swap', 'error');
                          return;
                        }
                        const usdt = amt * DLX_TO_USDT_RATE;
                        // Record DLX withdrawal for swap
                        await addDoc(collection(db, 'withdrawals'), {
                          userId: user.uid,
                          amount: amt,
                          currency: 'DLX',
                          type: 'swap',
                          status: 'completed',
                          createdAt: serverTimestamp()
                        });
                        // Credit Purchase Wallet
                        const userRef = doc(db, 'users', user.uid);
                        await updateDoc(userRef, { 'wallet.purchaseBalance': increment(usdt) });
                        // Add swap record
                        await addDoc(collection(db, 'swaps'), {
                          userId: user.uid,
                          dlxAmount: amt,
                          usdtAmount: usdt,
                          rate: DLX_TO_USDT_RATE,
                          createdAt: serverTimestamp()
                        });
                        // Add transaction ledger entry
                        await addDoc(collection(db, 'transactions'), {
                          userId: user.uid,
                          type: 'purchase_wallet_credit',
                          currency: 'USDT',
                          amount: usdt,
                          description: 'DLX → USDT swap credit to Purchase Wallet',
                          status: 'completed',
                          createdAt: serverTimestamp()
                        });
                        addNotification('Swap successful! USDT credited to Purchase Wallet.', 'success');
                        setSwapAmount('');
                        setSwapOpen(false);
                        await fetchDlxWalletData();
                      } catch (e) {
                        console.error('Swap failed', e);
                        addNotification('Swap failed. Please try again.', 'error');
                      }
                    }}
                    className="flex-1 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold"
                  >
                    Confirm Swap
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tab Navigation */}
          <div className="crypto-card p-1">
            <div className="flex space-x-1 overflow-x-auto snap-x snap-mandatory px-2 -mx-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 whitespace-nowrap snap-start ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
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
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Level Benefits */}
                <div className="crypto-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Level Benefits</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">20% commission on direct (L1) purchases</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">5% commission on indirect (L2) purchases</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">Instant payouts to wallet</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">Performance bonuses at higher levels</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span className="text-gray-300">DLX mining rewards: 2 DLX/day (L1), 0.5 DLX/day (L2)</span>
                    </div>
                  </div>
                </div>

                {/* How It Works */}
                <div className="crypto-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">How It Works</h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        1
                      </div>
                      <div>
                        <h4 className="font-medium text-white">Share Your Link</h4>
                        <p className="text-sm text-gray-400">
                          Share your unique referral link with friends and family
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        2
                      </div>
                      <div>
                        <h4 className="font-medium text-white">They Sign Up</h4>
                        <p className="text-sm text-gray-400">
                          When someone signs up using your link, they become your referral
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        3
                      </div>
                      <div>
                        <h4 className="font-medium text-white">Earn Commission</h4>
                        <p className="text-sm text-gray-400">
                          Earn 20% (L1) and 5% (L2) commission on purchases; mining rewards accrue daily
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tracking' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Daily DLX Rewards Card */}
                <div className="crypto-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Daily DLX Rewards</h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-cyan-500/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-300">Level 1</span>
                        <span className="text-sm font-semibold text-cyan-300">{tracking.dlxTodayL1.toFixed(2)} DLX today</span>
                      </div>
                      <div className="w-full bg-gray-700/60 rounded-full h-2">
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full" style={{ width: `${Math.min(100, ((tracking.l1Count ? (tracking.dlxTotalEarned) : 0) / ((tracking.l1Count || 1) * 10)) * 100)}%` }}></div>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">2 DLX/day per L1 referral until 10 DLX complete</p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-purple-500/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-300">Level 2</span>
                        <span className="text-sm font-semibold text-purple-300">{tracking.dlxTodayL2.toFixed(2)} DLX today</span>
                      </div>
                      <div className="w-full bg-gray-700/60 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: `${Math.min(100, ((tracking.l2Count ? (tracking.dlxTotalEarned) : 0) / ((tracking.l2Count || 1) * 10)) * 100)}%` }}></div>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">0.5 DLX/day per L2 referral until 10 DLX complete</p>
                    </div>
                  </div>
                </div>

                {/* Income Summary */}
                <div className="crypto-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Income Summary</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-green-500/20">
                      <p className="text-sm text-gray-400">Service Income (INR)</p>
                      <p className="text-xl font-bold text-green-400">{fmtCurrency(tracking.serviceIncomeINR)}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-green-500/20">
                      <p className="text-sm text-gray-400">Service Income (USDT)</p>
                      <p className="text-xl font-bold text-green-400">{tracking.serviceIncomeUSDT.toFixed(4)} USDT</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-cyan-500/20">
                      <p className="text-sm text-gray-400">DLX Earned (Total)</p>
                      <p className="text-xl font-bold text-cyan-400">{tracking.dlxTotalEarned.toFixed(2)} DLX</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-cyan-500/20">
                      <p className="text-sm text-gray-400">DLX Today</p>
                      <p className="text-xl font-bold text-cyan-400">{(tracking.dlxTodayL1 + tracking.dlxTodayL2).toFixed(2)} DLX</p>
                    </div>
                  </div>
                </div>
                
                {/* Detailed Tracking Table */}
                <div className="crypto-card p-6 lg:col-span-2">
                  <h3 className="text-lg font-semibold text-white mb-4">Detailed Referral Tracking</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                      <thead className="bg-gray-800">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Referral</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Level</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Activity</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Earned (DLX)</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Join Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-gray-900 divide-y divide-gray-700">
                        {[
                          ...tracking.l1Referrals.map(r => ({ ...r, _level: 1 })),
                          ...tracking.l2Referrals.map(r => ({ ...r, _level: 2 }))
                        ].map((ref) => {
                          const rate = ref._level === 1 ? 2 : 0.5;
                          const { credited } = computeDailyDlxProgress(ref.createdAt, rate, 10);
                          const name = ref.displayName || ref.name || ref.email || 'User';
                          const email = ref.email || '';
                          const joined = ref.createdAt?.toDate?.()?.toLocaleDateString() || 'Recent';
                          const activity = ref.hasPurchased ? 'Service Purchased' : 'Mining Active';
                          const status = credited > 0 ? 'Credited' : 'Pending';
                          return (
                            <tr key={`${ref.id}-${ref._level}`}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-white">{name}</div>
                                {email && <div className="text-xs text-gray-400">{email}</div>}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">L{ref._level}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{activity}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-cyan-400">{credited.toFixed(2)} DLX</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{joined}</td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                  status === 'Credited' ? 'bg-green-900 text-green-200' : 'bg-yellow-900 text-yellow-200'
                                }`}>{status}</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tree' && (
              <div className="crypto-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Referral Tree View (2-Level)</h3>
                <div className="space-y-6">
                  {tracking.l1Referrals.length === 0 ? (
                    <div className="text-center py-8">
                      <UserGroupIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-white mb-2">No referrals yet</h3>
                      <p className="text-gray-400">Share your referral link to start earning!</p>
                    </div>
                  ) : (
                    tracking.l1Referrals.map(l1 => (
                      <div key={l1.id} className="p-4 rounded-xl bg-white/5 border border-gray-700">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white font-semibold">{l1.name || l1.displayName || l1.email || l1.id}</p>
                            <p className="text-xs text-gray-400">Level 1</p>
                          </div>
                          <span className="text-xs px-2 py-1 rounded-full bg-green-900 text-green-200">{l1.hasPurchased ? 'Purchased' : 'Mining Active'}</span>
                        </div>
                        <div className="mt-4 ml-6 border-l border-gray-700 pl-6">
                          {tracking.l2Referrals.filter(r => r.referredBy === l1.id).length > 0 ? (
                            tracking.l2Referrals.filter(r => r.referredBy === l1.id).map(l2 => (
                              <div key={l2.id} className="py-2">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="text-white">{l2.name || l2.displayName || l2.email || l2.id}</p>
                                    <p className="text-xs text-gray-400">Level 2</p>
                                  </div>
                                  <span className="text-xs px-2 py-1 rounded-full bg-green-900 text-green-200">{l2.hasPurchased ? 'Purchased' : 'Mining Active'}</span>
                                </div>
                              </div>
                            ))
                          ) : (
                            <p className="text-xs text-gray-500">No level 2 referrals under this user</p>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'referrals' && (
              <div className="crypto-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  My Referrals ({referralData.referrals.length})
                </h3>
                {referralData.referrals.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                      <thead className="bg-gray-800">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                            User
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Join Date
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Commission Earned
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-gray-900 divide-y divide-gray-700">
                        {referralData.referrals.map((referral) => (
                          <tr key={referral.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                                  <span className="text-white font-semibold">
                                    {referral.displayName?.charAt(0) || 'U'}
                                  </span>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-white">
                                    {referral.displayName || 'Anonymous User'}
                                  </div>
                                  <div className="text-sm text-gray-400">
                                    {referral.email}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                              {referral.createdAt?.toDate?.()?.toLocaleDateString() || 'Recent'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                referral.hasPurchased 
                                  ? 'bg-green-900 text-green-200'
                                  : 'bg-yellow-900 text-yellow-200'
                              }`}>
                                {referral.hasPurchased ? 'Active' : 'Pending'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                              {formatCurrency(referral.commissionEarned || 0)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <UserGroupIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">
                      No referrals yet
                    </h3>
                    <p className="text-gray-400">
                      Start sharing your referral link to earn commissions!
                    </p>
                  </div>
                )}
              </div>
            )}

            

            
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Referrals;