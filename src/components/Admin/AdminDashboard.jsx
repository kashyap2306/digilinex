import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  UsersIcon,
  CubeIcon,
  CurrencyRupeeIcon,
  ShoppingBagIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  EyeIcon,
  PlusIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const AdminDashboard = ({ onServiceRequest }) => {
  const [stats, setStats] = useState({
    totalUsers: 1247,
    activeServices: 28,
    totalRevenue: 125430.50,
    pendingOrders: 15,
    monthlyGrowth: 12.5,
    revenueGrowth: 8.3,
    userGrowth: 15.2,
    orderGrowth: -2.1
  });

  const [revenueData] = useState([
    { month: 'Jan', revenue: 45000, orders: 120 },
    { month: 'Feb', revenue: 52000, orders: 145 },
    { month: 'Mar', revenue: 48000, orders: 132 },
    { month: 'Apr', revenue: 61000, orders: 168 },
    { month: 'May', revenue: 55000, orders: 155 },
    { month: 'Jun', revenue: 67000, orders: 189 },
    { month: 'Jul', revenue: 72000, orders: 201 }
  ]);

  const [serviceData] = useState([
    { name: 'Web Development', value: 35, color: '#3B82F6' },
    { name: 'Logo Design', value: 25, color: '#8B5CF6' },
    { name: 'SEO Services', value: 20, color: '#10B981' },
    { name: 'Content Writing', value: 12, color: '#F59E0B' },
    { name: 'Others', value: 8, color: '#EF4444' }
  ]);

  const [userGrowthData] = useState([
    { month: 'Jan', users: 890 },
    { month: 'Feb', users: 920 },
    { month: 'Mar', users: 985 },
    { month: 'Apr', users: 1050 },
    { month: 'May', users: 1120 },
    { month: 'Jun', users: 1180 },
    { month: 'Jul', users: 1247 }
  ]);

  const [recentActivities] = useState([
    {
      id: 1,
      type: 'order',
      title: 'New order received',
      description: 'Logo Design service ordered by Sarah Wilson',
      time: '2 minutes ago',
      amount: '$99.99'
    },
    {
      id: 2,
      type: 'user',
      title: 'New user registration',
      description: 'John Doe joined as affiliate member',
      time: '15 minutes ago',
      amount: null
    },
    {
      id: 3,
      type: 'withdrawal',
      title: 'Withdrawal processed',
      description: 'Emily Davis - ₹5,000 withdrawal completed',
      time: '1 hour ago',
      amount: '₹5,000'
    },
    {
      id: 4,
      type: 'service',
      title: 'Service completed',
      description: 'Web Development project delivered',
      time: '2 hours ago',
      amount: '$599.99'
    }
  ]);

  const quickActions = [
    {
      id: 'add-service',
      title: 'Add New Service',
      description: 'Create a new service offering',
      icon: PlusIcon,
      color: 'from-blue-500 to-blue-600',
      action: () => onServiceRequest({ name: 'New Service', type: 'create' })
    },
    {
      id: 'view-requests',
      title: 'View Requests',
      description: 'Check pending service requests',
      icon: EyeIcon,
      color: 'from-purple-500 to-purple-600',
      action: () => console.log('View requests')
    },
    {
      id: 'manage-users',
      title: 'Manage Users',
      description: 'User management panel',
      icon: UsersIcon,
      color: 'from-green-500 to-green-600',
      action: () => console.log('Manage users')
    },
    {
      id: 'analytics',
      title: 'View Analytics',
      description: 'Detailed reports and insights',
      icon: ArrowTopRightOnSquareIcon,
      color: 'from-orange-500 to-orange-600',
      action: () => console.log('View analytics')
    }
  ];

  const StatCard = ({ title, value, change, icon: Icon, color, prefix = '', suffix = '' }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300"
      whileHover={{ y: -5, scale: 1.02 }}
    >
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </div>
        <div className={`flex items-center space-x-1 text-xs sm:text-sm ${
          change >= 0 ? 'text-green-400' : 'text-red-400'
        }`}>
          {change >= 0 ? (
            <TrendingUpIcon className="w-3 h-3 sm:w-4 sm:h-4" />
          ) : (
            <TrendingDownIcon className="w-3 h-3 sm:w-4 sm:h-4" />
          )}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm">{title}</p>
      </div>
    </motion.div>
  );

  const ActivityIcon = ({ type }) => {
    switch (type) {
      case 'order':
        return <ShoppingBagIcon className="w-5 h-5 text-blue-400" />;
      case 'user':
        return <UsersIcon className="w-5 h-5 text-green-400" />;
      case 'withdrawal':
        return <CurrencyRupeeIcon className="w-5 h-5 text-yellow-400" />;
      case 'service':
        return <CubeIcon className="w-5 h-5 text-purple-400" />;
      default:
        return <div className="w-5 h-5 bg-gray-400 rounded-full" />;
    }
  };

  return (
    <div className="p-3 sm:p-6 space-y-4 sm:space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 sm:mb-8"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Welcome back, Admin! 👋</h1>
        <p className="text-gray-400 text-sm sm:text-base">Here's what's happening with your platform today.</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers}
          change={stats.userGrowth}
          icon={UsersIcon}
          color="from-blue-500 to-blue-600"
        />
        <StatCard
          title="Active Services"
          value={stats.activeServices}
          change={stats.monthlyGrowth}
          icon={CubeIcon}
          color="from-purple-500 to-purple-600"
        />
        <StatCard
          title="Total Revenue"
          value={stats.totalRevenue}
          change={stats.revenueGrowth}
          icon={CurrencyRupeeIcon}
          color="from-green-500 to-green-600"
          prefix="₹"
        />
        <StatCard
          title="Pending Orders"
          value={stats.pendingOrders}
          change={stats.orderGrowth}
          icon={ShoppingBagIcon}
          color="from-orange-500 to-orange-600"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Revenue Trend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-700/50"
        >
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB',
                  fontSize: '12px'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                fillOpacity={1} 
                fill="url(#revenueGradient)" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Service Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-gray-700/50"
        >
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6">Service Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={serviceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {serviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {serviceData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-gray-300 text-sm">{item.name}</span>
                </div>
                <span className="text-white font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* User Growth Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
      >
        <h3 className="text-xl font-semibold text-white mb-6">User Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={userGrowthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#F9FAFB'
              }} 
            />
            <Bar dataKey="users" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Quick Actions & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.id}
                  onClick={action.action}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600/50 hover:border-gray-500/50 transition-all duration-300 text-left group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-white font-medium mb-1">{action.title}</h4>
                  <p className="text-gray-400 text-sm">{action.description}</p>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-700/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gray-700/50 flex items-center justify-center">
                  <ActivityIcon type={activity.type} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-white font-medium text-sm">{activity.title}</p>
                    {activity.amount && (
                      <span className="text-green-400 font-medium text-sm">{activity.amount}</span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm mt-1">{activity.description}</p>
                  <p className="text-gray-500 text-xs mt-2">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.button
            className="w-full mt-4 py-2 text-center text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
            whileHover={{ scale: 1.02 }}
          >
            View All Activities
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;