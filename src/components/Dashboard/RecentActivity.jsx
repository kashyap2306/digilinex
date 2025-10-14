import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const RecentActivity = ({ limit = 5 }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock activity data - replace with real API call
  const mockActivities = [
    {
      id: 1,
      type: 'order',
      title: 'New Order Placed',
      description: 'Social Media Marketing Package',
      amount: '$299.00',
      time: '2 minutes ago',
      status: 'pending',
      icon: '🛒',
      color: 'cyan'
    },
    {
      id: 2,
      type: 'referral',
      title: 'Referral Commission',
      description: 'Earned from user john_doe',
      amount: '+$59.80',
      time: '15 minutes ago',
      status: 'completed',
      icon: '💰',
      color: 'green'
    },
    {
      id: 3,
      type: 'withdrawal',
      title: 'Withdrawal Request',
      description: 'To Bitcoin wallet',
      amount: '-$150.00',
      time: '1 hour ago',
      status: 'processing',
      icon: '📤',
      color: 'orange'
    },
    {
      id: 4,
      type: 'user',
      title: 'New User Registered',
      description: 'Via your referral link',
      amount: '+1 User',
      time: '2 hours ago',
      status: 'completed',
      icon: '👤',
      color: 'purple'
    },
    {
      id: 5,
      type: 'reward',
      title: 'Daily Reward Claimed',
      description: 'Login bonus received',
      amount: '+$5.00',
      time: '1 day ago',
      status: 'completed',
      icon: '🎁',
      color: 'yellow'
    },
    // {
    //   id: 6,
    //   type: 'level',
    //   title: 'Level Up!',
    //   description: 'Reached Silver tier',
    //   amount: 'Level 2',
    //   time: '2 days ago',
    //   status: 'completed',
    //   icon: '⭐',
    //   color: 'cyan'
    // }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchActivities = async () => {
      setLoading(true);
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setActivities(mockActivities.slice(0, limit));
      setLoading(false);
    };

    fetchActivities();
  }, [limit]);

  // Status color mapping
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-500/10';
      case 'pending':
        return 'text-yellow-400 bg-yellow-500/10';
      case 'processing':
        return 'text-orange-400 bg-orange-500/10';
      case 'failed':
        return 'text-red-400 bg-red-500/10';
      default:
        return 'text-gray-400 bg-gray-500/10';
    }
  };

  // Activity type color mapping
  const getActivityColor = (color) => {
    const colors = {
      cyan: 'border-cyan-500/30 bg-cyan-500/10',
      green: 'border-green-500/30 bg-green-500/10',
      orange: 'border-orange-500/30 bg-orange-500/10',
      purple: 'border-purple-500/30 bg-purple-500/10',
      yellow: 'border-yellow-500/30 bg-yellow-500/10'
    };
    return colors[color] || colors.cyan;
  };

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="space-y-4">
      {[...Array(limit)].map((_, index) => (
        <div key={index} className="flex items-center space-x-4 p-4 bg-gray-800/30 rounded-xl animate-pulse">
          <div className="w-12 h-12 bg-gray-700 rounded-xl"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-700 rounded w-1/2"></div>
          </div>
          <div className="text-right">
            <div className="h-4 bg-gray-700 rounded w-16 mb-2"></div>
            <div className="h-3 bg-gray-700 rounded w-12"></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">Recent Activity</h3>
        <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors duration-200">
          View All
        </button>
      </div>

      {/* Activity List */}
      <div className="space-y-4">
        {loading ? (
          <LoadingSkeleton />
        ) : (
          activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center space-x-4 p-4 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-all duration-200 cursor-pointer group"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl border ${getActivityColor(activity.color)} flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-200`}>
                {activity.icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="text-white font-medium truncate">
                    {activity.title}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                    {activity.status}
                  </span>
                </div>
                <p className="text-gray-400 text-sm truncate">
                  {activity.description}
                </p>
              </div>

              {/* Amount & Time */}
              <div className="text-right flex-shrink-0">
                <div className={`font-semibold mb-1 ${
                  activity.amount.startsWith('+') ? 'text-green-400' :
                  activity.amount.startsWith('-') ? 'text-red-400' :
                  'text-white'
                }`}>
                  {activity.amount}
                </div>
                <div className="text-xs text-gray-500">
                  {activity.time}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Empty state */}
      {!loading && activities.length === 0 && (
        <div className="text-center py-8">
          <div className="text-gray-500 mb-2">📊</div>
          <p className="text-gray-400">No recent activity</p>
          <p className="text-gray-500 text-sm">Your activities will appear here</p>
        </div>
      )}

      {/* Footer */}
      {!loading && activities.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">
              Showing {activities.length} recent activities
            </span>
            <button className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors duration-200">
              Load More →
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default RecentActivity;