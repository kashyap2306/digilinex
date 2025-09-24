import React, { useState } from 'react';

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('monthly');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock leaderboard data - will be replaced with Firebase data
  const leaderboardData = {
    monthly: [
      { id: 1, rank: 1, name: 'Sarah Johnson', avatar: '👩‍💼', earnings: 5420.50, referrals: 28, level: 'Diamond', badge: '💎' },
      { id: 2, rank: 2, name: 'Mike Chen', avatar: '👨‍💻', earnings: 4850.25, referrals: 24, level: 'Platinum', badge: '🏆' },
      { id: 3, rank: 3, name: 'Emma Davis', avatar: '👩‍🎨', earnings: 4320.75, referrals: 22, level: 'Platinum', badge: '🏆' },
      { id: 4, rank: 4, name: 'Alex Rodriguez', avatar: '👨‍🚀', earnings: 3890.00, referrals: 19, level: 'Gold', badge: '🥇' },
      { id: 5, rank: 5, name: 'Lisa Wang', avatar: '👩‍🔬', earnings: 3650.25, referrals: 18, level: 'Gold', badge: '🥇' },
      { id: 6, rank: 6, name: 'David Kim', avatar: '👨‍🎓', earnings: 3420.50, referrals: 17, level: 'Gold', badge: '🥇' },
      { id: 7, rank: 7, name: 'Rachel Green', avatar: '👩‍💼', earnings: 3180.75, referrals: 16, level: 'Silver', badge: '🥈' },
      { id: 8, rank: 8, name: 'Tom Wilson', avatar: '👨‍💼', earnings: 2950.00, referrals: 15, level: 'Silver', badge: '🥈' },
      { id: 9, rank: 9, name: 'Anna Martinez', avatar: '👩‍🎨', earnings: 2720.25, referrals: 14, level: 'Silver', badge: '🥈' },
      { id: 10, rank: 10, name: 'John Smith', avatar: '👨‍💻', earnings: 2500.50, referrals: 13, level: 'Bronze', badge: '🥉' }
    ],
    weekly: [
      { id: 1, rank: 1, name: 'Mike Chen', avatar: '👨‍💻', earnings: 1250.50, referrals: 8, level: 'Platinum', badge: '🏆' },
      { id: 2, rank: 2, name: 'Sarah Johnson', avatar: '👩‍💼', earnings: 1180.25, referrals: 7, level: 'Diamond', badge: '💎' },
      { id: 3, rank: 3, name: 'Emma Davis', avatar: '👩‍🎨', earnings: 980.75, referrals: 6, level: 'Platinum', badge: '🏆' },
      { id: 4, rank: 4, name: 'Alex Rodriguez', avatar: '👨‍🚀', earnings: 850.00, referrals: 5, level: 'Gold', badge: '🥇' },
      { id: 5, rank: 5, name: 'Lisa Wang', avatar: '👩‍🔬', earnings: 720.25, referrals: 4, level: 'Gold', badge: '🥇' }
    ],
    allTime: [
      { id: 1, rank: 1, name: 'Sarah Johnson', avatar: '👩‍💼', earnings: 25420.50, referrals: 142, level: 'Diamond', badge: '💎' },
      { id: 2, rank: 2, name: 'Mike Chen', avatar: '👨‍💻', earnings: 22850.25, referrals: 128, level: 'Platinum', badge: '🏆' },
      { id: 3, rank: 3, name: 'Emma Davis', avatar: '👩‍🎨', earnings: 19320.75, referrals: 115, level: 'Platinum', badge: '🏆' },
      { id: 4, rank: 4, name: 'Alex Rodriguez', avatar: '👨‍🚀', earnings: 17890.00, referrals: 98, level: 'Gold', badge: '🥇' },
      { id: 5, rank: 5, name: 'Lisa Wang', avatar: '👩‍🔬', earnings: 16650.25, referrals: 89, level: 'Gold', badge: '🥇' }
    ]
  };

  // Mock current user data
  const currentUser = {
    id: 'current',
    rank: 15,
    name: 'You',
    avatar: '👤',
    earnings: 1850.75,
    referrals: 9,
    level: 'Silver',
    badge: '🥈'
  };

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'webdev', name: 'Web Development' },
    { id: 'marketing', name: 'Digital Marketing' },
    { id: 'design', name: 'Design Services' },
    { id: 'seo', name: 'SEO Services' }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Diamond':
        return 'text-purple-600 bg-purple-100';
      case 'Platinum':
        return 'text-gray-600 bg-gray-100';
      case 'Gold':
        return 'text-yellow-600 bg-yellow-100';
      case 'Silver':
        return 'text-blue-600 bg-blue-100';
      case 'Bronze':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return '🥇';
      case 2:
        return '🥈';
      case 3:
        return '🥉';
      default:
        return `#${rank}`;
    }
  };

  const currentData = leaderboardData[activeTab] || leaderboardData.monthly;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Leaderboard</h1>
          <div className="text-sm text-gray-500">
            Updated every hour
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'weekly', name: 'This Week' },
                { id: 'monthly', name: 'This Month' },
                { id: 'allTime', name: 'All Time' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Your Rank Card */}
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Your Current Rank</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-2xl mr-3">{currentUser.avatar}</div>
                    <div>
                      <div className="font-semibold text-gray-900">#{currentUser.rank}</div>
                      <div className="text-sm text-gray-500">{currentUser.level}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">${currentUser.earnings}</div>
                    <div className="text-sm text-gray-500">{currentUser.referrals} referrals</div>
                  </div>
                </div>
              </div>

              {/* Level Progress */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Next Level Progress</h3>
                <div className="bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Silver</span>
                  <span>65%</span>
                  <span>Gold</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Need $650 more to reach Gold level
                </p>
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">
                  Top Performers - {activeTab === 'weekly' ? 'This Week' : activeTab === 'monthly' ? 'This Month' : 'All Time'}
                </h2>
              </div>

              {/* Top 3 Podium */}
              <div className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50">
                <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                  {/* 2nd Place */}
                  {currentData[1] && (
                    <div className="text-center">
                      <div className="bg-white rounded-lg p-4 shadow-md transform hover:scale-105 transition duration-300">
                        <div className="text-4xl mb-2">{currentData[1].avatar}</div>
                        <div className="text-2xl mb-1">🥈</div>
                        <div className="font-semibold text-gray-900">{currentData[1].name}</div>
                        <div className="text-sm text-gray-500 mb-2">{currentData[1].level}</div>
                        <div className="font-bold text-green-600">${currentData[1].earnings}</div>
                        <div className="text-xs text-gray-500">{currentData[1].referrals} referrals</div>
                      </div>
                    </div>
                  )}

                  {/* 1st Place */}
                  {currentData[0] && (
                    <div className="text-center">
                      <div className="bg-white rounded-lg p-4 shadow-lg transform hover:scale-105 transition duration-300 border-2 border-yellow-300">
                        <div className="text-5xl mb-2">{currentData[0].avatar}</div>
                        <div className="text-3xl mb-1">👑</div>
                        <div className="font-bold text-gray-900 text-lg">{currentData[0].name}</div>
                        <div className="text-sm text-gray-500 mb-2">{currentData[0].level}</div>
                        <div className="font-bold text-green-600 text-lg">${currentData[0].earnings}</div>
                        <div className="text-xs text-gray-500">{currentData[0].referrals} referrals</div>
                      </div>
                    </div>
                  )}

                  {/* 3rd Place */}
                  {currentData[2] && (
                    <div className="text-center">
                      <div className="bg-white rounded-lg p-4 shadow-md transform hover:scale-105 transition duration-300">
                        <div className="text-4xl mb-2">{currentData[2].avatar}</div>
                        <div className="text-2xl mb-1">🥉</div>
                        <div className="font-semibold text-gray-900">{currentData[2].name}</div>
                        <div className="text-sm text-gray-500 mb-2">{currentData[2].level}</div>
                        <div className="font-bold text-green-600">${currentData[2].earnings}</div>
                        <div className="text-xs text-gray-500">{currentData[2].referrals} referrals</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Full Leaderboard Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Rank
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Level
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Earnings
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Referrals
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentData.map((user, index) => (
                      <tr key={user.id} className={`hover:bg-gray-50 ${index < 3 ? 'bg-yellow-50' : ''}`}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <span className="text-2xl mr-2">
                              {index < 3 ? getRankIcon(user.rank) : `#${user.rank}`}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="text-2xl mr-3">{user.avatar}</div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.badge}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getLevelColor(user.level)}`}>
                            {user.level}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-green-600">${user.earnings}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{user.referrals}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Load More */}
              <div className="px-6 py-4 border-t border-gray-200 text-center">
                <button className="text-blue-600 hover:text-blue-800 font-medium">
                  Load More Results
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Achievement Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { icon: '🏆', name: 'Top Performer', description: 'Rank #1 this month' },
              { icon: '🔥', name: 'Hot Streak', description: '7 days in top 10' },
              { icon: '💎', name: 'Diamond Level', description: 'Reached Diamond tier' },
              { icon: '👥', name: 'Team Builder', description: '50+ referrals' },
              { icon: '💰', name: 'High Earner', description: '$10K+ total earnings' },
              { icon: '⭐', name: 'Rising Star', description: 'Fastest growth this week' }
            ].map((badge, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition duration-300">
                <div className="text-3xl mb-2">{badge.icon}</div>
                <div className="font-semibold text-sm text-gray-900">{badge.name}</div>
                <div className="text-xs text-gray-500 mt-1">{badge.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;