import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { doc, getDoc, collection, query, where, orderBy, getDocs, limit } from 'firebase/firestore';
import { db } from '../firebase/config';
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

      // Fetch referrals made by this user
      const referralsRef = collection(db, 'users');
      const referralsQuery = query(
        referralsRef,
        where('referredBy', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const referralsSnapshot = await getDocs(referralsQuery);
      const referrals = referralsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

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
      if (referrals.length >= 50) level = 5;
      else if (referrals.length >= 25) level = 4;
      else if (referrals.length >= 10) level = 3;
      else if (referrals.length >= 5) level = 2;

      setReferralData({
        referralCode,
        totalReferrals: referrals.length,
        totalEarnings,
        pendingCommissions,
        level,
        referrals: referrals.slice(0, 10), // Latest 10 referrals
        commissions: commissions.slice(0, 10) // Latest 10 commissions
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

  const refreshReferralData = async () => {
    await fetchReferralData(true);
  };

  // Generate referral link
  const generateReferralLink = (code) => {
    return `${window.location.origin}/signup?ref=${code}`;
  };

  // Copy to clipboard
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('Failed to copy: ', err);
      return false;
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
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join DigiLinex',
          text: 'Join DigiLinex with my referral link and start earning!',
          url: referralLink
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback to copying
      await copyToClipboard(referralLink);
      addNotification('Referral link copied to clipboard!', 'success');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: UserGroupIcon },
    { id: 'referrals', label: 'My Referrals', icon: UserGroupIcon },
    { id: 'commissions', label: 'Commissions', icon: CurrencyRupeeIcon },
    { id: 'leaderboard', label: 'Leaderboard', icon: TrophyIcon }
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
                <h1 className="text-2xl md:text-3xl font-bold text-white">Referral Program</h1>
                <p className="text-gray-400">Earn commissions by referring new users</p>
              </div>
            </div>

            <button
              onClick={refreshReferralData}
              disabled={refreshing}
              className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowPathIcon className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <UserGroupIcon className="w-5 h-5 text-blue-400" />
                <span className="text-gray-400 text-sm">Total Referrals</span>
              </div>
              <p className="text-xl font-bold text-white">{referralData.totalReferrals}</p>
            </div>

            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <CurrencyRupeeIcon className="w-5 h-5 text-green-400" />
                <span className="text-gray-400 text-sm">Total Earnings</span>
              </div>
              <p className="text-xl font-bold text-green-400">
                {formatCurrency(referralData.totalEarnings)}
              </p>
            </div>

            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <ClockIcon className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-400 text-sm">Pending</span>
              </div>
              <p className="text-xl font-bold text-yellow-400">
                {formatCurrency(referralData.pendingCommissions)}
              </p>
            </div>

            <div className="crypto-card p-4">
              <div className="flex items-center space-x-2 mb-2">
                <TrophyIcon className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400 text-sm">Level</span>
              </div>
              <p className="text-xl font-bold text-purple-400">Level {referralData.level}</p>
            </div>
          </div>

          {/* Referral Link Section */}
          <div className="crypto-card p-6 mb-6">
            <h2 className="text-xl font-semibold text-white mb-4">Your Referral Link</h2>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="flex-1 w-full">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={generateReferralLink(referralData.referralCode)}
                    readOnly
                    className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg font-mono text-sm text-white"
                  />
                  <button
                    onClick={handleCopyReferralLink}
                    className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                      copied 
                        ? 'bg-green-600 text-white' 
                        : 'bg-purple-600 hover:bg-purple-500 text-white'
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
            
            <div className="flex flex-wrap gap-3 mt-4">
              <button
                onClick={handleShareReferralLink}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2 transition-all"
              >
                <ShareIcon className="w-5 h-5" />
                <span>Share</span>
              </button>
              <button
                onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Join DigiLinex and start earning! Use my referral link: ${generateReferralLink(referralData.referralCode)}`)}`)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all"
              >
                <span>💬</span>
                <span>WhatsApp</span>
              </button>
              <button
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Join DigiLinex with my referral link and start earning! ${generateReferralLink(referralData.referralCode)}`)}`)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all"
              >
                <span>🐦</span>
                <span>Twitter</span>
              </button>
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
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Level Benefits */}
                <div className="crypto-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Level Benefits</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">10% commission on first purchase</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">5% commission on recurring purchases</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">Instant payouts to wallet</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-300">Performance bonuses at higher levels</span>
                    </div>
                  </div>
                </div>

                {/* How It Works */}
                <div className="crypto-card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">How It Works</h3>
                  <div className="space-y-4">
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
                          Earn 10% commission on their first purchase, paid instantly
                        </p>
                      </div>
                    </div>
                  </div>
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

            {activeTab === 'commissions' && (
              <div className="crypto-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Commission History
                </h3>
                {referralData.commissions.length > 0 ? (
                  <div className="space-y-4">
                    {referralData.commissions.map((commission) => (
                      <div
                        key={commission.id}
                        className="flex items-center justify-between p-4 bg-gray-800 rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            commission.status === 'completed' 
                              ? 'bg-green-900 text-green-400'
                              : 'bg-yellow-900 text-yellow-400'
                          }`}>
                            {commission.status === 'completed' ? '✓' : '⏳'}
                          </div>
                          <div>
                            <div className="font-medium text-white">
                              Commission from {commission.referredUserName || 'User'}
                            </div>
                            <div className="text-sm text-gray-400">
                              {commission.createdAt?.toDate?.()?.toLocaleDateString() || 'Recent'}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-green-400">
                            +{formatCurrency(commission.amount)}
                          </div>
                          <div className={`text-xs capitalize ${
                            commission.status === 'completed' 
                              ? 'text-green-400'
                              : 'text-yellow-400'
                          }`}>
                            {commission.status}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CurrencyRupeeIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">
                      No commissions yet
                    </h3>
                    <p className="text-gray-400">
                      Commissions will appear here when your referrals make purchases
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'leaderboard' && (
              <div className="crypto-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Top Earners
                </h3>
                <div className="text-center py-8">
                  <TrophyIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-white mb-2">
                    Coming Soon
                  </h3>
                  <p className="text-gray-400">
                    Leaderboard will be available soon to showcase top performers
                  </p>
                </div>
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