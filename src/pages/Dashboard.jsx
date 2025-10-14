import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Medal, Coins, Wallet, BarChart3 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, query, where, orderBy, limit } from 'firebase/firestore';
import { db } from '../firebase/config';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import OrderModal from '../components/Dashboard/OrderModal';
import SummaryCard from '../components/Dashboard/SummaryCard';
import ChartComponent from '../components/Dashboard/ChartComponent';
import RecentActivity from '../components/Dashboard/RecentActivity';
import WeatherWidget from '../components/Dashboard/WeatherWidget';
import CryptoPriceWidget from '../components/Dashboard/CryptoPriceWidget';
import NewsFeedWidget from '../components/Dashboard/NewsFeedWidget';
import ResponsiveGrid from '../components/Dashboard/ResponsiveGrid';
import TouchOptimizedCard from '../components/Dashboard/TouchOptimizedCard';
import CalendarWidget from '../components/Dashboard/CalendarWidget';

import ServicesSection from '../components/Services/ServicesSection';
import '../styles/crypto-theme.css';

const Dashboard = ({ isSidebarOpen }) => {
  const { currentUser } = useAuth();
  const { addNotification } = useApp();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(true);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    totalUsers: 0,
    activeReferrals: 0,
    totalEarnings: 0,
    claimedRewards: 0,
    recentActivities: [],
    userLevel: 'Bronze',
    levelProgress: 0,
    monthlyGoal: 0,
    referralProgress: 0
  });

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!currentUser) {
        navigate('/login');
        return;
      }

      try {
        setLoading(true);
        
        // Fetch user's referrals
        const referralsQuery = query(
          collection(db, 'referrals'),
          where('referrerId', '==', currentUser.uid)
        );
        const referralsSnapshot = await getDocs(referralsQuery);
        const referralCount = referralsSnapshot.size;
        
        // Fetch user's rewards
        const rewardsQuery = query(
          collection(db, 'rewards'),
          where('userId', '==', currentUser.uid)
        );
        const rewardsSnapshot = await getDocs(rewardsQuery);
        const totalRewards = rewardsSnapshot.docs.reduce((sum, doc) => sum + (doc.data().amount || 0), 0);
        
        // Fetch user's withdrawals
        const withdrawalsQuery = query(
          collection(db, 'withdrawals'),
          where('userId', '==', currentUser.uid)
        );
        const withdrawalsSnapshot = await getDocs(withdrawalsQuery);
        const totalWithdrawals = withdrawalsSnapshot.docs.reduce((sum, doc) => sum + (doc.data().amount || 0), 0);
        
        // Fetch recent activities (last 5)
        const activitiesQueries = [
          { collection: 'rewards', type: 'reward' },
          { collection: 'referrals', type: 'referral' },
          { collection: 'withdrawals', type: 'withdrawal' }
        ];
        
        let allActivities = [];
        for (const { collection: collectionName, type } of activitiesQueries) {
          try {
            const q = query(
              collection(db, collectionName),
              where('userId', '==', currentUser.uid),
              orderBy('createdAt', 'desc'),
              limit(3)
            );
            const snapshot = await getDocs(q);
            const docs = snapshot.docs.map(doc => ({
              id: doc.id,
              type,
              ...doc.data(),
              createdAt: doc.data().createdAt?.toDate() || new Date()
            }));
            allActivities = [...allActivities, ...docs];
          } catch (error) {
            console.warn(`Error fetching ${collectionName}:`, error);
          }
        }
        
        // Sort and limit activities
        allActivities.sort((a, b) => b.createdAt - a.createdAt);
        allActivities = allActivities.slice(0, 5);
        
        // Calculate user level based on referrals
        let userLevel = 'Bronze';
        let levelProgress = 0;
        if (referralCount >= 100) {
          userLevel = 'Diamond';
          levelProgress = 100;
        } else if (referralCount >= 50) {
          userLevel = 'Platinum';
          levelProgress = Math.min((referralCount / 100) * 100, 100);
        } else if (referralCount >= 15) {
          userLevel = 'Gold';
          levelProgress = Math.min((referralCount / 50) * 100, 100);
        } else if (referralCount >= 5) {
          userLevel = 'Silver';
          levelProgress = Math.min((referralCount / 15) * 100, 100);
        } else {
          userLevel = 'Bronze';
          levelProgress = Math.min((referralCount / 5) * 100, 100);
        }
        
        // Calculate monthly goal progress (example: 10 referrals per month)
        const monthlyGoal = Math.min((referralCount / 10) * 100, 100);
        
        setDashboardData({
          totalUsers: referralCount,
          activeReferrals: referralCount,
          totalEarnings: totalRewards - totalWithdrawals,
          claimedRewards: totalRewards,
          recentActivities: allActivities,
          userLevel,
          levelProgress,
          monthlyGoal,
          referralProgress: levelProgress
        });
        
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        addNotification('Failed to load dashboard data', 'error');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [currentUser, navigate, addNotification]);

  // Summary Cards Data
  const summaryCards = [
    {
      title: 'Total Referrals',
      value: dashboardData.totalUsers.toString(),
      change: '+12%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Current Level',
      value: dashboardData.userLevel,
      change: '+5%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    },
    {
      title: 'Total Earnings',
      value: `${dashboardData.totalEarnings.toFixed(2)} DLX`,
      change: '+18%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    },
    {
      title: 'Claimed Rewards',
      value: `${dashboardData.claimedRewards.toFixed(2)} DLX`,
      change: '+7%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    }
    ];

    // Quick Actions
  const quickActions = [
    {
      title: 'Claim Reward',
      description: 'Claim your daily rewards',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      ),
      action: () => navigate('/rewards'),
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Invite User',
      description: 'Refer new members',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      ),
      action: () => navigate('/referrals'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'View Wallet',
      description: 'Check your balance',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
      action: () => navigate('/wallet'),
      color: 'from-purple-500 to-pink-500'
    }
  ];

  // Services Data
  const services = [
    {
      id: 1,
      name: 'Blockchain & Crypto Solution',
      description: 'Complete blockchain development services including smart contracts, DeFi protocols, and crypto trading platforms.',
      commission: 25,
      referralLink: `https://digilinex.com/services/blockchain?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 2,
      name: 'Modern Website Development',
      description: 'Responsive, fast, and SEO-optimized websites built with the latest technologies and modern design principles.',
      commission: 20,
      referralLink: `https://digilinex.com/services/website?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 3,
      name: 'Chatbot Development',
      description: 'AI-powered chatbots for customer service, lead generation, and automated business processes.',
      commission: 22,
      referralLink: `https://digilinex.com/services/chatbot?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    {
      id: 4,
      name: 'MLM Plan Development',
      description: 'Complete MLM software solutions with compensation plans, genealogy trees, and commission tracking.',
      commission: 30,
      referralLink: `https://digilinex.com/services/mlm?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      id: 5,
      name: 'Mobile Application',
      description: 'Cross-platform mobile apps for iOS and Android with native performance and modern UI/UX.',
      commission: 25,
      referralLink: `https://digilinex.com/services/mobile?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v16a1 1 0 001 1z" />
        </svg>
      )
    },
    {
      id: 6,
      name: 'Business Automation',
      description: 'Streamline your business processes with custom automation solutions and workflow optimization.',
      commission: 20,
      referralLink: `https://digilinex.com/services/automation?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 7,
      name: 'Telegram Bot',
      description: 'Custom Telegram bots for community management, trading signals, and automated customer support.',
      commission: 18,
      referralLink: `https://digilinex.com/services/telegram?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      )
    },
    {
      id: 8,
      name: 'Secure Crypto Wallet',
      description: 'Multi-currency crypto wallets with advanced security features and seamless user experience.',
      commission: 28,
      referralLink: `https://digilinex.com/services/wallet?ref=${currentUser?.uid}`,
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      )
    }
  ];

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      addNotification('Link copied to clipboard!', 'success');
    } catch (err) {
      console.error('Failed to copy: ', err);
      addNotification('Failed to copy link', 'error');
    }
  };

  const handleGetService = (serviceId) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      window.open(service.referralLink, '_blank');
    }
  };

  const handleLearnMore = (serviceId) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      addNotification(`Learn more about ${service.name}`, 'info');
    }
  };

  // Recent Activities
  const recentActivities = [
    {
      type: 'referral',
      message: 'New user joined through your referral',
      time: '2 hours ago',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
        </svg>
      )
    },
    {
      type: 'reward',
      message: 'Daily reward claimed successfully',
      time: '1 day ago',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    },
    {
      type: 'transaction',
      message: 'Withdrawal request processed',
      time: '3 days ago',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  return (
    <DashboardLayout>
      {loading ? (
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-400">Loading dashboard...</p>
          </div>
        </div>
      ) : (
      <div className="space-y-6 lg:space-y-8 p-4 sm:p-6 lg:p-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center lg:text-left max-w-6xl mx-auto"
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 sm:mb-4">
            Welcome back, {currentUser?.displayName || 'User'}!
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl">
            Here’s what’s happening with your Digilinex account today.
          </p>
        </motion.div>

        {/* Stats Overview - 2x2 on desktop, single column on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
        >
          {/* Current Level */}
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-cyan-400/20 hover:border-cyan-400/40 shadow-[0_0_30px_rgba(88,111,255,0.15)] hover:shadow-[0_0_40px_rgba(88,111,255,0.25)] transition p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600/80 flex items-center justify-center ring-2 ring-purple-400/30">
                <Medal className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg sm:text-xl font-semibold">Current Level</h3>
                <p className="text-xs sm:text-sm text-gray-400">Higher level = higher service commission %</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-[0_0_12px_rgba(124,77,255,0.5)]">
                {dashboardData.userLevel}
              </span>
            </div>
          </div>

          {/* Total Earnings (DLX) */}
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-cyan-400/20 hover:border-cyan-400/40 shadow-[0_0_30px_rgba(88,111,255,0.15)] hover:shadow-[0_0_40px_rgba(88,111,255,0.25)] transition p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600/80 flex items-center justify-center ring-2 ring-cyan-400/30">
                <div className="absolute inset-0 rounded-xl blur-md bg-cyan-400/30 animate-pulse" />
                <Coins className="w-6 h-6 text-white relative" />
              </div>
              <div>
                <h3 className="text-white text-lg sm:text-xl font-semibold">Total Earnings (DLX)</h3>
                <p className="text-xs sm:text-sm text-gray-400">Your mined DLX to date</p>
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-cyan-300">
              {dashboardData.claimedRewards.toFixed(2)} DLX
            </div>
          </div>

          {/* Available USDT */}
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-purple-400/20 hover:border-purple-400/40 shadow-[0_0_30px_rgba(124,77,255,0.15)] hover:shadow-[0_0_40px_rgba(124,77,255,0.25)] transition p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600/80 flex items-center justify-center ring-2 ring-purple-400/30">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg sm:text-xl font-semibold">Available USDT</h3>
                <p className="text-xs sm:text-sm text-gray-400">Total earned from service sales</p>
              </div>
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-purple-300">
              {dashboardData.totalEarnings.toFixed(2)} USDT
            </div>
          </div>

          {/* Level Progress */}
          <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-blue-400/20 hover:border-blue-400/40 shadow-[0_0_30px_rgba(64,118,255,0.15)] hover:shadow-[0_0_40px_rgba(64,118,255,0.25)] transition p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600/80 flex items-center justify-center ring-2 ring-blue-400/30">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white text-lg sm:text-xl font-semibold">Level Progress</h3>
                <p className="text-xs sm:text-sm text-gray-400">Complete more referrals or sell more services to level up.</p>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div className="w-full bg-gray-700/60 rounded-full h-2 sm:h-3">
                <div 
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 sm:h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${dashboardData.levelProgress}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="text-gray-400">{dashboardData.userLevel} → Diamond</span>
                <span className="text-gray-300">{dashboardData.levelProgress.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Services Section */}
        <div className="max-w-6xl mx-auto">
          <ServicesSection isSidebarOpen={isSidebarOpen} />
        </div>

        </div>
        )}

      {/* Order Modal */}
      <OrderModal
        isOpen={orderModalOpen}
        onClose={() => {
          setOrderModalOpen(false);
          setSelectedService(null);
        }}
        service={selectedService}
      />
    </DashboardLayout>
  );
};

export default Dashboard;