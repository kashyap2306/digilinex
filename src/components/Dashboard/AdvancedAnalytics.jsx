import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdvancedAnalytics = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('7d');
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState({});

  // Mock analytics data
  const mockAnalyticsData = {
    overview: {
      totalRevenue: 125430.50,
      revenueGrowth: 12.5,
      totalUsers: 8945,
      userGrowth: 8.2,
      conversionRate: 3.4,
      conversionGrowth: 0.8,
      avgOrderValue: 89.50,
      aovGrowth: -2.1
    },
    performance: {
      pageViews: 45230,
      uniqueVisitors: 12450,
      bounceRate: 32.5,
      avgSessionDuration: 245, // seconds
      pagesPerSession: 3.2,
      loadTime: 1.8 // seconds
    },
    engagement: {
      dailyActiveUsers: 2340,
      weeklyActiveUsers: 8945,
      monthlyActiveUsers: 25670,
      retentionRate: 68.5,
      churnRate: 4.2,
      lifetimeValue: 450.30
    },
    conversion: {
      funnelData: [
        { stage: 'Visitors', count: 12450, percentage: 100 },
        { stage: 'Sign-ups', count: 3420, percentage: 27.5 },
        { stage: 'Activated', count: 2890, percentage: 23.2 },
        { stage: 'Purchased', count: 425, percentage: 3.4 },
        { stage: 'Retained', count: 291, percentage: 2.3 }
      ],
      topSources: [
        { source: 'Organic Search', conversions: 145, rate: 4.2 },
        { source: 'Social Media', conversions: 89, rate: 3.8 },
        { source: 'Direct', conversions: 67, rate: 5.1 },
        { source: 'Email', conversions: 124, rate: 8.9 }
      ]
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'performance', name: 'Performance', icon: '⚡' },
    { id: 'engagement', name: 'Engagement', icon: '👥' },
    { id: 'conversion', name: 'Conversion', icon: '🎯' }
  ];

  const timeRanges = [
    { id: '24h', name: '24H' },
    { id: '7d', name: '7D' },
    { id: '30d', name: '30D' },
    { id: '90d', name: '90D' }
  ];

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setAnalyticsData(mockAnalyticsData);
      setLoading(false);
    };

    fetchAnalytics();
  }, [timeRange]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getGrowthColor = (growth) => {
    return growth >= 0 ? 'text-green-400' : 'text-red-400';
  };

  const getGrowthIcon = (growth) => {
    return growth >= 0 ? '↗️' : '↘️';
  };

  const generateSparkline = (data, color = '#06b6d4') => {
    const width = 80;
    const height = 30;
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

    return (
      <svg width={width} height={height} className="inline-block">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`${path} L ${width} ${height} L 0 ${height} Z`}
          fill={`url(#gradient-${color})`}
        />
        <path
          d={path}
          stroke={color}
          strokeWidth="2"
          fill="none"
        />
      </svg>
    );
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6"
      >
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-gray-700 rounded w-1/3"></div>
          <div className="flex space-x-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-8 bg-gray-700 rounded w-20"></div>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 lg:mb-0 flex items-center">
          <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Advanced Analytics
        </h2>
        
        {/* Time Range Selector */}
        <div className="flex flex-wrap gap-2">
          {timeRanges.map(range => (
            <motion.button
              key={range.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTimeRange(range.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                timeRange === range.id
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-gray-300'
              }`}
            >
              {range.name}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-800/30 p-1 rounded-lg">
        {tabs.map(tab => (
          <motion.button
            key={tab.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-gray-700/50 text-white shadow-lg'
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-700/30'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.name}</span>
          </motion.button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Total Revenue</span>
                <span className="text-lg">💰</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {formatCurrency(analyticsData.overview?.totalRevenue)}
              </div>
              <div className={`text-sm flex items-center ${getGrowthColor(analyticsData.overview?.revenueGrowth)}`}>
                <span className="mr-1">{getGrowthIcon(analyticsData.overview?.revenueGrowth)}</span>
                {analyticsData.overview?.revenueGrowth}%
              </div>
              {generateSparkline([100, 120, 110, 140, 135, 160, 155], '#10b981')}
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Total Users</span>
                <span className="text-lg">👥</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {formatNumber(analyticsData.overview?.totalUsers)}
              </div>
              <div className={`text-sm flex items-center ${getGrowthColor(analyticsData.overview?.userGrowth)}`}>
                <span className="mr-1">{getGrowthIcon(analyticsData.overview?.userGrowth)}</span>
                {analyticsData.overview?.userGrowth}%
              </div>
              {generateSparkline([80, 85, 90, 88, 95, 92, 98], '#06b6d4')}
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Conversion Rate</span>
                <span className="text-lg">🎯</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {analyticsData.overview?.conversionRate}%
              </div>
              <div className={`text-sm flex items-center ${getGrowthColor(analyticsData.overview?.conversionGrowth)}`}>
                <span className="mr-1">{getGrowthIcon(analyticsData.overview?.conversionGrowth)}</span>
                {analyticsData.overview?.conversionGrowth}%
              </div>
              {generateSparkline([3.0, 3.2, 3.1, 3.4, 3.3, 3.5, 3.4], '#a855f7')}
            </div>

            <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Avg Order Value</span>
                <span className="text-lg">💳</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {formatCurrency(analyticsData.overview?.avgOrderValue)}
              </div>
              <div className={`text-sm flex items-center ${getGrowthColor(analyticsData.overview?.aovGrowth)}`}>
                <span className="mr-1">{getGrowthIcon(analyticsData.overview?.aovGrowth)}</span>
                {analyticsData.overview?.aovGrowth}%
              </div>
              {generateSparkline([90, 88, 92, 89, 87, 90, 89], '#f97316')}
            </div>
          </motion.div>
        )}

        {activeTab === 'performance' && (
          <motion.div
            key="performance"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Page Views</span>
                <span className="text-lg">👁️</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatNumber(analyticsData.performance?.pageViews)}
              </div>
            </div>

            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Unique Visitors</span>
                <span className="text-lg">🔍</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatNumber(analyticsData.performance?.uniqueVisitors)}
              </div>
            </div>

            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Bounce Rate</span>
                <span className="text-lg">⚡</span>
              </div>
              <div className="text-xl font-bold text-white">
                {analyticsData.performance?.bounceRate}%
              </div>
            </div>

            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Avg Session Duration</span>
                <span className="text-lg">⏱️</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatTime(analyticsData.performance?.avgSessionDuration)}
              </div>
            </div>

            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Pages per Session</span>
                <span className="text-lg">📄</span>
              </div>
              <div className="text-xl font-bold text-white">
                {analyticsData.performance?.pagesPerSession}
              </div>
            </div>

            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Load Time</span>
                <span className="text-lg">🚀</span>
              </div>
              <div className="text-xl font-bold text-white">
                {analyticsData.performance?.loadTime}s
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'engagement' && (
          <motion.div
            key="engagement"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Daily Active Users</span>
                <span className="text-lg">📅</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatNumber(analyticsData.engagement?.dailyActiveUsers)}
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Weekly Active Users</span>
                <span className="text-lg">📊</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatNumber(analyticsData.engagement?.weeklyActiveUsers)}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Monthly Active Users</span>
                <span className="text-lg">📈</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatNumber(analyticsData.engagement?.monthlyActiveUsers)}
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Retention Rate</span>
                <span className="text-lg">🔄</span>
              </div>
              <div className="text-xl font-bold text-white">
                {analyticsData.engagement?.retentionRate}%
              </div>
            </div>

            <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 border border-red-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Churn Rate</span>
                <span className="text-lg">📉</span>
              </div>
              <div className="text-xl font-bold text-white">
                {analyticsData.engagement?.churnRate}%
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Lifetime Value</span>
                <span className="text-lg">💎</span>
              </div>
              <div className="text-xl font-bold text-white">
                {formatCurrency(analyticsData.engagement?.lifetimeValue)}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'conversion' && (
          <motion.div
            key="conversion"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            {/* Conversion Funnel */}
            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Conversion Funnel</h3>
              <div className="space-y-3">
                {analyticsData.conversion?.funnelData.map((stage, index) => (
                  <div key={stage.stage} className="flex items-center space-x-4">
                    <div className="w-24 text-sm text-gray-400">{stage.stage}</div>
                    <div className="flex-1 bg-gray-700 rounded-full h-6 relative overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stage.percentage}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                        {formatNumber(stage.count)} ({stage.percentage}%)
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Converting Sources */}
            <div className="bg-gray-800/30 border border-gray-700/50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Top Converting Sources</h3>
              <div className="space-y-3">
                {analyticsData.conversion?.topSources.map((source, index) => (
                  <div key={source.source} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span className="text-white font-medium">{source.source}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-400">{source.conversions} conversions</span>
                      <span className="text-cyan-400 font-semibold">{source.rate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdvancedAnalytics;