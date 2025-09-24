import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { collection, getDocs, query, where, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import '../styles/crypto-theme.css';

const Levels = () => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const [userLevel, setUserLevel] = useState(null);
  const [referralCount, setReferralCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // Level system configuration
  const levels = [
    {
      id: 1,
      name: 'Bronze',
      minReferrals: 0,
      maxReferrals: 4,
      color: 'from-amber-600 to-amber-800',
      icon: '🥉',
      benefits: [
        'Basic dashboard access',
        'Daily reward: 10 DLX',
        'Referral bonus: 5%',
        'Basic support'
      ],
      description: 'Start your journey with DigiLinex'
    },
    {
      id: 2,
      name: 'Silver',
      minReferrals: 5,
      maxReferrals: 14,
      color: 'from-gray-400 to-gray-600',
      icon: '🥈',
      benefits: [
        'Enhanced dashboard features',
        'Daily reward: 15 DLX',
        'Referral bonus: 8%',
        'Priority support',
        'Monthly bonus rewards'
      ],
      description: 'Unlock enhanced features and better rewards'
    },
    {
      id: 3,
      name: 'Gold',
      minReferrals: 15,
      maxReferrals: 49,
      color: 'from-yellow-400 to-yellow-600',
      icon: '🥇',
      benefits: [
        'Advanced analytics',
        'Daily reward: 25 DLX',
        'Referral bonus: 12%',
        'VIP support',
        'Weekly bonus rewards',
        'Exclusive promotions'
      ],
      description: 'Access premium features and exclusive benefits'
    },
    {
      id: 4,
      name: 'Platinum',
      minReferrals: 50,
      maxReferrals: 99,
      color: 'from-purple-400 to-purple-600',
      icon: '💎',
      benefits: [
        'Full platform access',
        'Daily reward: 40 DLX',
        'Referral bonus: 15%',
        'Dedicated account manager',
        'Daily bonus rewards',
        'Early access to new features',
        'Custom withdrawal limits'
      ],
      description: 'Elite status with maximum benefits'
    },
    {
      id: 5,
      name: 'Diamond',
      minReferrals: 100,
      maxReferrals: Infinity,
      color: 'from-cyan-400 to-blue-600',
      icon: '💠',
      benefits: [
        'Ultimate platform privileges',
        'Daily reward: 60 DLX',
        'Referral bonus: 20%',
        'Personal success coach',
        'Hourly bonus rewards',
        'Beta testing access',
        'Unlimited withdrawals',
        'Revenue sharing program'
      ],
      description: 'The highest tier with unlimited potential'
    }
  ];

  useEffect(() => {
    if (currentUser) {
      fetchUserLevelData();
    }
  }, [currentUser]);

  const fetchUserLevelData = async () => {
    try {
      setLoading(true);
      
      // Get user's referral count
      const referralsQuery = query(
        collection(db, 'referrals'),
        where('referrerId', '==', currentUser.uid)
      );
      
      const referralsSnapshot = await getDocs(referralsQuery);
      const count = referralsSnapshot.size;
      setReferralCount(count);
      
      // Determine user level based on referral count
      const currentLevel = levels.find(level => 
        count >= level.minReferrals && count <= level.maxReferrals
      ) || levels[0];
      
      setUserLevel(currentLevel);
      
    } catch (error) {
      console.error('Error fetching user level data:', error);
      addNotification('Failed to fetch level data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const getProgressToNextLevel = () => {
    if (!userLevel) return { progress: 0, nextLevel: null, needed: 0 };
    
    const nextLevel = levels.find(level => level.id === userLevel.id + 1);
    if (!nextLevel) return { progress: 100, nextLevel: null, needed: 0 };
    
    const currentProgress = referralCount - userLevel.minReferrals;
    const totalNeeded = nextLevel.minReferrals - userLevel.minReferrals;
    const progress = Math.min((currentProgress / totalNeeded) * 100, 100);
    const needed = Math.max(nextLevel.minReferrals - referralCount, 0);
    
    return { progress, nextLevel, needed };
  };

  const { progress, nextLevel, needed } = getProgressToNextLevel();

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
          <span className="ml-3 text-gray-400">Loading level data...</span>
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
            <h1 className="text-3xl font-bold text-white text-glow">Membership Levels</h1>
            <p className="text-gray-400 mt-1">Track your progress and unlock exclusive benefits</p>
          </div>
        </div>

        {/* Current Level Card */}
        {userLevel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="crypto-card crypto-card-glow p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center space-x-6 mb-6 lg:mb-0">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${userLevel.color} flex items-center justify-center text-4xl shadow-lg`}>
                  {userLevel.icon}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {userLevel.name} Level
                  </h2>
                  <p className="text-gray-400 mb-2">{userLevel.description}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-cyan-400">
                      {referralCount} Referrals
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-green-400">
                      Level {userLevel.id}
                    </span>
                  </div>
                </div>
              </div>
              
              {nextLevel && (
                <div className="lg:w-80">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Progress to {nextLevel.name}</span>
                    <span className="text-cyan-400">{Math.round(progress)}%</span>
                  </div>
                  <div className="crypto-progress-bar mb-2">
                    <motion.div
                      className="crypto-progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-xs text-gray-500">
                    {needed > 0 ? `${needed} more referrals needed` : 'Level completed!'}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Level Benefits */}
        {userLevel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="crypto-card p-6"
          >
            <h3 className="text-xl font-bold text-white mb-4">Your Current Benefits</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userLevel.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  <span className="text-gray-300">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* All Levels Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-bold text-white">All Membership Levels</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {levels.map((level, index) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`crypto-card p-6 relative overflow-hidden ${
                  userLevel?.id === level.id ? 'crypto-card-glow ring-2 ring-cyan-400' : ''
                }`}
              >
                {userLevel?.id === level.id && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-cyan-400 text-black text-xs px-2 py-1 rounded-full font-medium">
                      Current
                    </span>
                  </div>
                )}
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${level.color} flex items-center justify-center text-2xl`}>
                    {level.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{level.name}</h4>
                    <p className="text-sm text-gray-400">
                      {level.minReferrals === 0 ? '0' : level.minReferrals}
                      {level.maxReferrals === Infinity ? '+' : `-${level.maxReferrals}`} referrals
                    </p>
                  </div>
                </div>
                
                <p className="text-gray-400 text-sm mb-4">{level.description}</p>
                
                <div className="space-y-2">
                  <h5 className="text-sm font-medium text-white">Benefits:</h5>
                  {level.benefits.slice(0, 3).map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                      <span className="text-xs text-gray-400">{benefit}</span>
                    </div>
                  ))}
                  {level.benefits.length > 3 && (
                    <p className="text-xs text-gray-500">
                      +{level.benefits.length - 3} more benefits
                    </p>
                  )}
                </div>
                
                {userLevel?.id < level.id && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Progress</span>
                      <span>
                        {referralCount}/{level.minReferrals}
                      </span>
                    </div>
                    <div className="crypto-progress-bar mt-2">
                      <div
                        className="crypto-progress-fill"
                        style={{
                          width: `${Math.min((referralCount / level.minReferrals) * 100, 100)}%`
                        }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Level Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="crypto-card p-6"
        >
          <h3 className="text-xl font-bold text-white mb-4">How to Level Up</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-white mb-2">Invite Friends</h4>
              <p className="text-gray-400 text-sm">
                Share your referral link and invite friends to join DigiLinex
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-white mb-2">Complete Referrals</h4>
              <p className="text-gray-400 text-sm">
                Ensure your referrals complete their registration and verification
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h4 className="text-lg font-medium text-white mb-2">Level Up</h4>
              <p className="text-gray-400 text-sm">
                Automatically advance to the next level and unlock new benefits
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default Levels;