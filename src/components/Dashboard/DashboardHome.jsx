import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  UserGroupIcon,
  SparklesIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';
import ServicesPopup from '../Popups/ServicesPopup';

const DashboardHome = () => {
  const navigate = useNavigate();
  const [isServicesPopupOpen, setIsServicesPopupOpen] = useState(false);

  // Mock data - will be replaced with real data from Firebase
  const userStats = {
    walletBalance: 1250.75,
    totalCommissions: 3420.50,
    referrals: 15,
    level: 'Silver',
    referralCode: 'JOHN1234'
  };

  const recentTransactions = [
    { id: 1, type: 'Commission', amount: 125.00, date: '2024-01-15', service: 'Web Development' },
    { id: 2, type: 'Withdrawal', amount: -500.00, date: '2024-01-14', service: 'Bank Transfer' },
    { id: 3, type: 'Commission', amount: 75.50, date: '2024-01-13', service: 'Digital Marketing' }
  ];

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <span className="text-xl sm:text-2xl">💰</span>
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Wallet Balance</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">${userStats.walletBalance}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-xl sm:text-2xl">📈</span>
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Total Commissions</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">${userStats.totalCommissions}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <span className="text-xl sm:text-2xl">👥</span>
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Referrals</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{userStats.referrals}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <span className="text-xl sm:text-2xl">🏆</span>
              </div>
              <div className="ml-3 sm:ml-4">
                <p className="text-xs sm:text-sm font-medium text-gray-600">Level</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{userStats.level}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Affiliate Program Section */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-xl p-6 lg:p-8 mb-8 text-white">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left">
              <div className="p-3 bg-white bg-opacity-20 rounded-xl mb-4 sm:mb-0 sm:mr-6">
                <UserGroupIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold mb-2">Joini Our Affiliate Program</h2>
                <p className="text-purple-100 text-sm lg:text-base">
                  Earn commissions by referring clients to our services
                </p>
              </div>
            </div>
            <motion.button
              onClick={() => navigate('/affiliate-program')}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)' }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-3 border-2 border-transparent hover:border-white/20 text-sm sm:text-base lg:text-lg"
            >
              <SparklesIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Join Partner Program</span>
              <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Services Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => setIsServicesPopupOpen(true)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 sm:p-3 bg-blue-100 rounded-lg">
                  <CogIcon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                </div>
                <div className="ml-3 sm:ml-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Our Services</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Explore our offerings</p>
                </div>
              </div>
              <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            </div>
          </motion.div>

          {/* Withdraw Card */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-2 sm:p-3 bg-green-100 rounded-lg">
                  <BanknotesIcon className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
                </div>
                <div className="ml-3 sm:ml-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">Withdraw Funds</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Request withdrawal</p>
                </div>
              </div>
              <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
            </div>
          </motion.div>
        </div>
        
        {/* Affiliate Link Section */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Your Affiliate Link</h3>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="flex-1 p-3 bg-gray-50 rounded-lg border">
              <p className="text-xs sm:text-sm text-gray-600 break-all">
                https://digilinex.com/ref/{userStats.referralCode}
              </p>
            </div>
            <div className="flex gap-2 sm:gap-3">
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
                Copy Link
              </button>
              <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm font-medium">
                Share
              </button>
            </div>
          </div>
        </div>
        
        {/* Recent Transactions */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-600">Date</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-600">Type</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-600">Amount</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium text-gray-600">Service</th>
                </tr>
              </thead>
              <tbody>
                {recentTransactions.map((transaction, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm text-gray-900">{transaction.date}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm text-gray-600">{transaction.type}</td>
                    <td className={`py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm font-medium ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      ${Math.abs(transaction.amount)}
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm text-gray-500">
                      {transaction.service}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Popups */}
      <ServicesPopup 
        isOpen={isServicesPopupOpen}
        onClose={() => setIsServicesPopupOpen(false)}
      />
    </div>
  );
};

export default DashboardHome;